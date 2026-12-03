import Link from "next/link";
import { notFound } from "next/navigation";
import { and, eq } from "drizzle-orm";
import { db, schema } from "@/db";
import { getLang, requireUser } from "@/lib/session";
import { tr } from "@/lib/i18n";
import { Card, GapBadge, GapNum, GroupTag, PageHead, fmtDate, Empty } from "@/components/ui";
import { RATING_SCALE } from "@/lib/constants";

export default async function CompetencyDetail({ params }: { params: Promise<{ competencyId: string }> }) {
  const user = await requireUser();
  const lang = await getLang();
  const t = tr(lang);
  const { competencyId } = await params;
  const comp = await db.query.competencies.findFirst({ where: eq(schema.competencies.id, competencyId), with: { indicators: true, expected: true } });
  if (!comp) notFound();
  const history = await db
    .select({ cycle: schema.cycles.name, start: schema.cycles.startDate, s: schema.assessmentScores, status: schema.assessments.status })
    .from(schema.assessmentScores)
    .innerJoin(schema.assessments, eq(schema.assessments.id, schema.assessmentScores.assessmentId))
    .innerJoin(schema.cycles, eq(schema.cycles.id, schema.assessments.cycleId))
    .where(and(eq(schema.assessments.employeeId, user.id), eq(schema.assessmentScores.competencyId, competencyId)));
  const courses = await db.select({ c: schema.courses }).from(schema.courseCompetencies)
    .innerJoin(schema.courses, eq(schema.courses.id, schema.courseCompetencies.courseId)).where(eq(schema.courseCompetencies.competencyId, competencyId));
  const subs = [...new Set(comp.indicators.map((i) => i.subCompetency ?? ""))];
  return (
    <>
      <PageHead crumbs={[{ label: t("โปรไฟล์สมรรถนะ", "My Competency Profile"), href: "/me/profile" }, { label: comp.nameEn }]}
        title={<span className="row">{comp.nameEn} <GroupTag group={comp.group} /></span>} sub={comp.definition} />
      <div className="grid g-60">
        <Card title={t("พฤติกรรมชี้วัด (Behavioral Indicators)", "Behavioral Indicators")}>
          {subs.map((s) => (
            <div key={s} className="stack" style={{ gap: 10, marginBottom: 16 }}>
              {s && <div className="pill" style={{ alignSelf: "flex-start" }}>{s}</div>}
              {[4, 3, 2, 1].map((score) => {
                const ind = comp.indicators.find((i) => i.score === score && (i.subCompetency ?? "") === s);
                if (!ind) return null;
                return (
                  <div key={score} className="list-item" style={{ alignItems: "flex-start" }}>
                    <span className="icon-tile tone-blue" style={{ width: 36, height: 36, fontWeight: 800 }}>{score}</span>
                    <div><b>{lang === "th" ? RATING_SCALE.find((r) => r.score === score)?.th : RATING_SCALE.find((r) => r.score === score)?.en}</b>
                      <p className="small mt8">{ind.levelDescription}</p>
                      <details className="mt8"><summary className="xs link">{t("ตัวอย่างพฤติกรรม", "Behavior examples")}</summary><p className="xs muted pre mt8">{ind.behaviors}{ind.example ? `\n\n${ind.example}` : ""}</p></details>
                    </div>
                  </div>
                );
              })}
            </div>
          ))}
        </Card>
        <div className="stack">
          <Card title={t("ประวัติคะแนน", "Score History")}>
            {history.length ? <table className="t"><thead><tr><th>{t("รอบ", "Cycle")}</th><th className="center">Self</th><th className="center">Mgr</th><th className="center">Exp.</th><th className="center">Gap</th></tr></thead>
              <tbody>{history.sort((a, b) => b.start.getTime() - a.start.getTime()).map((h) => (
                <tr key={h.s.id}><td><b>{h.cycle}</b><div className="xs muted">{fmtDate(h.start, lang)}</div></td><td className="center">{h.s.selfScore ?? "–"}</td>
                  <td className="center"><b>{h.status === "COMPLETED" ? h.s.managerScore ?? "–" : "–"}</b></td><td className="center">{h.s.expected}</td>
                  <td className="center">{h.status === "COMPLETED" ? <><GapNum gap={h.s.gap} /> <GapBadge gap={h.s.gap} lang={lang} /></> : "–"}</td></tr>
              ))}</tbody></table> : <Empty title={t("ยังไม่มีคะแนน", "No scores yet")} />}
          </Card>
          <Card title={t("คอร์สที่ช่วยพัฒนา", "Courses for this competency")}>
            <div className="list">{courses.map(({ c }) => <Link key={c.id} href={`/me/learning/course/${c.id}`} className="list-item"><span className="dotb" /><b className="grow">{c.title}</b><span className="xs muted">{c.durationMin} min</span></Link>)}</div>
            <Link href={`/me/idp?new=${comp.id}`} className="btn btn-primary btn-block mt12">{t("เพิ่มเป็นเป้าหมาย IDP", "Add as IDP goal")}</Link>
          </Card>
        </div>
      </div>
    </>
  );
}
