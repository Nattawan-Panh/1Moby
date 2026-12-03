import Link from "next/link";
import { eq } from "drizzle-orm";
import { db, schema } from "@/db";
import { getLang, requireRole } from "@/lib/session";
import { tr } from "@/lib/i18n";
import { teamData } from "@/lib/team";
import { Card, Empty, fullName, GroupTag, num } from "@/components/ui";
import { Radar, heatStyle } from "@/components/charts";

export default async function TeamCompetency() {
  const me = await requireRole("MANAGER", "ADMIN");
  const lang = await getLang();
  const t = tr(lang);
  const d = await teamData(me);
  const comps = await db.query.competencies.findMany({ where: eq(schema.competencies.active, true), orderBy: (c, { asc }) => [asc(c.order)] });
  const rows = d.members.filter((m) => d.latest.has(m.id));
  if (!rows.length) return <Card><Empty title={t("ยังไม่มีผลประเมินของทีม", "No team results yet")} /></Card>;
  const cell = (uid: string, cid: string) => d.latest.get(uid)!.scores.find((s) => s.competencyId === cid);
  const used = comps.filter((c) => rows.some((m) => cell(m.id, c.id)?.managerScore != null));
  const stat = used.map((c) => {
    const cells = rows.map((m) => cell(m.id, c.id)).filter((s) => s?.managerScore != null);
    const avg = cells.reduce((a, s) => a + (s!.managerScore ?? 0), 0) / cells.length;
    const exp = cells.reduce((a, s) => a + (s!.expected ?? 0), 0) / cells.length;
    return { c, avg, exp, below: cells.filter((s) => (s!.gap ?? 0) < 0).length, n: cells.length };
  });
  return (
    <>
      <div className="grid g-40">
        <Card title={t("ภาพรวมทีม (เฉลี่ย)", "Team Profile (average)")}>
          <Radar labels={stat.map((s) => s.c.nameEn)} values={stat.map((s) => Math.round(s.avg * 10) / 10)} expected={stat.map((s) => Math.round(s.exp * 10) / 10)} size={280} />
          <div className="chart-legend"><span><i style={{ background: "var(--primary)" }} />{t("เฉลี่ยทีม", "Team avg")}</span><span><i style={{ background: "var(--yellow)" }} />Expected</span></div>
        </Card>
        <Card title={t("ทักษะที่ทีมขาดมากที่สุด", "Where the team lacks skills")}>
          <table className="t"><thead><tr><th>Competency</th><th /><th className="center">{t("เฉลี่ย", "Avg")}</th><th className="center">Exp.</th><th className="center">{t("ต่ำกว่าเกณฑ์", "Below")}</th></tr></thead>
            <tbody>{[...stat].sort((a, b) => b.below / b.n - a.below / a.n).map((s) => (
              <tr key={s.c.id}><td><b>{s.c.nameEn}</b></td><td><GroupTag group={s.c.group} /></td><td className="center"><b>{num(s.avg)}</b></td><td className="center">{num(s.exp)}</td>
                <td className="center"><b style={{ color: s.below ? "var(--red)" : "var(--green)" }}>{s.below}/{s.n}</b></td></tr>
            ))}</tbody></table>
        </Card>
      </div>
      <Card title="Heatmap" sub={t("คะแนนหัวหน้า เทียบระดับคาดหวังของแต่ละคน — แดง = ต่ำกว่า ≥2, ส้ม = ต่ำกว่า 1, เขียว = ตรง, ฟ้า = สูงกว่า", "Manager score vs each person's expected level — red ≤ −2, orange −1, green = fit, blue = above")}>
        <div className="table-wrap"><table className="t heat">
          <thead><tr><th>{t("พนักงาน", "Employee")}</th>{used.map((c) => <th key={c.id} className="center" style={{ writingMode: "vertical-rl", transform: "rotate(180deg)", height: 150, fontSize: 11 }}>{c.nameEn}</th>)}</tr></thead>
          <tbody>{rows.map((m) => (
            <tr key={m.id}><td className="nowrap"><Link href={`/team/members/${m.id}`}><b className="small">{fullName(m)}</b></Link><div className="xs muted">{m.position}</div></td>
              {used.map((c) => { const s = cell(m.id, c.id); const v = s?.managerScore ?? null; return <td key={c.id} className="h" style={{ ...heatStyle(v, s?.expected), minWidth: 34 }} title={s ? `${c.nameEn}: ${v} (exp ${s.expected})` : "N/A"}>{v ?? "–"}</td>; })}</tr>
          ))}</tbody>
        </table></div>
      </Card>
    </>
  );
}
