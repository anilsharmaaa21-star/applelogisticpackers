/** Horizontal bar chart of road distances, drawn on the server as SVG. The same figures appear in a table beside it. */
export function DistanceChart({ from, rows }: { from: string; rows: { label: string; km: number }[] }) {
  const W = 640;
  const ROW = 38;
  const LABEL = 118;
  const VALUE = 84;
  const H = rows.length * ROW + 16;
  const max = Math.max(...rows.map((r) => r.km), 1);
  const titleId = `dist-${from.replace(/\W/g, '').toLowerCase()}-t`;

  return (
    <svg className="dist-chart" viewBox={`0 0 ${W} ${H}`} role="img" aria-labelledby={titleId}>
      <title id={titleId}>
        {`Road distance from ${from}: ${rows.map((r) => `${r.label} ${r.km.toLocaleString('en-IN')} km`).join(', ')}.`}
      </title>
      {rows.map((r, i) => {
        const y = 8 + i * ROW;
        const w = Math.max(((W - LABEL - VALUE) * r.km) / max, 3);
        return (
          <g key={r.label} className={i === 0 ? 'dc-row dc-first' : 'dc-row'}>
            <text className="dc-label" x={LABEL - 12} y={y + 20} textAnchor="end">
              {r.label}
            </text>
            <rect className="dc-track" x={LABEL} y={y + 6} width={W - LABEL - VALUE} height="20" rx="10" />
            <rect className="dc-bar" x={LABEL} y={y + 6} width={w} height="20" rx="10" />
            <text className="dc-value" x={LABEL + w + 10} y={y + 21}>
              {`${r.km.toLocaleString('en-IN')} km`}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
