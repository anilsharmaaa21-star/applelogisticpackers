import { GEO } from '@/content/locations/geo';
import { LOCATIONS } from '@/lib/site';

type Pt = { key: string; name: string; lat: number; lng: number; kind: 'office' | 'focus' | 'near' };

const W = 640;
const H = 420;
const PAD = 64;
const MIN_GAP = 52; // px between plotted points, so labels stay readable
const NICE_KM = [1, 2, 5, 10, 20, 25, 50, 100, 200];

const nameOf = (slug: string) => LOCATIONS.find((l) => l.slug === slug)?.name ?? slug;
const radius = (p: Pt) => (p.kind === 'focus' ? 11 : p.kind === 'office' ? 9 : 6);
const fontSize = (p: Pt) => (p.kind === 'focus' ? 17 : p.kind === 'office' ? 14 : 13);

type Box = { x1: number; y1: number; x2: number; y2: number };
const overlaps = (a: Box, b: Box) => a.x1 < b.x2 && b.x1 < a.x2 && a.y1 < b.y2 && b.y1 < a.y2;

/**
 * Places each label to the right, left, above or below its point, taking the first spot that stays
 * inside the map and clear of every point and every label placed before it (focus and office first).
 */
function placeLabels(points: Pt[], at: (p: Pt) => { x: number; y: number }) {
  const pos = points.map(at);
  const dots: Box[] = points.map((p, i) => {
    const r = radius(p) + 3;
    return { x1: pos[i].x - r, y1: pos[i].y - r, x2: pos[i].x + r, y2: pos[i].y + r };
  });
  const placed: Box[] = [];
  return points.map((p, i) => {
    const { x, y } = pos[i];
    const fs = fontSize(p);
    const w = p.name.length * fs * 0.56;
    const r = radius(p);
    const options = [
      { x: x + r + 7, y: y + fs * 0.35, anchor: 'start' as const, box: { x1: x + r + 5, y1: y - fs * 0.7, x2: x + r + 9 + w, y2: y + fs * 0.6 } },
      { x: x - r - 7, y: y + fs * 0.35, anchor: 'end' as const, box: { x1: x - r - 9 - w, y1: y - fs * 0.7, x2: x - r - 5, y2: y + fs * 0.6 } },
      { x, y: y - r - 8, anchor: 'middle' as const, box: { x1: x - w / 2, y1: y - r - 8 - fs, x2: x + w / 2, y2: y - r - 6 } },
      { x, y: y + r + fs + 4, anchor: 'middle' as const, box: { x1: x - w / 2, y1: y + r + 4, x2: x + w / 2, y2: y + r + fs + 7 } },
    ];
    const fits = (b: Box) =>
      b.x1 >= 6 && b.x2 <= W - 6 && b.y1 >= 6 && b.y2 <= H - 40 &&
      !dots.some((d, j) => j !== i && overlaps(b, d)) && !placed.some((q) => overlaps(b, q));
    const choice = options.find((o) => fits(o.box)) ?? options[x < W * 0.6 ? 0 : 1];
    placed.push(choice.box);
    return choice;
  });
}

/** Equirectangular projection fitted to the points, scaled so 1 px is the same distance on both axes. */
function project(points: Pt[]) {
  const meanLat = points.reduce((s, p) => s + p.lat, 0) / points.length;
  const k = Math.cos((meanLat * Math.PI) / 180);
  const xs = points.map((p) => p.lng * k);
  const ys = points.map((p) => p.lat);
  const [minX, maxX, minY, maxY] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
  const scale = Math.min((W - 2 * PAD) / Math.max(maxX - minX, 0.01), (H - 2 * PAD) / Math.max(maxY - minY, 0.01));
  const offX = (W - (maxX - minX) * scale) / 2;
  const offY = (H - (maxY - minY) * scale) / 2;
  return {
    pxPerKm: scale / 111.32,
    at: (p: Pt) => ({ x: offX + (p.lng * k - minX) * scale, y: offY + (maxY - p.lat) * scale }),
  };
}

