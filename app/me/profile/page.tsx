import { and, eq } from "drizzle-orm";
import { db, schema } from "@/db";
import { getLang, requireUser } from "@/lib/session";
import { tr } from "@/lib/i18n";
import { latestResult } from "@/lib/services/assessment";
import { recommendForUser } from "@/lib/services/recommend";
import { Card, Empty, num } from "@/components/ui";
import { V1Data } from "@/components/v1/data";
import MyCompetencyProfilePage from "@/components/v1/employee/profile-gap/MyCompetencyProfilePage";
import type {
  CompetencyGapRow,
  CompetencyProfileKpi,
  DevelopmentFocus,
  GapPriority,
} from "@/components/v1/employee/profile-gap/myCompetencyProfileTypes";

const GROUP_LABEL: Record<string, string> = { CORE: "Core", MANAGERIAL: "Managerial", FUNCTIONAL: "Functional" };

const ACTIVITY_FOCUS: DevelopmentFocus[] = [
  { title: { th: "Online Course", en: "Online Course" }, description: { th: "เรียนรู้พื้นฐานและแนวทางปฏิบัติที่เกี่ยวข้อง", en: "Build knowledge and skills through structured lessons" }, icon: "🎓" },
  { title: { th: "Coaching", en: "Coaching" }, description: { th: "รับคำแนะนำจากหัวหน้างานหรือผู้เชี่ยวชาญ", en: "Get guidance from manager or expert" }, icon: "💬" },
  { title: { th: "OJT", en: "OJT" }, description: { th: "ฝึกปฏิบัติจากงานจริงและโปรเจกต์จริง", en: "Apply and practice in real work" }, icon: "🧩" },
  { title: { th: "Self Learning", en: "Self Learning" }, description: { th: "เรียนรู้ด้วยตนเองจากแหล่งความรู้ที่แนะนำ", en: "Learn at your own pace" }, icon: "📗" },
];

export default async function Profile() {
  const user = await requireUser();
  const lang = await getLang();
  const t = tr(lang);
  const result = await latestResult(user.id);
  if (!result)
    return (
      <div className="nx">
        <Card>
          <Empty title={t("ยังไม่มีผลประเมินที่เสร็จสมบูรณ์", "No completed assessment yet")}>
            {t("ผลจะแสดงเมื่อหัวหน้าประเมินเสร็จ", "Results appear after your manager completes the evaluation.")}
          </Empty>
        </Card>
      </div>
    );

  const scores = result.scores
    .filter((s) => s.managerScore !== null)
    .sort((a, b) => a.competency.order - b.competency.order);
  const loc = (c: { nameTh: string; nameEn: string }) => ({ th: c.nameTh || c.nameEn, en: c.nameEn });
  const gapOf = (s: (typeof scores)[number]) => Math.max(0, s.expected - (s.managerScore ?? 0));
  const strengthsS = scores
    .filter((s) => (s.gap ?? 0) >= 0 && (s.managerScore ?? 0) >= 3)
    .sort((a, b) => (b.managerScore ?? 0) - (a.managerScore ?? 0));
  const devAreas = scores.filter((s) => (s.gap ?? 0) < 0).sort((a, b) => (a.gap ?? 0) - (b.gap ?? 0));
  const high = devAreas.filter((s) => (s.gap ?? 0) <= -2);

  const activeIdps = await db.query.idps.findMany({
    where: and(eq(schema.idps.userId, user.id), eq(schema.idps.status, "ACTIVE")),
    with: { goals: { with: { activities: true } } },
  });
  const acts = activeIdps.flatMap((i) => i.goals.flatMap((g) => g.activities));
  const activeActs = acts.filter((a) => a.status !== "COMPLETED");
  const idpProgress = acts.length ? Math.round(acts.reduce((s, a) => s + a.progress, 0) / acts.length) : 0;

  const competencyProfileKpis: CompetencyProfileKpi[] = [
    {
      label: { th: "คะแนนสมรรถนะ", en: "Competency Score" },
      value: (result.competencyScore ?? 0).toFixed(2),
      suffix: "/ 4.00",
      detail: { th: `คะแนนเฉลี่ยจาก ${result.cycle.name}`, en: `Average score from ${result.cycle.name}` },
      progress: Math.round(((result.competencyScore ?? 0) / 4) * 100),
      icon: "◎",
      tone: "blue",
    },
    {
      label: { th: "สมรรถนะทั้งหมด", en: "All Competencies" },
      value: String(scores.length),
      detail: { th: "Core, Managerial และ Functional", en: "Core, Managerial, and Functional" },
      progress: 100,
      icon: "👥",
      tone: "blue",
    },
    {
      label: { th: "Development Areas", en: "Development Areas" },
      value: String(devAreas.length),
      detail: { th: "รายการที่ควรพัฒนาต่อ", en: "Competencies to improve" },
      progress: scores.length ? Math.round((devAreas.length / scores.length) * 100) : 0,
      icon: "↗",
      tone: "orange",
    },
    {
      label: { th: "Active IDP", en: "Active IDP" },
      value: String(activeActs.length),
      suffix: "activities",
      detail: { th: "กิจกรรมพัฒนาที่กำลังดำเนินการ", en: "Development activities in progress" },
      progress: idpProgress,
      icon: "▯",
      tone: "green",
    },
  ];

  const priority = (s: (typeof scores)[number]): GapPriority => {
    const g = gapOf(s);
    return g >= 2 ? "High" : g >= 1 ? "Medium" : g > 0 ? "Low" : "No Gap";
  };
  const competencyGapRows: CompetencyGapRow[] = scores.map((s) => ({
    competency: loc(s.competency),
    type: { th: GROUP_LABEL[s.competency.group], en: GROUP_LABEL[s.competency.group] },
    expectedLevel: s.expected,
    actualScore: s.managerScore ?? 0,
    gapScore: gapOf(s),
    priority: priority(s),
    href: `/me/profile/${s.competencyId}`,
  }));

  const name = (s: (typeof scores)[number]) => (lang === "th" ? s.competency.nameTh || s.competency.nameEn : s.competency.nameEn);
  const radar = {
    labels: scores.map((s) => s.competency.nameEn),
    current: scores.map((s) => s.managerScore),
    expected: scores.map((s) => s.expected),
    strength: strengthsS[0] ? name(strengthsS[0]) : "-",
    mainGap: devAreas[0] ? name(devAreas[0]) : "-",
  };

  const recs = await recommendForUser(user.id);
  const recFocus: DevelopmentFocus[] = recs
    .flatMap((r) => r.courses.slice(0, 1).map((c) => ({
      title: { th: c.title, en: c.title },
      description: { th: `Online Course · แนะนำจาก Gap ด้าน ${r.competency}`, en: `Online Course · recommended for ${r.competency}` },
      icon: "🎓",
    })))
    .slice(0, 3);
  const recommendedDevelopmentFocus = [...recFocus, ...ACTIVITY_FOCUS.slice(recFocus.length ? 1 : 0)].slice(0, 5);

  return (
    <V1Data
      value={{
        competencyProfileKpis,
        competencyGapRows,
        strengths: strengthsS.slice(0, 5).map((s) => loc(s.competency)),
        developmentAreas: devAreas.slice(0, 5).map((s) => loc(s.competency)),
        gapSummary: {
          total: devAreas.length,
          high: high.length,
          focus: devAreas.slice(0, 2).map(name),
          next: devAreas.slice(2, 4).map(name),
        },
        recommendedDevelopmentFocus,
        radar,
      }}
    >
      <MyCompetencyProfilePage />
    </V1Data>
  );
}
