import Link from "next/link";
import { and, eq } from "drizzle-orm";
import { TrendingUp, CircleCheck, AlertCircle, Map as MapIcon, Sparkles, ArrowRight, User, Target, Star } from "lucide-react";
import { db, schema } from "@/db";
import { getLang, requireUser } from "@/lib/session";
import { tr } from "@/lib/i18n";
import { latestResult } from "@/lib/services/assessment";
import { recommendForUser } from "@/lib/services/recommend";
import { createIdp, enrollCourse } from "../actions";
import { Card, Empty, GapBadge, GapNum, GroupTag, Bar, num } from "@/components/ui";
import { Radar } from "@/components/charts";
import { Submit } from "@/components/client";

export default async function Profile() {
  const user = await requireUser();
  const lang = await getLang();
  const t = tr(lang);
  const result = await latestResult(user.id);
  if (!result) return <Card><Empty title={t("ยังไม่มีผลประเมินที่เสร็จสมบูรณ์", "No completed assessment yet")}>{t("ผลจะแสดงเมื่อหัวหน้าประเมินเสร็จ", "Results appear after your manager completes the evaluation.")}</Empty></Card>;
  const scores = result.scores.filter((s) => s.managerScore !== null).sort((a, b) => a.competency.order - b.competency.order);
  const strengths = scores.filter((s) => (s.gap ?? 0) >= 0 && (s.managerScore ?? 0) >= 3);
  const devAreas = scores.filter((s) => (s.gap ?? 0) < 0).sort((a, b) => (a.gap ?? 0) - (b.gap ?? 0));
  const recs = await recommendForUser(user.id);
  const activeIdps = await db.query.idps.findMany({ where: and(eq(schema.idps.userId, user.id), eq(schema.idps.status, "ACTIVE")) });
  const enrolled = new Set((await db.query.enrollments.findMany({ where: eq(schema.enrollments.userId, user.id) })).map((e) => e.courseId));
  const icons = [User, Target, Star];
  const tiles = [
    { icon: TrendingUp, tone: "blue", label: t("คะแนนสมรรถนะ", "Competency Score"), value: num(result.competencyScore), hint: t("คะแนนถ่วงน้ำหนัก", "Weighted average") },
    { icon: CircleCheck, tone: "teal", label: t("สมรรถนะทั้งหมด", "All Competencies"), value: scores.length, hint: "Core, Mgt & Technical" },
    { icon: AlertCircle, tone: "orange", label: t("ด้านที่ต้องพัฒนา", "Development Areas"), value: devAreas.length, hint: t("ต้องให้ความสำคัญ", "Require focus") },
    { icon: MapIcon, tone: "purple", label: "Active IDP", value: activeIdps.length, hint: t("กำลังดำเนินการ", "In progress") },
  ];

  return (
    <>
      <div className="grid g4">
        {tiles.map((k) => { const I = k.icon; return (
          <div key={k.label} className="card row" style={{ gap: 14 }}>
            <span className={`icon-tile tone-${k.tone}`}><I /></span>
            <div><div className="xs muted bold" style={{ textTransform: "uppercase", letterSpacing: ".06em" }}>{k.label}</div><div style={{ fontSize: 24, fontWeight: 800 }}>{k.value}</div><div className="xs muted">{k.hint}</div></div>
          </div>
        ); })}
      </div>
      <div className="grid g-40">
        <Card title={t("ภาพรวมสมรรถนะ", "Competency Overview")} sub={`${result.cycle.name}`}>
          <Radar labels={scores.map((s) => s.competency.nameEn)} values={scores.map((s) => s.managerScore)} expected={scores.map((s) => s.expected)} />
          <div className="chart-legend"><span><i style={{ background: "var(--primary)" }} />Score</span><span><i style={{ background: "var(--yellow)" }} />Expected</span></div>
        </Card>
        <Card title="GAP Analysis" sub={t("Gap = คะแนนหัวหน้า − ระดับคาดหวัง", "Gap = Manager score − Expected level")}>
          <div className="table-wrap"><table className="t">
            <thead><tr><th>{t("สมรรถนะ", "Competency")}</th><th>{t("กลุ่ม", "Type")}</th><th className="center">Score</th><th className="center">Expected</th><th className="center">Gap</th><th>{t("สถานะ", "Status")}</th></tr></thead>
            <tbody>{scores.map((s) => (
              <tr key={s.id}>
                <td><Link href={`/me/profile/${s.competencyId}`}><b>{s.competency.nameEn}</b></Link></td><td><GroupTag group={s.competency.group} /></td>
                <td className="center"><b>{s.managerScore}</b></td><td className="center">{s.expected}</td><td className="center"><GapNum gap={s.gap} /></td><td><GapBadge gap={s.gap} lang={lang} /></td>
              </tr>
            ))}</tbody>
          </table></div>
        </Card>
      </div>
      <div className="card row wrap">
        <b>{t("จุดแข็ง", "Strengths")}</b>
        {strengths.length ? strengths.map((s, i) => <span key={s.id} className={`badge tone-${["blue", "green", "purple", "teal"][i % 4]}`} style={{ fontSize: 13, padding: "4px 10px" }}>{s.competency.nameEn}</span>) : <span className="muted small">–</span>}
        <span className="muted small" style={{ marginLeft: "auto" }}>{t(`พบ ${strengths.length} จุดแข็ง`, `${strengths.length} strengths identified`)}</span>
      </div>
      <div>
        <h3 style={{ fontSize: 16, fontWeight: 800, marginBottom: 10 }}>{t("ด้านที่ควรพัฒนา", "Development Areas")}</h3>
        {devAreas.length ? (
          <div className="grid g3">
            {devAreas.map((s, i) => { const I = icons[i % 3]; return (
              <div key={s.id} className="card">
                <div className="row"><span className="icon-tile tone-orange" style={{ width: 38, height: 38 }}><I size={18} /></span><div><b>{s.competency.nameEn}</b><div className="xs" style={{ color: "var(--red)" }}>Gap: {s.gap}</div></div></div>
                <div className="row between small mt12"><span className="muted">Score</span><b style={{ color: "var(--orange)" }}>{s.managerScore} / {s.expected}</b></div>
                <div className="mt8"><Bar value={((s.managerScore ?? 0) / s.expected) * 100} tone="orange" /></div>
                <Link href={`/me/profile/${s.competencyId}`} className="btn btn-soft btn-block mt12">{t("ดูรายละเอียด", "View details")} <ArrowRight /></Link>
              </div>
            ); })}
          </div>
        ) : <Card><Empty title={t("ไม่มี Gap — ทุกสมรรถนะตรงหรือสูงกว่ามาตรฐาน", "No gaps — all competencies meet or exceed expectations")} /></Card>}
      </div>
      <Card title={<b className="row" style={{ gap: 6 }}><Sparkles size={16} color="var(--purple)" /> {t("แผนพัฒนาที่ระบบแนะนำ (AI)", "Recommended Development Plan (AI)")}</b>}
        action={<div className="row">
          <form action={createIdp}><input type="hidden" name="ai" value="1" /><Submit className="btn btn-soft btn-sm" disabled={!recs.length}>{t("สร้าง IDP จาก Gap", "Generate IDP from gaps")}</Submit></form>
          <Link href="/me/idp" className="btn btn-primary btn-sm">{t("ดู IDP ทั้งหมด", "View Full IDP")} <ArrowRight /></Link>
        </div>}>
        <p className="muted small" style={{ marginBottom: 12 }}>{t("ระบบเลือกคอร์สจาก Gap ที่ติดลบ เรียงจาก Gap มากไปน้อย และจับคู่กับคอร์สที่ map กับ Competency นั้น", "The engine ranks negative gaps (largest first) and matches courses mapped to each competency.")}</p>
        {recs.length ? (
          <div className="table-wrap"><table className="t">
            <thead><tr><th>{t("สมรรถนะ", "Competency")}</th><th className="center">Gap</th><th>{t("คอร์สแนะนำ", "Recommended course")}</th><th /></tr></thead>
            <tbody>{recs.flatMap((r) => (r.courses.length ? r.courses : [null]).map((c, i) => (
              <tr key={r.competencyId + (c?.id ?? i)}>
                <td>{i === 0 && <><b>{r.competency}</b> <GroupTag group={r.group} /></>}</td>
                <td className="center">{i === 0 && <GapNum gap={r.gap} />}</td>
                <td>{c ? <Link href={`/me/learning/course/${c.id}`}><b>{c.title}</b> <span className="xs muted">· {c.durationMin} min</span></Link> : <span className="muted">{t("ยังไม่มีคอร์ส — ใช้ Coaching / OJT", "No course yet — use Coaching / OJT")}</span>}</td>
                <td className="right">{c && (enrolled.has(c.id)
                  ? <Link href={`/me/learning/course/${c.id}`} className="btn btn-outline btn-sm">{t("ไปเรียน", "Open")}</Link>
                  : <form action={enrollCourse}><input type="hidden" name="courseId" value={c.id} /><input type="hidden" name="source" value="RECOMMENDED" /><Submit className="btn btn-primary btn-sm">{t("ลงทะเบียน", "Enroll")}</Submit></form>)}</td>
              </tr>
            )))}</tbody>
          </table></div>
        ) : <Empty title={t("ไม่มีคอร์สแนะนำ", "No recommendations")} />}
      </Card>
    </>
  );
}
