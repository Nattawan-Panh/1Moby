/** Lightweight SVG charts (no client JS needed). */

export function Radar({ labels, values, expected, size = 300, max = 4 }: { labels: string[]; values: (number | null)[]; expected?: (number | null)[]; size?: number; max?: number }) {
  const cx = size / 2, cy = size / 2 - 4, r = size * 0.31;
  const n = Math.max(labels.length, 3);
  const pt = (v: number, i: number, rad = r) => {
    const a = (Math.PI * 2 * i) / n - Math.PI / 2;
    const d = (Math.max(0, Math.min(v, max)) / max) * rad;
    return [cx + Math.cos(a) * d, cy + Math.sin(a) * d];
  };
  const poly = (vals: (number | null)[]) => vals.map((v, i) => pt(v ?? 0, i).join(",")).join(" ");
  return (
    <svg viewBox={`-70 -6 ${size + 140} ${size + 6}`} width="100%" style={{ maxWidth: size + 140, display: "block", margin: "0 auto" }} role="img" aria-label="Competency radar chart">
      {[1, 2, 3, 4].map((lv) => (
        <polygon key={lv} points={labels.map((_, i) => pt(lv, i).join(",")).join(" ")} fill={lv === 4 ? "#f8faff" : "none"} stroke="#dfe5ef" strokeWidth="1" />
      ))}
      {labels.map((_, i) => { const [x, y] = pt(max, i); return <line key={i} x1={cx} y1={cy} x2={x} y2={y} stroke="#e6ebf3" />; })}
      {expected && <polygon points={poly(expected)} fill="none" stroke="#FFA400" strokeWidth="2" strokeDasharray="5 4" />}
      <polygon points={poly(values)} fill="rgba(0,107,255,0.22)" stroke="#006BFF" strokeWidth="2" />
      {values.map((v, i) => { const [x, y] = pt(v ?? 0, i); return <circle key={i} cx={x} cy={y} r="3" fill="#006BFF" />; })}
      {labels.map((l, i) => {
        const [x, y] = pt(max, i, r + 26);
        const words = l.length > 16 ? [l.slice(0, l.lastIndexOf(" ", 16) > 0 ? l.lastIndexOf(" ", 16) : 16), l.slice(l.lastIndexOf(" ", 16) > 0 ? l.lastIndexOf(" ", 16) + 1 : 16)] : [l];
        return (
          <text key={i} x={x} y={y} fontSize="9.5" fill="#4b5563" textAnchor={Math.abs(x - cx) < 10 ? "middle" : x > cx ? "start" : "end"} dominantBaseline="middle">
            {words.map((w, j) => <tspan key={j} x={x} dy={j === 0 ? (words.length > 1 ? -5 : 0) : 11}>{w}</tspan>)}
          </text>
        );
      })}
    </svg>
  );
}

export function VBars({ data, max }: { data: { label: string; value: number; color?: string; display?: string }[]; max?: number }) {
  const m = max ?? Math.max(1, ...data.map((d) => d.value));
  return (
    <div className="vbars">
      {data.map((d) => (
        <div key={d.label}>
          <b className="xs">{d.display ?? d.value}</b>
          <i style={{ height: `${(d.value / m) * 100}%`, background: d.color ?? "var(--primary)", minHeight: d.value ? 4 : 0 }} />
          <span>{d.label}</span>
        </div>
      ))}
    </div>
  );
}

export function Donut({ data, size = 150, label, sub }: { data: { value: number; color: string }[]; size?: number; label?: string; sub?: string }) {
  const total = data.reduce((a, d) => a + d.value, 0) || 1;
  const r = size / 2 - 14, c = 2 * Math.PI * r;
  let offset = 0;
  return (
    <div className="ring" style={{ width: size, height: size }}>
      <svg width={size} height={size}>
        <circle cx={size / 2} cy={size / 2} r={r} stroke="#eef1f6" strokeWidth="22" fill="none" />
        {data.map((d, i) => {
          const len = (d.value / total) * c;
          const el = <circle key={i} cx={size / 2} cy={size / 2} r={r} stroke={d.color} strokeWidth="22" fill="none" strokeDasharray={`${len} ${c - len}`} strokeDashoffset={-offset} />;
          offset += len;
          return el;
        })}
      </svg>
      <b style={{ fontSize: 22, textAlign: "center", lineHeight: 1.1 }}>{label}<br /><span className="xs muted" style={{ fontWeight: 500 }}>{sub}</span></b>
    </div>
  );
}

export function HBar({ label, value, max = 100, display, tone }: { label: string; value: number; max?: number; display?: string; tone?: string }) {
  return (
    <div>
      <div className="row between small"><b>{label}</b><span className="bold">{display ?? value}</span></div>
      <div className={`bar thick ${tone ?? ""}`} style={{ marginTop: 6 }}><i style={{ width: `${Math.min(100, (value / max) * 100)}%` }} /></div>
    </div>
  );
}

const heatColor = (v: number | null, expected?: number) => {
  if (v === null) return { background: "#f1f3f7", color: "#9aa3b2" };
  const gap = expected !== undefined ? v - expected : v - 3;
  if (gap <= -2) return { background: "#fbd5d5", color: "#a61b1b" };
  if (gap === -1) return { background: "#ffe7c2", color: "#8a5a00" };
  if (gap === 0) return { background: "#d9f2e2", color: "#0f7a37" };
  return { background: "#cfe3ff", color: "#0b4fb8" };
};
export function heatStyle(v: number | null, expected?: number) { return heatColor(v, expected); }
