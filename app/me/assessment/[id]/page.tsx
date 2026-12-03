import Link from "next/link";
import { notFound } from "next/navigation";
import { eq } from "drizzle-orm";
import { CheckCircle2, Info, Clock } from "lucide-react";
import { db, schema } from "@/db";
import { canView, getLang, requireUser } from "@/lib/session";
import { tr } from "@/lib/i18n";
import { saveSelfAssessment } from "../../actions";
import { Card, Kpi, Tabs, StatusBadge, GapBadge, GapNum, GroupTag, fmtDate, num, fullName, PageHead } from "@/components/ui";
import { RatingInput, CompetencyHeader, IndicatorDetails } from "@/components/assessment";
import { Submit } from "@/components/client";
import { Radar } from "@/components/charts";

const ORDER = ["CORE", "MANAGERIAL", "FUNCTIONAL", "KPI", "REVIEW"];

export default async function AssessmentForm({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ g?: string }> }) {
  const user = await requireUser();
  const lang = await getLang();
  const t = tr(lang);
  const { id } = await params;
  const a = await db.query.assessments.findFirst({
    where: eq(schema.assessments.id, id),
    with: { cycle: true, employee: true, kpis: true, scores: { with: { competency: { with: { indicators: true } } } } },
  });
  if (!a || !(await canView(user, a.employeeId))) notFound();
  const scores = [...a.scores].sort((x, y) => x.competency.order - y.competency.order);
  const own = a.employeeId === user.id;
  const editable = own && a.cycle.status === "ACTIVE" && ["NOT_STARTED", "SELF_IN_PROGRESS"].includes(a.status);

  if (!editable) {
    const done = a.status === "COMPLETED";
    const radarRows = scores.filter((s) => (done ? s.managerScore : s.selfScore) !== null);
    return (
      <>
        <PageHead crumbs={[{ label: t("การประเมินของฉัน", "My Assessment"), href: "/me/assessment" }, { label: a.cycle.name }]}
          title={`${a.cycle.name} — ${fullName(a.employee)}`} sub={`${t("ส่งเมื่อ", "Self submitted")} ${fmtDate(a.selfSubmittedAt, lang)} · ${t("หัวหน้าประเมินเมื่อ", "Manager submitted")} ${fmtDate(a.managerSubmittedAt, lang)}`}
          actions={<StatusBadge status={a.status} lang={lang} />} />
        {!done && <div className="alert alert-info"><Clock /> {t("ส่งแบบประเมินแล้ว รอหัวหน้าประเมิน — ผล Gap จะแสดงเมื่อหัวหน้าประเมินเสร็จ", "Submitted — waiting for your manager. Gap results appear once your manager completes the evaluation.")}</div>}
        {done && (
          <div className="grid g4">
            <Kpi label={t("คะแนนรวม", "Final Score")} value={`${num(a.finalScore)} / 4`} hint="KPI + Competency" />
            <Kpi label={t("คะแนนสมรรถนะ", "Competency Score")} value={num(a.competencyScore)} hint={t("ถ่วงน้ำหนัก Core/Mgr/Func", "Weighted Core/Mgr/Func")} />
            <Kpi label={t("คะแนน KPI", "KPI Score")} value={num(a.kpiScore)} hint={t(`${a.kpis.length} ตัวชี้วัด`, `${a.kpis.length} KPIs`)} />
            <Kpi label={t("Gap ที่ต้องพัฒนา", "Gaps to Develop")} value={scores.filter((s) => (s.gap ?? 0) < 0).length} hint={t("Manager − Expected < 0", "Manager − Expected < 0")} tone="red" />
          </div>
        )}
        <div className="grid g-60">
          <Card title={t("ผลรายสมรรถนะ", "Results by Competency")}>
            <div className="table-wrap"><table className="t">
              <thead><tr><th>{t("สมรรถนะ", "Competency")}</th><th>{t("กลุ่ม", "Type")}</th><th className="center">{t("คาดหวัง", "Expected")}</th><th className="center">Self</th><th className="center">Manager</th><th className="center">Gap</th>{done && <th>{t("สถานะ", "Status")}</th>}</tr></thead>
              <tbody>{scores.map((s) => (
                <tr key={s.id}><td><b>{s.competency.nameEn}</b>{s.managerComment && <div className="xs muted">💬 {s.managerComment}</div>}</td><td><GroupTag group={s.competency.group} /></td>
                  <td className="center">{s.expected}</td><td className="center">{s.selfScore ?? "–"}</td><td className="center"><b>{done ? s.managerScore ?? "–" : "–"}</b></td>
                  <td className="center">{done ? <GapNum gap={s.gap} /> : "–"}</td>{done && <td><GapBadge gap={s.gap} lang={lang} /></td>}</tr>
              ))}</tbody>
            </table></div>
          </Card>
          <div className="stack">
            <Card title={t("ภาพรวม", "Overview")}>
              <Radar labels={radarRows.map((s) => s.competency.nameEn)} values={radarRows.map((s) => (done ? s.managerScore : s.selfScore))} expected={radarRows.map((s) => s.expected)} size={260} />
              <div className="chart-legend"><span><i style={{ background: "var(--primary)" }} />{done ? "Manager" : "Self"}</span><span><i style={{ background: "var(--yellow)" }} />Expected</span></div>
            </Card>
            <Card title="KPI">
              <table className="t"><thead><tr><th>KPI</th><th className="center">W</th><th className="center">Self</th><th className="center">Mgr</th></tr></thead>
                <tbody>{a.kpis.map((k) => <tr key={k.id}><td><b>{k.title}</b><div className="xs muted">{k.target}{k.actual ? ` · ${t("ผลจริง", "Actual")}: ${k.actual}` : ""}</div></td><td className="center">{k.weight}%</td><td className="center">{k.selfScore ?? "–"}</td><td className="center"><b>{done ? k.managerScore ?? "–" : "–"}</b></td></tr>)}</tbody></table>
              {a.managerComment && done && <div className="alert alert-info mt12"><Info /> {a.managerComment}</div>}
            </Card>
            {done && own && <Link href="/me/profile" className="btn btn-primary">{t("ดู Gap Analysis และ IDP ที่แนะนำ", "View Gap Analysis & recommended IDP")}</Link>}
          </div>
        </div>
      </>
    );
  }

  const { g = scores[0]?.competency.group ?? "KPI" } = await searchParams;
  const present = ORDER.filter((k) => k === "KPI" || k === "REVIEW" || scores.some((s) => s.competency.group === k));
  const next = present[present.indexOf(g) + 1];
  const groupScores = scores.filter((s) => s.competency.group === g);
  const missing = scores.filter((s) => s.selfScore === null).length + a.kpis.filter((k) => k.selfScore === null).length;
  const label = (k: string) => ({ CORE: "Core", MANAGERIAL: "Managerial", FUNCTIONAL: "Functional", KPI: "KPI", REVIEW: t("ตรวจทานและส่ง", "Review & Submit") })[k] ?? k;
  const count = (k: string) => k === "KPI" ? `${a.kpis.filter((x) => x.selfScore !== null).length}/${a.kpis.length}` : k === "REVIEW" ? "" : `${scores.filter((s) => s.competency.group === k && s.selfScore !== null).length}/${scores.filter((s) => s.competency.group === k).length}`;

  return (
    <>
      <PageHead crumbs={[{ label: t("การประเมินของฉัน", "My Assessment"), href: "/me/assessment" }, { label: a.cycle.name }]}
        title={t("แบบประเมินตนเอง", "Self Assessment")} sub={`${a.cycle.name} · ${t("ครบกำหนด", "Due")} ${fmtDate(a.cycle.selfDueDate, lang)}`} actions={<StatusBadge status={a.status} lang={lang} />} />
      <Tabs active={g} items={present.map((k) => ({ key: k, label: <>{label(k)} <span className="xs muted">{count(k)}</span></>, href: `/me/assessment/${id}?g=${k}` }))} />
      <div className="alert alert-info"><Info /> {t("ให้คะแนน 1–4 (ไม่มีทศนิยม) ตามพฤติกรรมที่แสดงจริง — กดดู Behavioral Indicators เพื่อเทียบแต่ละระดับ", "Rate 1–4 (no decimals) based on actual behavior — open Behavioral Indicators to compare levels.")}</div>

      <form action={saveSelfAssessment} className="stack">
        <input type="hidden" name="assessmentId" value={id} />
        <input type="hidden" name="return" value={`/me/assessment/${id}?g=${next ?? g}`} />
        <input type="hidden" name="g" value={g} />
        {g === "KPI" && a.kpis.map((k, i) => (
          <Card key={k.id}>
            <div className="row between"><h3 style={{ fontSize: 16, fontWeight: 800 }}>KPI {i + 1}: {k.title}</h3><span className="pill">{t("น้ำหนัก", "Weight")} {k.weight}%</span></div>
            <p className="muted small mt8">{t("เป้าหมาย", "Target")}: {k.target}</p>
            <div className="field mt12"><label>{t("ผลงานจริง", "Actual result")}</label><input className="input" name={`kpiactual_${k.id}`} defaultValue={k.actual ?? ""} placeholder={t("เช่น ส่งงานได้ 95% ของ story points", "e.g. delivered 95% of story points")} /></div>
            <div className="mt12"><RatingInput name={`kpi_${k.id}`} value={k.selfScore} lang={lang} /></div>
          </Card>
        ))}
        {groupScores.map((s) => (
          <Card key={s.id}>
            <CompetencyHeader comp={s.competency} lang={lang} />
            <div className="mt12"><IndicatorDetails comp={s.competency} lang={lang} /></div>
            <div className="mt12"><RatingInput name={`score_${s.id}`} value={s.selfScore} lang={lang} /></div>
            <div className="field mt12"><label className="small">{t("ตัวอย่างพฤติกรรม / ความเห็น (ไม่บังคับ)", "Example / comment (optional)")}</label>
              <textarea className="textarea" name={`comment_${s.id}`} defaultValue={s.selfComment ?? ""} rows={2} /></div>
          </Card>
        ))}
        {g === "REVIEW" && (
          <Card title={t("สรุปก่อนส่ง", "Summary before submitting")}>
            <table className="t"><thead><tr><th>{t("สมรรถนะ/KPI", "Competency / KPI")}</th><th>{t("กลุ่ม", "Group")}</th><th className="center">{t("คะแนนตนเอง", "Self score")}</th></tr></thead>
              <tbody>
                {scores.map((s) => <tr key={s.id}><td><b>{s.competency.nameEn}</b></td><td><GroupTag group={s.competency.group} /></td><td className="center">{s.selfScore ?? <span style={{ color: "var(--red)" }}>{t("ยังไม่ให้คะแนน", "Missing")}</span>}</td></tr>)}
                {a.kpis.map((k) => <tr key={k.id}><td><b>{k.title}</b></td><td><span className="badge tone-green">KPI</span></td><td className="center">{k.selfScore ?? <span style={{ color: "var(--red)" }}>{t("ยังไม่ให้คะแนน", "Missing")}</span>}</td></tr>)}
              </tbody></table>
            {missing > 0
              ? <div className="alert alert-warn mt12">{t(`ยังเหลือ ${missing} ข้อที่ยังไม่ให้คะแนน`, `${missing} items still need a score`)}</div>
              : <div className="alert alert-success mt12"><CheckCircle2 /> {t("ให้คะแนนครบแล้ว — เมื่อส่งแล้วจะแก้ไขไม่ได้ และหัวหน้าจะได้รับแจ้งเตือน", "All items rated — after submitting you can't edit and your manager is notified.")}</div>}
          </Card>
        )}
        <div className="row end">
          {g !== "REVIEW" && <Submit name="intent" value="draft" className="btn btn-outline" pendingText="…">{t("บันทึกฉบับร่าง", "Save draft")}</Submit>}
          {g !== "REVIEW" && next && <Submit name="intent" value="save" className="btn btn-primary">{t("บันทึกและถัดไป", "Save & Next")} →</Submit>}
          {g === "REVIEW" && <Submit name="intent" value="submit" className="btn btn-orange" disabled={missing > 0} confirm={t("ยืนยันส่งแบบประเมิน? ส่งแล้วแก้ไขไม่ได้", "Submit assessment? You cannot edit afterwards.")}>{t("ส่งแบบประเมิน", "Submit Assessment")}</Submit>}
        </div>
      </form>
    </>
  );
}
