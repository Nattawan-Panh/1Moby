import { desc, eq } from "drizzle-orm";
import { Download } from "lucide-react";
import { db, schema } from "@/db";
import { getLang, requireRole } from "@/lib/session";
import { tr } from "@/lib/i18n";
import { Card, Kpi, Tabs, GroupTag, num, Empty, fullName, GapNum } from "@/components/ui";
import { VBars, heatStyle, Radar } from "@/components/charts";

export default async function Results({ searchParams }: { searchParams: Promise<{ by?: string; cycle?: string }> }) {
  await requireRole("ADMIN");
  const lang = await getLang();
  const t = tr(lang);
  const { by = "division", cycle: cycleId } = await searchParams;
  const cycles = await db.query.cycles.findMany({ orderBy: [desc(schema.cycles.startDate)] });
  const cycle = cycles.find((c) => c.id === cycleId) ?? cycles.find((c) => c.status === "CLOSED") ?? cycles[0];
  if (!cycle) return <Card><Empty title="No data" /></Card>;
  const list = await db.query.assessments.findMany({ where: eq(schema.assessments.cycleId, cycle.id), with: { employee: true, scores: { with: { competency: true } } } });
  const done = list.filter((a) => a.status === "COMPLETED");
  const comps = (await db.query.competencies.findMany({ orderBy: (c, { asc }) => [asc(c.order)] })).filter((c) => done.some((a) => a.scores.some((s) => s.competencyId === c.id && s.managerScore !== null)));
  const keyOf = (a: (typeof done)[number]) => by === "level" ? a.levelSnapshot : by === "department" ? a.employee.department : a.employee.division ?? a.employee.department;
  const groups = [...new Set(done.map(keyOf))];
  const stat = (rows: typeof done, cid: string) => {
    const s = rows.flatMap((a) => a.scores.filter((x) => x.competencyId === cid && x.managerScore !== null));
    return s.length ? { avg: s.reduce((a, x) => a + (x.managerScore ?? 0), 0) / s.length, gap: s.reduce((a, x) => a + (x.gap ?? 0), 0) / s.length, exp: s.reduce((a, x) => a + x.expected, 0) / s.length, n: s.length, below: s.filter((x) => (x.gap ?? 0) < 0).length } : null;
  };
  const company = comps.map((c) => ({ c, s: stat(done, c.id)! }));
  const gaps = done.flatMap((a) => a.scores.map((s) => s.gap).filter((g): g is number => g !== null));
  const avg = done.length ? done.reduce((a, x) => a + (x.competencyScore ?? 0), 0) / done.length : null;
  const top = done.flatMap((a) => a.scores.filter((s) => (s.gap ?? 0) <= -2).map((s) => ({ a, s }))).slice(0, 12);
  const href = (b: string) => `/admin/results?by=${b}&cycle=${cycle.id}`;
  return (
    <>
      <form className="filters">
        <select name="cycle" className="select sm" defaultValue={cycle.id}>{cycles.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}</select>
        <input type="hidden" name="by" value={by} /><button className="btn btn-outline btn-sm">{t("แสดง", "Show")}</button>
        <span style={{ marginLeft: "auto" }} className="row"><a href={`/api/export?type=gap&cycle=${cycle.id}`} className="btn btn-outline btn-sm"><Download /> Gap Analysis (.xlsx)</a><a href={`/api/export?type=assessment&cycle=${cycle.id}`} className="btn btn-outline btn-sm"><Download /> {t("ผลประเมิน", "Results")} (.xlsx)</a></span>
      </form>
      <div className="grid g4">
        <Kpi label={t("ประเมินเสร็จ", "Completed")} value={`${done.length} / ${list.length}`} bar={list.length ? (done.length / list.length) * 100 : 0} />
        <Kpi label={t("คะแนนสมรรถนะเฉลี่ย", "Avg competency")} value={num(avg)} />
        <Kpi label="Critical gaps (≤ −1)" value={gaps.filter((g) => g <= -1).length} tone="red" />
        <Kpi label="Strengths (> 0)" value={gaps.filter((g) => g > 0).length} tone="green" />
      </div>
      <div className="grid g-40">
        <Card title={t("ภาพรวมบริษัท", "Company profile")}><Radar labels={company.map((x) => x.c.nameEn)} values={company.map((x) => Math.round(x.s.avg * 10) / 10)} expected={company.map((x) => Math.round(x.s.exp * 10) / 10)} size={260} /></Card>
        <Card title={t("Gap Analysis ทั้งบริษัท", "Company Gap Analysis")}>
          <table className="t"><thead><tr><th>Competency</th><th /><th className="center">Avg</th><th className="center">Exp</th><th className="center">Avg gap</th><th className="center">{t("ต่ำกว่าเกณฑ์", "Below")}</th></tr></thead>
            <tbody>{[...company].sort((a, b) => a.s.gap - b.s.gap).map(({ c, s }) => <tr key={c.id}><td><b className="small">{c.nameEn}</b></td><td><GroupTag group={c.group} /></td><td className="center">{num(s.avg)}</td><td className="center">{num(s.exp)}</td><td className="center"><b style={{ color: s.gap < 0 ? "var(--red)" : "var(--green)" }}>{num(s.gap)}</b></td><td className="center">{s.below}/{s.n}</td></tr>)}</tbody></table>
        </Card>
      </div>
      <Card title={t("Gap รายทีม", "Gap by team")}>
        <Tabs active={by} items={[{ key: "division", label: "Division", href: href("division") }, { key: "department", label: "Department", href: href("department") }, { key: "level", label: "Level", href: href("level") }]} />
        <div className="table-wrap mt12"><table className="t heat"><thead><tr><th>{t("กลุ่ม", "Group")}</th>{comps.map((c) => <th key={c.id} className="center" style={{ writingMode: "vertical-rl", transform: "rotate(180deg)", height: 140, fontSize: 11 }}>{c.nameEn}</th>)}</tr></thead>
          <tbody>{groups.map((g) => { const rows = done.filter((a) => keyOf(a) === g); return (
            <tr key={g}><td className="nowrap"><b className="small">{g}</b><div className="xs muted">{rows.length} {t("คน", "people")}</div></td>
              {comps.map((c) => { const s = stat(rows, c.id); return <td key={c.id} className="h" style={s ? heatStyle(Math.round(s.avg), Math.round(s.exp)) : heatStyle(null)} title={s ? `avg ${num(s.avg)} / exp ${num(s.exp)}` : ""}>{s ? num(s.gap, 1) : "–"}</td>; })}</tr>
          ); })}</tbody></table></div>
        <p className="xs muted mt8">{t("ตัวเลข = Gap เฉลี่ย (คะแนนหัวหน้า − ระดับคาดหวัง)", "Values = average gap (manager − expected)")}</p>
      </Card>
      <div className="grid g2">
        <Card title={t("การกระจายของ Gap", "Gap distribution")}><VBars data={[-3, -2, -1, 0, 1, 2].map((g) => ({ label: g > 0 ? `+${g}` : String(g), value: gaps.filter((x) => x === g).length, color: g < -1 ? "#E5484D" : g === -1 ? "#FFA400" : g === 0 ? "#006BFF" : "#16A34A" }))} /></Card>
        <Card title={t("High Gap ที่ต้องเร่งพัฒนา", "High gaps to prioritise")}>
          <table className="t"><tbody>{top.map(({ a, s }) => <tr key={s.id}><td className="small"><b>{fullName(a.employee)}</b><div className="xs muted">{a.employee.division}</div></td><td className="small">{s.competency.nameEn}</td><td><GapNum gap={s.gap} /></td></tr>)}</tbody></table>
          {!top.length && <Empty title="–" />}
        </Card>
      </div>
    </>
  );
}
