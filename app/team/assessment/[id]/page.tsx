import { notFound } from "next/navigation";
import { eq } from "drizzle-orm";
import { Info, CheckCircle2 } from "lucide-react";
import { db, schema } from "@/db";
import { canView, getLang, requireRole } from "@/lib/session";
import { tr } from "@/lib/i18n";
import { saveManagerEvaluation, updateKpis } from "../../actions";
import { Card, PageHead, StatusBadge, GapNum, GapBadge, GroupTag, fullName, fmtDate, num, Kpi } from "@/components/ui";
import { RatingInput, CompetencyHeader, IndicatorDetails } from "@/components/assessment";
import { Submit, Modal } from "@/components/client";
import { levelLabel } from "@/lib/constants";

export default async function Evaluate({ params }: { params: Promise<{ id: string }> }) {
  const me = await requireRole("MANAGER", "ADMIN");
  const lang = await getLang();
  const t = tr(lang);
  const { id } = await params;
  const a = await db.query.assessments.findFirst({
    where: eq(schema.assessments.id, id),
    with: { cycle: true, employee: true, kpis: true, scores: { with: { competency: { with: { indicators: true } } } } },
  });
  if (!a || a.employeeId === me.id || !(await canView(me, a.employeeId))) notFound();
  const scores = [...a.scores].sort((x, y) => x.competency.order - y.competency.order);
  const done = a.status === "COMPLETED";
  const canEdit = !done && (["SELF_SUBMITTED", "MANAGER_IN_PROGRESS"].includes(a.status) || me.role === "ADMIN") && (a.managerId === me.id || me.role === "ADMIN" || !a.managerId);
  const missing = scores.filter((s) => s.managerScore === null).length + a.kpis.filter((k) => k.managerScore === null).length;
  const emp = a.employee;

  return (
    <>
      <PageHead crumbs={[{ label: t("ประเมินทีม", "Team Assessment"), href: "/team/assessment" }, { label: fullName(emp) }]}
        title={`${t("ประเมิน", "Evaluate")}: ${fullName(emp)}`} sub={`${emp.position} · ${levelLabel(emp.level)} · ${a.cycle.name} · ${t("ส่งประเมินตนเอง", "Self submitted")} ${fmtDate(a.selfSubmittedAt, lang)}`}
        actions={<>{canEdit && (
          <Modal trigger={t("แก้ไข KPI", "Edit KPIs")} triggerClass="btn btn-outline btn-sm" title={t("กำหนด KPI ของพนักงาน", "Set employee KPIs")} wide>
            <form action={updateKpis} className="form">
              <input type="hidden" name="assessmentId" value={id} />
              {a.kpis.map((k) => (
                <div key={k.id} className="grid" style={{ gridTemplateColumns: "2fr 2fr 80px 70px", gap: 8, alignItems: "center" }}>
                  <input className="input" name={`t_${k.id}`} defaultValue={k.title} /><input className="input" name={`g_${k.id}`} defaultValue={k.target} />
                  <input className="input" type="number" name={`w_${k.id}`} defaultValue={k.weight} /><label className="check xs"><input type="checkbox" name={`del_${k.id}`} value="1" /> {t("ลบ", "Delete")}</label>
                </div>
              ))}
              <div className="small bold">{t("เพิ่ม KPI", "Add KPI")}</div>
              <div className="grid" style={{ gridTemplateColumns: "2fr 2fr 80px", gap: 8 }}><input className="input" name="newTitle" placeholder="KPI" /><input className="input" name="newTarget" placeholder="Target" /><input className="input" type="number" name="newWeight" placeholder="W%" /></div>
              <Submit>{t("บันทึก KPI", "Save KPIs")}</Submit>
            </form>
          </Modal>
        )}<StatusBadge status={a.status} lang={lang} /></>} />
      {done && (
        <div className="grid g4">
          <Kpi label="Final" value={`${num(a.finalScore)} / 4`} /><Kpi label="Competency" value={num(a.competencyScore)} /><Kpi label="KPI" value={num(a.kpiScore)} />
          <Kpi label="Gaps" value={scores.filter((s) => (s.gap ?? 0) < 0).length} tone="red" />
        </div>
      )}
      {canEdit && <div className="alert alert-info"><Info /> {t("คะแนนของหัวหน้าใช้คำนวณ Gap (คะแนนหัวหน้า − ระดับคาดหวัง) และระบบจะสร้าง IDP แนะนำให้พนักงานทันทีเมื่อส่งผล", "Your score drives the gap (manager − expected). When you submit, the system generates a recommended IDP for the employee.")}</div>}
      {!canEdit && !done && <div className="alert alert-warn">{t("พนักงานยังไม่ส่งแบบประเมินตนเอง", "The employee has not submitted the self-assessment yet.")}</div>}
      <form action={saveManagerEvaluation} className="stack">
        <input type="hidden" name="assessmentId" value={id} />
        {scores.map((s) => (
          <Card key={s.id}>
            <CompetencyHeader comp={s.competency} lang={lang} expected={s.expected} />
            <div className="mt12"><IndicatorDetails comp={s.competency} lang={lang} /></div>
            <div className="grid g-40 mt12" style={{ alignItems: "start" }}>
              <div className="stat-tile"><span>{t("คะแนนที่พนักงานประเมินตนเอง", "Employee self score")}</span><b>{s.selfScore ?? "–"}</b>{s.selfComment && <div className="xs muted">“{s.selfComment}”</div>}</div>
              <div>
                <div className="small bold" style={{ marginBottom: 6 }}>{t("คะแนนของหัวหน้า", "Manager score")} {done && <><GapNum gap={s.gap} /> <GapBadge gap={s.gap} lang={lang} /></>}</div>
                <RatingInput name={`m_${s.id}`} value={s.managerScore} lang={lang} disabled={!canEdit} compact />
                <input className="input mt8" name={`mc_${s.id}`} defaultValue={s.managerComment ?? ""} placeholder={t("ความเห็น / feedback", "Comment / feedback")} disabled={!canEdit} />
              </div>
            </div>
          </Card>
        ))}
        <Card title="KPI" action={canEdit && <span className="xs muted">{t("แก้ไข KPI ได้ที่ปุ่มด้านบน", "Edit KPIs with the button at the top")}</span>}>
          <table className="t"><thead><tr><th>KPI</th><th>{t("เป้าหมาย / ผลจริง", "Target / Actual")}</th><th className="center">W</th><th className="center">Self</th><th style={{ width: 260 }}>Manager</th></tr></thead>
            <tbody>{a.kpis.map((k) => (
              <tr key={k.id}><td><b>{k.title}</b></td><td className="small">{k.target}<div className="muted">{k.actual ?? "–"}</div></td><td className="center">{k.weight}%</td><td className="center">{k.selfScore ?? "–"}</td>
                <td><RatingInput name={`mk_${k.id}`} value={k.managerScore} lang={lang} disabled={!canEdit} compact /></td></tr>
            ))}</tbody></table>
        </Card>
        <Card title={t("ความเห็นภาพรวม", "Overall comment")}>
          <textarea className="textarea" name="managerComment" defaultValue={a.managerComment ?? ""} disabled={!canEdit} placeholder={t("สรุปจุดแข็งและสิ่งที่ควรพัฒนา", "Summarize strengths and areas to develop")} />
        </Card>
        {canEdit && (
          <div className="row end">
            {missing > 0 && <span className="small muted">{t(`เหลือ ${missing} ข้อ`, `${missing} items left`)}</span>}
            <Submit name="intent" value="save" className="btn btn-outline">{t("บันทึกฉบับร่าง", "Save draft")}</Submit>
            <Submit name="intent" value="submit" className="btn btn-orange" confirm={t("ยืนยันส่งผลประเมิน? พนักงานจะเห็นผลและ IDP แนะนำ", "Submit evaluation? The employee will see results and a recommended IDP.")}><CheckCircle2 /> {t("ส่งผลประเมิน", "Submit Evaluation")}</Submit>
          </div>
        )}
      </form>
      {done && <Card title={t("สรุปผล", "Summary")}><table className="t"><tbody>{scores.map((s) => <tr key={s.id}><td><b>{s.competency.nameEn}</b> <GroupTag group={s.competency.group} /></td><td>Self {s.selfScore ?? "–"}</td><td>Mgr <b>{s.managerScore ?? "–"}</b></td><td>Exp {s.expected}</td><td><GapNum gap={s.gap} /></td><td><GapBadge gap={s.gap} lang={lang} /></td></tr>)}</tbody></table></Card>}
    </>
  );
}
