import { isValidElement, type ReactNode } from 'react';
import { absoluteUrl, isLiveHref } from './site';

/*
 * Turns page content written as JSX into Markdown for llms.txt / llms-full.txt,
 * by walking the element tree (nothing is rendered). Paragraphs, lists, tables
 * and links keep their structure; other components contribute their children.
 */

const BLOCKS = new Set(['p', 'div', 'section', 'figure', 'figcaption', 'blockquote']);
const CELL = '\u0000';

type Props = { children?: ReactNode; href?: string };

function walk(node: ReactNode): string {
  if (node == null || typeof node === 'boolean') return '';
  if (typeof node === 'string' || typeof node === 'number') return String(node);
  if (Array.isArray(node)) return node.map(walk).join('');
  if (!isValidElement<Props>(node)) return '';

  const { type, props } = node;
  const inner = walk(props.children);
  const href = props.href;

  if (href) {
    const text = inner.trim();
    if (href.startsWith('/')) return isLiveHref(href) ? `[${text}](${absoluteUrl(href)})` : text;
    if (/^https?:/.test(href)) return `[${text}](${href})`;
    return text;
  }
  if (typeof type !== 'string') return inner;

  switch (type) {
    case 'br':
      return '\n';
    case 'li':
      return `\n- ${inner.trim().replace(/\n+/g, ' ')}\n`;
    case 'ul':
    case 'ol':
      return `\n\n${inner.trim().replace(/\n{2,}/g, '\n')}\n\n`;
    case 'h2':
    case 'h3':
    case 'h4':
      return `\n\n#### ${inner.trim()}\n\n`;
    case 'caption':
      return `\n${inner.trim()}\n`;
    case 'th':
    case 'td':
      return `${CELL}${inner.trim()}`;
    case 'tr': {
      const cells = inner.split(CELL).slice(1);
      return `\n${CELL}| ${cells.join(' | ')} |\n`;
    }
    case 'table':
      return `\n\n${markdownTable(inner)}\n\n`;
    default:
      return BLOCKS.has(type) ? `\n\n${inner.trim()}\n\n` : inner;
  }
}

/** Rows come out of `tr` prefixed with CELL; the first row becomes the header. */
function markdownTable(inner: string) {
  const lines = inner.split('\n').filter((l) => l.trim());
  const rows = lines.filter((l) => l.startsWith(CELL)).map((l) => l.slice(1));
  const other = lines.filter((l) => !l.startsWith(CELL)).map((l) => l.trim());
  if (!rows.length) return other.join('\n');
  const cols = rows[0].split(' | ').length;
  const sep = `|${' --- |'.repeat(cols)}`;
  return [...other, '', rows[0], sep, ...rows.slice(1)].join('\n').trim();
}

/** Markdown text of a JSX tree (or plain string). */
export function toText(node: ReactNode): string {
  return walk(node)
    .split('\n')
    .map((l) => l.replace(/[ \t ]+/g, ' ').trimEnd().replace(/^ (?=\S)/, ''))
    .join('\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}
