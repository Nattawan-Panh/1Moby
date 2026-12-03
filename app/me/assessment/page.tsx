import { desc, eq } from "drizzle-orm";
import { db, schema } from "@/db";
import { getLang, requireUser } from "@/lib/session";
import { activeCycle } from "@/lib/services/assessment";
import { fmtDate, daysUntil, num } from "@/components/ui";
import { V1Data } from "@/components/v1/data";
import MyAssessmentPage from "@/components/v1/employee/my-assessment/MyAssessmentPage";
import type { AssessmentItem, AssessmentStatus, CompletedAssessmentItem, AssessmentHistoryItem } from "@/components/v1/employee/my-assessment/myAssessmentTypes";

const GROUPS = [
  { key: "CORE", icon: "◎", tone: "blue", title: "Core Assessment", th: "สมรรถนะหลักขององค์กร", en: "Organization core competencies" },
  { key: "MANAGERIAL", icon: "♙", tone: "purple", title: "Managerial Assessment", th: "สมรรถนะด้านการบริหารจัดการ", en: "Management competencies" },
  { key: "FUNCTIONAL", icon: "</>", tone: "orange", title: "Functional Assessment", th: "สมรรถนะตามสายงาน", en: "Role-specific competencies" },
] as const;

const SUBMITTED = ["SELF_SUBMITTED", "MANAGER_IN_PROGRESS"];

function v1Status(dbStatus: string, overdue: boolean): AssessmentStatus {
  if (dbStatus === "COMPLETED") return "result-ready";
  if (SUBMITTED.includes(dbStatus)) return "submitted";
  if (overdue) return "overdue";
  return dbStatus === "SELF_IN_PROGRESS" ? "in-progress" : "pending";
}

