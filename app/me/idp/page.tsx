import { eq } from "drizzle-orm";
import { Plus, Sparkles } from "lucide-react";
import { db, schema } from "@/db";
import { getLang, requireUser } from "@/lib/session";
import { tr } from "@/lib/i18n";
import { idpOverview } from "@/lib/queries";
import { latestResult } from "@/lib/services/assessment";
import { createIdp, addGoal } from "../actions";
import { Card, Empty, fmtDate, daysUntil, fullName } from "@/components/ui";
import { Modal, Submit } from "@/components/client";
import { ACTIVITY_TYPES } from "@/lib/constants";
import { V1Data } from "@/components/v1/data";
import MyIDPPage from "@/components/v1/employee/idp/MyIDPPage";
import type { IDPActivity, IDPGoal, IDPStatus, IDPTimelineItem, LearningResource } from "@/components/v1/employee/idp/myIDPTypes";

const L = (th: string, en: string = th) => ({ th, en });

export default async function MyIdp({ searchParams }: { searchParams: Promise<{ new?: string }> }) {
  const user = await requireUser();
  const lang = await getLang();
  const t = tr(lang);
  const { new: preComp } = await searchParams;
  const o = await idpOverview(user.id);
  const primary = o.active[0];
  const comps = await db.query.competencies.findMany({ where: eq(schema.competencies.active, true), orderBy: (c, { asc }) => [asc(c.order)] });
  const result = await latestResult(user.id);
  const scoreOf = (cid: string | null) => (cid ? result?.scores.find((s) => s.competencyId === cid) : undefined);
  const pre = preComp ? scoreOf(preComp) : undefined;
  const today = new Date().toISOString().slice(0, 10);
  const half = new Date(Date.now() + 182 * 86400000).toISOString().slice(0, 10);
  const now = new Date();

  const goalForm = primary && (
    <form action={addGoal} className="form">
      <input type="hidden" name="idpId" value={primary.id} />
      <div className="field"><label>{t("สมรรถนะที่ต้องการพัฒนา", "Competency")}</label>
        <select className="select" name="competencyId" defaultValue={preComp ?? ""}>
          <option value="">{t("— ไม่ระบุ —", "— none —")}</option>
          {comps.map((c) => <option key={c.id} value={c.id}>{c.nameEn} ({c.group})</option>)}
        </select></div>
      <div className="field"><label>{t("ชื่อเป้าหมาย", "Goal title")}</label><input className="input" name="title" required defaultValue={pre ? `Improve ${pre.competency.nameEn} from level ${pre.managerScore} to ${pre.expected}` : ""} /></div>
      <div className="grid g2">
        <div className="field"><label>{t("ระดับปัจจุบัน", "Current level")}</label><input className="input" type="number" min={1} max={4} name="currentLevel" defaultValue={pre?.managerScore ?? ""} /></div>
        <div className="field"><label>{t("ระดับเป้าหมาย", "Target level")}</label><input className="input" type="number" min={1} max={4} name="targetLevel" defaultValue={pre?.expected ?? ""} /></div>
        <div className="field"><label>{t("วันเริ่ม", "Start date")}</label><input className="input" type="date" name="startDate" defaultValue={today} required /></div>
        <div className="field"><label>{t("วันสิ้นสุด", "Due date")}</label><input className="input" type="date" name="dueDate" defaultValue={primary.endDate.toISOString().slice(0, 10)} required /></div>
      </div>
      <div className="field"><label>{t("รายละเอียด", "Description")}</label><textarea className="textarea" name="description" /></div>
      <Submit>{t("เพิ่มเป้าหมาย", "Add goal")}</Submit>
    </form>
  );

  const toolbar = (
    <div className="nx">
      <div className="row" style={{ justifyContent: "flex-end", marginBottom: 16 }}>
        {primary && <Modal trigger={<><Plus /> {t("เพิ่มเป้าหมาย", "Add Goal")}</>} triggerClass="btn btn-outline" title={t("เพิ่มเป้าหมายพัฒนา", "Add development goal")}>{goalForm}</Modal>}
        <Modal trigger={<><Plus /> {t("สร้าง IDP ใหม่", "Create New IDP")}</>} triggerClass={primary ? "btn btn-outline" : "btn btn-primary"} title={t("สร้าง IDP ใหม่", "Create New IDP")}>
          <form action={createIdp} className="form">
            <input type="hidden" name="ai" value="1" />
            <div className="alert alert-info"><Sparkles /> {t("ให้ระบบสร้างเป้าหมายและกิจกรรมจากผล Gap Analysis ล่าสุดโดยอัตโนมัติ", "Let the system build goals and activities from your latest gap analysis.")}</div>
            <Submit className="btn btn-primary">{t("สร้างด้วย AI จาก Gap", "Generate with AI from gaps")}</Submit>
          </form>
          <div className="or">{t("หรือสร้างเอง", "or create manually")}</div>
          <form action={createIdp} className="form">
            <div className="field"><label>{t("ชื่อแผน", "Plan title")}</label><input className="input" name="title" defaultValue={`IDP ${new Date().getFullYear()}`} /></div>
            <div className="grid g2">
              <div className="field"><label>{t("วันเริ่ม", "Start")}</label><input className="input" type="date" name="startDate" defaultValue={today} /></div>
              <div className="field"><label>{t("วันสิ้นสุด", "End")}</label><input className="input" type="date" name="endDate" defaultValue={half} /></div>
            </div>
            <Submit className="btn btn-outline">{t("สร้าง IDP", "Create IDP")}</Submit>
          </form>
        </Modal>
      </div>
      {preComp && primary && <Card title={t("เพิ่มเป้าหมายจากโปรไฟล์สมรรถนะ", "Add goal from competency profile")}>{goalForm}</Card>}
    </div>
  );

  if (!primary)
    return (
      <>
        {toolbar}
        <div className="nx"><Card><Empty title={t("ยังไม่มี IDP", "No active IDP")}>{t("กด 'สร้าง IDP ใหม่' เพื่อเริ่ม", "Click 'Create New IDP' to start.")}</Empty></Card></div>
      </>
    );

  const typeName = (code: string) => {
    const x = ACTIVITY_TYPES.find((a) => a.code === code);
    return x ? L(x.th, x.en) : L(code);
  };
  const statusOf = (s: string, due: Date | null, pendingReview = false): IDPStatus =>
    s === "COMPLETED" ? "Completed" : pendingReview ? "Pending Review" : due && due < now ? "Overdue" : "In Progress";
  const compName = (c: { nameTh: string; nameEn: string } | null | undefined) => (c ? L(c.nameTh || c.nameEn, c.nameEn) : L("-"));
  const gapScore = (cid: string | null) => {
    const s = scoreOf(cid);
    return s ? Math.max(0, s.expected - (s.managerScore ?? 0)) : 0;
  };

  const completedGoals = o.goals.filter((g) => g.status === "COMPLETED").length;
  const overdueActs = o.acts.filter((a) => a.status !== "COMPLETED" && a.dueDate && a.dueDate < now).length;
  const left = Math.max(0, daysUntil(primary.endDate) ?? 0);
  const span = Math.max(1, +primary.endDate - +primary.startDate);
  const elapsed = Math.round(Math.min(1, Math.max(0, (+now - +primary.startDate) / span)) * 100);

  const idpKpis = [
    { title: L("ความคืบหน้า IDP", "Overall IDP Progress"), value: `${o.progress}%`, detail: L(`กิจกรรมสำเร็จ ${o.done} จาก ${o.acts.length}`, `${o.done} of ${o.acts.length} activities done`), icon: "◎", tone: "blue", progress: o.progress },
    { title: L("Active IDP"), value: String(o.active.length), detail: L(primary.title), icon: "▣", tone: "orange", progress: 100 },
    { title: L("เป้าหมายที่สำเร็จ", "Completed Goals"), value: `${completedGoals} / ${o.goals.length}`, detail: L(`สำเร็จแล้ว ${o.goals.length ? Math.round((completedGoals / o.goals.length) * 100) : 0}%`, `${o.goals.length ? Math.round((completedGoals / o.goals.length) * 100) : 0}% completed`), icon: "☑", tone: "green", progress: o.goals.length ? Math.round((completedGoals / o.goals.length) * 100) : 0 },
    { title: L("เป้าหมายสิ้นสุด", "Target Completion"), value: fmtDate(primary.endDate, lang), detail: L(`เหลือ ${left} วัน`, `${left} days left`), icon: "▦", tone: "purple", progress: elapsed },
    { title: L("กิจกรรมเกินกำหนด", "Overdue Activities"), value: String(overdueActs), detail: L(overdueActs ? "ต้องดำเนินการ" : "ไม่มีงานค้าง", overdueActs ? "Requires attention" : "All on track"), icon: "!", tone: "red", progress: o.acts.length ? Math.round((overdueActs / o.acts.length) * 100) : 0 },
  ];

  const gapGoals = o.goals.filter((g) => g.competencyId && gapScore(g.competencyId) > 0);
  const activeIDP = {
    title: L(primary.title),
    period: L(`${fmtDate(primary.startDate, "th")} - ${fmtDate(primary.endDate, "th")}`, `${fmtDate(primary.startDate, "en")} - ${fmtDate(primary.endDate, "en")}`),
    owner: fullName(user),
    relatedTo: L("Performance & Competency Gap"),
    badge: primary.aiGenerated ? L("Recommended IDP") : L("Personal IDP"),
    about: primary.aiGenerated
      ? L("แผนนี้แนะนำจากช่องว่างสมรรถนะล่าสุดและเส้นทางการพัฒนาของคุณ", "This plan is recommended based on your latest competency gaps and development path.")
      : L(`แผนพัฒนาที่มี ${o.goals.length} เป้าหมาย และ ${o.acts.length} กิจกรรม`, `A development plan with ${o.goals.length} goals and ${o.acts.length} activities.`),
    href: o.goals[0] ? `/me/idp/${o.goals[0].id}` : "/me/idp",
  };

  const idpGoals: IDPGoal[] = o.goals.map((g) => {
    const types = [...new Set(g.activities.map((a) => a.type))];
    const reviewed = g.activities.flatMap((a) => a.evidence).filter((e) => e.reviewNote).at(-1);
    return {
      id: g.id,
      title: L(g.title),
      relatedGap: compName(g.competency),
      gapScore: gapScore(g.competencyId),
      activityType: types.length === 1 ? typeName(types[0]) : types.length ? L(`${types.length} ประเภท`, `${types.length} types`) : L("-"),
      progress: o.goalProgress(g),
      status: statusOf(g.status, g.dueDate, g.activities.some((a) => a.evidence.some((e) => e.status === "PENDING"))),
      targetDate: fmtDate(g.dueDate, lang),
      managerFeedback: reviewed?.reviewNote ? L(reviewed.reviewNote) : L("-"),
      href: `/me/idp/${g.id}`,
    };
  });

  const evidenceText = (ev: { status: string }[]) => {
    const last = ev.at(-1);
    if (!last) return L("ยังไม่มีหลักฐาน", "No evidence yet");
    return last.status === "APPROVED" ? L("อนุมัติแล้ว", "Approved") : last.status === "REJECTED" ? L("ถูกปฏิเสธ", "Rejected") : L("รอตรวจสอบ", "Pending review");
  };
  const idpActivities: IDPActivity[] = o.goals.flatMap((g) =>
    g.activities.map((a) => ({
      id: a.id,
      title: L(a.title),
      description: L(a.note || a.course?.title || typeName(a.type).th, a.note || a.course?.title || typeName(a.type).en),
      relatedGoal: L(g.title),
      activityType: typeName(a.type),
      progress: a.progress,
      status: statusOf(a.status, a.dueDate, a.evidence.at(-1)?.status === "PENDING"),
      targetDate: a.dueDate ? fmtDate(a.dueDate, lang) : fmtDate(g.dueDate, lang),
      evidenceStatus: evidenceText(a.evidence),
      href: `/me/idp/${g.id}`,
    })),
  );

  const learningResources: LearningResource[] = o.goals.flatMap((g) =>
    g.activities.filter((a) => a.course).map((a) => ({
      id: a.id,
      title: L(a.course!.title),
      provider: `1Moby LMS · ${a.course!.durationMin} min`,
      relatedGap: compName(g.competency),
      progress: a.progress,
      status: statusOf(a.status, a.dueDate),
      href: `/me/learning/course/${a.courseId}`,
    })),
  );

  const idpTimeline: IDPTimelineItem[] = [
    { id: "start", date: fmtDate(primary.startDate, lang), title: L("เริ่มแผน IDP", "IDP started"), description: L(primary.title), status: "Completed" as IDPStatus },
    ...[...o.goals].sort((a, b) => +a.dueDate - +b.dueDate).map((g) => ({
      id: g.id,
      date: fmtDate(g.dueDate, lang),
      title: L(g.title),
      description: L(`กำหนดเสร็จเป้าหมาย · ${o.goalProgress(g)}%`, `Goal due · ${o.goalProgress(g)}% complete`),
      status: statusOf(g.status, g.dueDate),
    })),
    { id: "end", date: fmtDate(primary.endDate, lang), title: L("สิ้นสุดแผน IDP", "IDP end date"), description: L("สรุปผลและ feedback จากหัวหน้า", "Wrap-up and manager feedback"), status: (o.progress >= 100 ? "Completed" : "In Progress") as IDPStatus },
  ];

  const scores = (result?.scores ?? []).filter((s) => s.managerScore !== null);
  const strengths = scores
    .filter((s) => (s.gap ?? 0) >= 0)
    .sort((a, b) => (b.managerScore ?? 0) - (a.managerScore ?? 0))
    .slice(0, 5)
    .map((s) => ({ name: compName(s.competency), score: s.managerScore ?? 0 }));
  const dev = scores.filter((s) => (s.gap ?? 0) < 0).sort((a, b) => (a.gap ?? 0) - (b.gap ?? 0));
  const topDevelopmentAreas = dev.slice(0, 5).map((s) => ({ name: compName(s.competency), gap: -(s.gap ?? 0) }));
  const top2 = dev.slice(0, 2).map((s) => s.competency);
  const recommendedFocusText = top2.length
    ? L(
        `ควรโฟกัสพัฒนา ${top2.map((c) => c.nameTh || c.nameEn).join(" และ ")} ก่อน เพราะเป็น Gap ที่มีลำดับความสำคัญสูงสุดและส่งผลต่อการเติบโตในสายงานของคุณโดยตรง`,
        `Focus on improving ${top2.map((c) => c.nameEn).join(" and ")} first because these are the highest priority gaps and directly support your career growth.`,
      )
    : L("ทุกสมรรถนะอยู่ในระดับที่คาดหวังแล้ว ลองตั้งเป้าหมายเพื่อต่อยอดจุดแข็งของคุณ", "All competencies meet expectations — set stretch goals to build on your strengths.");

  const nextGoal = o.goals.find((g) => g.status !== "COMPLETED") ?? o.goals[0];
  const goalHref = nextGoal ? `/me/idp/${nextGoal.id}` : "/me/idp";
  const idpActions = [
    { href: goalHref, icon: "◎", title: L("อัปเดตความคืบหน้า", "Update Progress"), detail: L("อัปเดตความคืบหน้ากิจกรรม", "Update your activity progress"), tone: "blue" },
    { href: `${goalHref}#evidence`, icon: "⇧", title: L("อัปโหลดหลักฐาน", "Upload Evidence"), detail: L("แนบเอกสารหรือหลักฐาน", "Upload documents or proof"), tone: "green" },
    { href: "/me/learning?tab=recommended", icon: "▣", title: L("คอร์สที่แนะนำ", "View Recommended Course"), detail: L("ดูคอร์สที่แนะนำจาก Gap", "See recommended learning"), tone: "orange" },
    { href: "/me/profile", icon: "⇩", title: L("ดูผล Gap Analysis", "View Gap Analysis"), detail: L("กลับไปดูโปรไฟล์สมรรถนะ", "Back to competency profile"), tone: "purple" },
  ];

  return (
    <>
      {toolbar}
      <V1Data
        value={{
          idpTabs: [
            { id: "goals", label: L("เป้าหมายและความคืบหน้า", "Goals & Progress") },
            { id: "activities", label: L("กิจกรรมพัฒนา", "Development Activities") },
            { id: "resources", label: L("แหล่งเรียนรู้", "Learning Resources") },
            { id: "timeline", label: L("Timeline") },
          ],
          idpKpis, activeIDP, idpGoals, idpActivities, learningResources, idpTimeline,
          strengths, topDevelopmentAreas, recommendedFocusText, idpActions,
          gapGoals: gapGoals.length,
        }}
      >
        <MyIDPPage />
      </V1Data>
    </>
  );
}
