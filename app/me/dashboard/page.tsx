import { and, desc, eq, inArray, ne } from "drizzle-orm";
import { db, schema } from "@/db";
import { requireUser } from "@/lib/session";
import { relTime } from "@/lib/i18n";
import { activeCycle, latestResult } from "@/lib/services/assessment";
import { pointBalance, expiringSoon } from "@/lib/services/gamification";
import { recommendForUser } from "@/lib/services/recommend";
import { idpOverview, missionsFor, myEnrollments } from "@/lib/queries";
import { daysUntil, num } from "@/components/ui";
import { V1Data } from "@/components/v1/data";
import EmployeeDashboardPage from "@/components/v1/employee/dashboard/EmployeeDashboardPage";

const L = (th: string, en: string) => ({ th, en });

export default async function Dashboard() {
  const user = await requireUser();
  const cycle = await activeCycle();
  const current = cycle
    ? await db.query.assessments.findFirst({ where: and(eq(schema.assessments.cycleId, cycle.id), eq(schema.assessments.employeeId, user.id)), with: { scores: true, kpis: true } })
    : null;
  const result = await latestResult(user.id);
  const idp = await idpOverview(user.id);
  const ens = await myEnrollments(user.id);
  const active = ens.filter((e) => e.status !== "COMPLETED");
  const learningPct = active.length ? Math.round(active.reduce((a, e) => a + e.progress, 0) / active.length) : ens.length ? 100 : 0;
  const balance = await pointBalance(user.id);
  const expiring = await expiringSoon(user.id, 60);
  const missions = (await missionsFor(user.id)).filter((m) => m.period === "DAILY");
  const pendingRedeem = await db.query.redemptions.findMany({ where: and(eq(schema.redemptions.userId, user.id), inArray(schema.redemptions.status, ["PENDING", "APPROVED", "READY"])), with: { reward: true } });
  const logs = await db.query.activityLogs.findMany({ where: and(eq(schema.activityLogs.userId, user.id), ne(schema.activityLogs.module, "AUTH")), orderBy: [desc(schema.activityLogs.createdAt)], limit: 5 });
  const recs = await recommendForUser(user.id);

  const total = current ? current.scores.length + current.kpis.length : 0;
  const filled = current ? current.scores.filter((s) => s.selfScore !== null).length + current.kpis.filter((k) => k.selfScore !== null).length : 0;
  const selfDone = current ? !["NOT_STARTED", "SELF_IN_PROGRESS"].includes(current.status) : false;
  const assessPct = selfDone ? 100 : total ? Math.round((filled / total) * 100) : 0;
  const dueIn = daysUntil(cycle?.selfDueDate) ?? 0;
  const statusText: Record<string, string> = { NOT_STARTED: "Not Started", SELF_IN_PROGRESS: "In Progress", SELF_SUBMITTED: "Submitted", MANAGER_IN_PROGRESS: "In Review", COMPLETED: "Completed" };
  const score = result?.competencyScore ?? null;

  const kpiItems = [
    { title: L("สถานะการประเมิน", "Assessment Status"), value: current ? statusText[current.status] : "No cycle",
      detail: selfDone ? L("ส่งแบบประเมินตนเองแล้ว", "Self-assessment submitted") : cycle ? L(`เหลือเวลา Self-assessment อีก ${dueIn} วัน`, `Self-assessment due in ${dueIn} days`) : L("ยังไม่มีรอบประเมิน", "No active cycle"),
      progress: assessPct, progressLabel: `${assessPct}%`, icon: "📋", tone: "orange", href: current && selfDone ? `/me/assessment/${current.id}` : "/me/assessment",
      action: selfDone ? L("ดูแบบประเมิน", "View Assessment") : L("ทำแบบประเมินต่อ", "Continue Assessment") },
    { title: L("คะแนนสมรรถนะ", "Competency Score"), value: score !== null ? `${Number(score).toFixed(2)} / 4.00` : "– / 4.00",
      detail: result ? L(`คะแนนเฉลี่ยจาก ${result.cycle.name}`, `Average from ${result.cycle.name}`) : L("ยังไม่มีผลประเมิน", "No result yet"),
      progress: score !== null ? Math.round((score / 4) * 100) : 0, progressLabel: score !== null ? num(score) : "–", icon: "↗", tone: "blue", href: "/me/profile", action: L("ดูโปรไฟล์", "View Profile") },
    { title: L("ความคืบหน้า IDP", "IDP Progress"), value: `${idp.progress}%`, detail: L(`สำเร็จแล้ว ${idp.done} จาก ${idp.acts.length} กิจกรรม`, `${idp.done} of ${idp.acts.length} activities completed`),
      progress: idp.progress, progressLabel: `${idp.progress}%`, icon: "🗺️", tone: "blue", href: "/me/idp", action: L("ดู IDP", "View IDP") },
    { title: L("ความคืบหน้าการเรียน", "Learning Progress"), value: `${learningPct}%`, detail: L(`มี ${active.length} คอร์สที่กำลังเรียน`, `${active.length} courses active`),
      progress: learningPct, progressLabel: `${learningPct}%`, icon: "📘", tone: "yellow", href: "/me/learning", action: L("ไปที่การเรียนรู้", "Go to Learning") },
  ];

  const tasks: { title: { th: string; en: string }; status: { th: string; en: string }; tone: string; href: string }[] = [];
  if (current && !selfDone) tasks.push({ title: L("ทำ Self Assessment ให้เสร็จ", "Complete Self Assessment"), status: dueIn <= 7 ? L("ใกล้ครบกำหนด", "Due soon") : L(`อีก ${dueIn} วัน`, `${dueIn} days left`), tone: "orange", href: "/me/assessment" });
  for (const e of active.slice(0, 2)) tasks.push({ title: L(`เรียนคอร์ส ${e.course.title} ต่อ`, `Continue Course: ${e.course.title}`), status: e.status === "LOCKED" ? L("ถูกล็อก", "Locked") : L("กำลังเรียน", "In progress"), tone: "blue", href: `/me/learning/course/${e.courseId}` });
  const needEvidence = idp.acts.find((a) => !a.courseId && a.status !== "COMPLETED" && a.evidence.length === 0);
  if (needEvidence) tasks.push({ title: L(`อัปเดตหลักฐาน IDP: ${needEvidence.title}`, `Update IDP Evidence: ${needEvidence.title}`), status: L("รอดำเนินการ", "Pending"), tone: "gray", href: `/me/idp/${needEvidence.goalId}` });
  if (missions.some((m) => !m.completed)) tasks.push({ title: L("ทำภารกิจประจำวัน", "Complete Daily Mission"), status: L("วันนี้", "Today"), tone: "green", href: "/me/missions" });
  if (pendingRedeem[0]) tasks.push({ title: L(`ตรวจสอบคำขอแลกรางวัล: ${pendingRedeem[0].reward.name}`, `Review reward request: ${pendingRedeem[0].reward.name}`), status: pendingRedeem[0].status === "READY" ? L("พร้อมรับ", "Ready") : L("รออนุมัติ", "Pending"), tone: "gray", href: "/me/rewards/history" });

  const gaps = (result?.scores ?? []).filter((s) => (s.gap ?? 0) < 0).sort((a, b) => (a.gap ?? 0) - (b.gap ?? 0)).slice(0, 3).map((s) => ({
    name: L(s.competency.nameEn, s.competency.nameEn), gap: Math.abs(s.gap ?? 0).toFixed(2), priority: (s.gap ?? 0) <= -2 ? L("High", "High") : L("Medium", "Medium"),
  }));
  const recommendedCourses = recs.flatMap((r) => r.courses.slice(0, 1).map((c) => ({
    title: L(c.title, c.title), reason: L(`แนะนำจาก Gap ด้าน ${r.competency}`, `Recommended for ${r.competency} gap`),
    progress: ens.find((x) => x.courseId === c.id)?.progress ?? 0, href: `/me/learning/course/${c.id}`,
  }))).slice(0, 3);
  const typeMeta = [["ONLINE_COURSE", "Online Course", "#006BFF"], ["COACHING", "Coaching", "#0055cc"], ["OJT", "OJT", "#FC4C02"], ["SELF_LEARNING", "Self Learning", "#FFA400"]] as const;
  const idpActivities = typeMeta.map(([code, title, color]) => {
    const list = idp.acts.filter((a) => a.type === code);
    return { title, progress: list.length ? Math.round(list.reduce((a, x) => a + x.progress, 0) / list.length) : 0, color };
  });
  const moduleName: Record<string, string> = { LMS: "Learning", IDP: "IDP", ASSESSMENT: "Assessment", REWARD: "Reward", AUTH: "Login" };
  const activities = logs.map((l) => {
    const txt = `${l.action.replaceAll("_", " ").toLowerCase().replace(/^\w/, (c) => c.toUpperCase())}${l.detail ? ` — ${l.detail}` : ""}`;
    return { id: l.id, activity: L(txt, txt), module: moduleName[l.module] ?? l.module, date: L(relTime(l.createdAt, "th"), relTime(l.createdAt, "en")), status: L("Completed", "Completed"), tone: "green" };
  });
  const rs = (result?.scores ?? []).filter((s) => s.managerScore !== null).sort((a, b) => a.competency.order - b.competency.order);

  return (
    <V1Data value={{
      kpiItems, tasks, gaps, recommendedCourses, idpActivities, activities,
      activeCourses: active.slice(0, 3).map((e) => ({ title: e.course.title, progress: e.progress })),
      radar: { labels: rs.map((s) => s.competency.nameEn), current: rs.map((s) => s.managerScore), expected: rs.map((s) => s.expected) },
      missions: missions.map((m) => ({ title: L(m.titleTh ?? m.title, m.title), done: m.completed })),
      points: { balance, expiring },
    }}>
      <EmployeeDashboardPage />
    </V1Data>
  );
}