export default async function MyAssessment() {
  const user = await requireUser();
  const lang = await getLang();
  const cycle = await activeCycle();
  const all = await db.query.assessments.findMany({
    where: eq(schema.assessments.employeeId, user.id),
    with: { cycle: true, scores: { with: { competency: true } }, kpis: true },
    orderBy: [desc(schema.assessments.createdAt)],
  });
  const current = all.find((a) => a.cycleId === cycle?.id);
  const left = daysUntil(cycle?.selfDueDate) ?? 0;
  const due = cycle ? fmtDate(cycle.selfDueDate, lang) : "-";
  const editable = !!current && ["NOT_STARTED", "SELF_IN_PROGRESS"].includes(current.status);

  const currentCycle = cycle
    ? {
        title: cycle.name,
        period: `${fmtDate(cycle.startDate, lang)} - ${fmtDate(cycle.endDate, lang)}`,
        timeRemainingDays: Math.max(0, left),
        cycleProgress: Math.round(
          Math.min(1, Math.max(0, (Date.now() - +cycle.startDate) / Math.max(1, +cycle.endDate - +cycle.startDate))) * 100,
        ),
      }
    : { title: lang === "th" ? "ยังไม่มีรอบการประเมินที่เปิดอยู่" : "No active assessment cycle", period: "-", timeRemainingDays: 0, cycleProgress: 0 };

  const pendingAssessments: AssessmentItem[] = [];
  if (current && current.status !== "COMPLETED") {
    for (const g of GROUPS) {
      const items = current.scores.filter((s) => s.competency.group === g.key);
      if (!items.length) continue;
      const done = items.filter((s) => s.selfScore !== null).length;
      const status: AssessmentStatus = editable
        ? left < 0 ? "overdue" : done === 0 ? "pending" : "in-progress"
        : "submitted";
      pendingAssessments.push({
        id: g.key,
        categoryTitle: { th: g.title, en: g.title },
        categoryDescription: { th: g.th, en: g.en },
        icon: g.icon,
        iconTone: g.tone,
        title: { th: g.title, en: g.title },
        description: {
          th: `ประเมิน ${items.length} สมรรถนะ · ทำแล้ว ${done}/${items.length}`,
          en: `Assess ${items.length} competencies · ${done}/${items.length} done`,
        },
        competencyCount: items.length,
        competencies: items.map((s) => ({ th: s.competency.nameTh || s.competency.nameEn, en: s.competency.nameEn })),
        dueDate: due,
        status,
        href: `/me/assessment/${current.id}?g=${g.key}`,
      });
    }
    if (current.kpis.length) {
      const done = current.kpis.filter((k) => k.selfScore !== null).length;
      pendingAssessments.push({
        id: "KPI",
        categoryTitle: { th: "KPI", en: "KPI" },
        categoryDescription: { th: "ผลลัพธ์ของงาน (Key Performance Indicators)", en: "Work results (Key Performance Indicators)" },
        icon: "▥",
        iconTone: "green",
        title: { th: "KPI Self-Review", en: "KPI Self-Review" },
        description: { th: `ประเมินตนเอง ${current.kpis.length} ตัวชี้วัด`, en: `Self-rate ${current.kpis.length} KPIs` },
        competencyCount: current.kpis.length,
        competencies: current.kpis.map((k) => ({ th: k.title, en: k.title })),
        dueDate: due,
        status: editable ? (done === 0 ? "pending" : "in-progress") : "submitted",
        href: `/me/assessment/${current.id}?g=KPI`,
      });
    }
    if (editable) {
      pendingAssessments.push({
        id: "REVIEW",
        categoryTitle: { th: "ตรวจทานและส่ง", en: "Review & Submit" },
        categoryDescription: { th: "ตรวจทานคะแนนทั้งหมดก่อนส่งให้หัวหน้า", en: "Review all ratings before sending to your manager" },
        icon: "✓",
        iconTone: "gray",
        title: { th: "ตรวจทานและส่งแบบประเมิน", en: "Review & Submit Assessment" },
        description: { th: "ส่งแบบประเมินตนเองเมื่อประเมินครบทุกหัวข้อ", en: "Submit your self-assessment once every section is rated" },
        competencyCount: 0,
        competencies: [
          { th: `ประเมินแล้ว ${current.scores.filter((s) => s.selfScore !== null).length}/${current.scores.length} สมรรถนะ`, en: `${current.scores.filter((s) => s.selfScore !== null).length}/${current.scores.length} competencies rated` },
          { th: `KPI ${current.kpis.filter((k) => k.selfScore !== null).length}/${current.kpis.length}`, en: `KPI ${current.kpis.filter((k) => k.selfScore !== null).length}/${current.kpis.length}` },
        ],
        dueDate: due,
        status: left < 0 ? "overdue" : "in-progress",
        href: `/me/assessment/${current.id}?g=REVIEW`,
      });
    }
  }

  const finished = all.filter((a) => !["NOT_STARTED", "SELF_IN_PROGRESS"].includes(a.status));
  const typesOf = (a: (typeof all)[number]) =>
    GROUPS.filter((g) => a.scores.some((s) => s.competency.group === g.key)).map((g) => g.title.replace(" Assessment", "")).join(", ") || "-";
  const resultOf = (a: (typeof all)[number]) =>
    a.status === "COMPLETED"
      ? { th: `คะแนนรวม ${num(a.finalScore)} / 4`, en: `Final ${num(a.finalScore)} / 4` }
      : { th: "รอหัวหน้าประเมิน", en: "Waiting for manager" };

  const completedAssessments: CompletedAssessmentItem[] = finished.map((a) => ({
    id: a.id,
    title: { th: a.cycle.name, en: a.cycle.name },
    type: typesOf(a),
    submittedOn: fmtDate(a.selfSubmittedAt ?? a.createdAt, lang),
    status: v1Status(a.status, false),
    result: resultOf(a),
    href: `/me/assessment/${a.id}`,
  }));

  const assessmentHistory: AssessmentHistoryItem[] = all.map((a) => ({
    id: a.id,
    cycle: a.cycle.name,
    period: `${fmtDate(a.cycle.startDate, lang)} - ${fmtDate(a.cycle.endDate, lang)}`,
    type: typesOf(a),
    status: v1Status(a.status, a.cycle.status === "CLOSED" && a.status !== "COMPLETED"),
    submittedOn: a.selfSubmittedAt ? fmtDate(a.selfSubmittedAt, lang) : "-",
    result: a.status === "COMPLETED" ? resultOf(a) : { th: "-", en: "-" },
    href: `/me/assessment/${a.id}`,
  }));

  return (
    <V1Data value={{ currentCycle, pendingAssessments, completedAssessments, assessmentHistory }}>
      <MyAssessmentPage />
    </V1Data>
  );
}