function minGap(points: Pt[]) {
  const { at } = project(points);
  let gap = Infinity;
  for (let i = 0; i < points.length; i++)
    for (let j = i + 1; j < points.length; j++) {
      const a = at(points[i]);
      const b = at(points[j]);
      gap = Math.min(gap, Math.hypot(a.x - b.x, a.y - b.y));
    }
  return gap;
}

/**
 * To-scale map of a location, our head office and the nearest other areas we serve, drawn from
 * OpenStreetMap coordinates. Nearby places are added nearest first, skipping any that would overlap.
 */
export function AreaMap({ slug, name }: { slug: keyof typeof GEO.locations; name: string }) {
  const loc = GEO.locations[slug];
  const base: Pt[] = [
    { key: 'office', name: 'Our head office, Manimajra', ...GEO.headOffice, kind: 'office' },
    { key: slug, name, lat: loc.lat, lng: loc.lng, kind: 'focus' },
  ];
  const nearby = Object.entries(loc.kmToLocation)
    .sort((a, b) => a[1] - b[1])
    .map(([s]) => s as keyof typeof GEO.locations);
  const points = [...base];
  for (const s of nearby) {
    if (points.length >= 6) break;
    const g = GEO.locations[s];
    const candidate: Pt = { key: s, name: nameOf(s), lat: g.lat, lng: g.lng, kind: 'near' };
    if (minGap([...points, candidate]) >= MIN_GAP) points.push(candidate);
  }
  const { at, pxPerKm } = project(points);
  const office = at(points[0]);
  const focus = at(points[1]);
  const labels = placeLabels(points, at);
  const barKm = NICE_KM.find((km) => km * pxPerKm >= 70) ?? 200;
  const barPx = barKm * pxPerKm;
  const near = points.filter((p) => p.kind === 'near').map((p) => p.name);
  const titleId = `map-${slug.replace(/\W/g, '')}-t`;

  return (
    <svg className="area-map" viewBox={`0 0 ${W} ${H}`} role="img" aria-labelledby={titleId}>
      <title id={titleId}>
        {`Map of ${name}, ${loc.kmFromHeadOffice} km by road from our head office in Manimajra, Chandigarh${
          near.length ? `, with nearby areas we serve: ${near.join(', ')}` : ''
        }.`}
      </title>
      <rect className="am-bg" x="0" y="0" width={W} height={H} rx="24" />
      <g className="am-grid">
        {[1, 2, 3].map((i) => (
          <line key={`v${i}`} x1={(W / 4) * i} y1="0" x2={(W / 4) * i} y2={H} />
        ))}
        {[1, 2].map((i) => (
          <line key={`h${i}`} x1="0" y1={(H / 3) * i} x2={W} y2={(H / 3) * i} />
        ))}
      </g>
      <line className="am-route" x1={office.x} y1={office.y} x2={focus.x} y2={focus.y} />
      {points.map((p, i) => {
        const { x, y } = at(p);
        const l = labels[i];
        return (
          <g key={p.key} className={`am-pt am-${p.kind}`}>
            <circle cx={x} cy={y} r={radius(p)} />
            <text x={l.x} y={l.y} textAnchor={l.anchor}>
              {p.name}
            </text>
          </g>
        );
      })}
      <g className="am-dist" transform={`translate(${(office.x + focus.x) / 2} ${(office.y + focus.y) / 2 - 14})`}>
        <rect x="-50" y="-15" width="100" height="26" rx="13" />
        <text y="3" textAnchor="middle">{`${Math.round(loc.kmFromHeadOffice)} km by road`}</text>
      </g>
      <g className="am-scale" transform={`translate(24 ${H - 26})`}>
        <line x1="0" y1="0" x2={barPx} y2="0" />
        <line x1="0" y1="-5" x2="0" y2="5" />
        <line x1={barPx} y1="-5" x2={barPx} y2="5" />
        <text x={barPx + 8} y="4">{`${barKm} km`}</text>
      </g>
      <g className="am-north" transform={`translate(${W - 34} 36)`}>
        <path d="M0 -14 L7 6 L0 2 L-7 6 Z" />
        <text y="22" textAnchor="middle">N</text>
      </g>
    </svg>
  );
}
