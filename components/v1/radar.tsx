/** Data-driven version of the v1 hand-drawn radar (same classes: radar-grid / radar-current / radar-expected). */
export function V1Radar({ labels, current, expected, className, max = 4, width = 280, height = 240, prefix = "radar" }: {
  prefix?: string; labels: string[]; current: (number | null)[]; expected?: (number | null)[]; className?: string; max?: number; width?: number; height?: number;
}) {
  const n = Math.max(3, labels.length);
  const cx = width / 2, cy = height / 2 + 6, r = Math.min(width, height) * 0.36;
  const pt = (v: number, i: number, rad = r) => {
    const a = (Math.PI * 2 * i) / n - Math.PI / 2;
    const d = (Math.max(0, Math.min(v, max)) / max) * rad;
    return [Math.round((cx + Math.cos(a) * d) * 10) / 10, Math.round((cy + Math.sin(a) * d) * 10) / 10];
  };
  const poly = (vals: (number | null)[]) => vals.map((v, i) => pt(v ?? 0, i).map((x) => x.toFixed(1)).join(",")).join(" ");
  return (
    <svg className={className} viewBox={`-40 -4 ${width + 80} ${height + 16}`} role="img" aria-label="Competency radar chart">
      {[1, 2, 3, 4].map((lv) => <polygon key={lv} points={poly(labels.map(() => lv))} className={`${prefix}-grid`} style={lv < 4 ? { opacity: 0.6 } : undefined} />)}
      {labels.map((_, i) => { const [x, y] = pt(max, i); return <line key={i} x1={cx} y1={cy} x2={x} y2={y} />; })}
      <polygon points={poly(current)} className={`${prefix}-current`} />
      {expected && <polygon points={poly(expected)} className={`${prefix}-expected`} />}
      {labels.map((l, i) => {
        const [x, y] = pt(max, i, r + 12);
        const anchor = Math.abs(x - cx) < 8 ? "middle" : x > cx ? "start" : "end";
        const short = l.length > 18 ? l.slice(0, 17) + "…" : l;
        return <text key={i} x={x} y={y + (y < cy - r * 0.8 ? -2 : y > cy + r * 0.8 ? 10 : 4)} textAnchor={anchor}>{short}</text>;
      })}
    </svg>
  );
}
