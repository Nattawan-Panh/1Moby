import type { JobLevel, CompetencyGroup } from "@/db/schema";

export const LEVELS: { code: JobLevel; en: string; th: string; track: "MANAGEMENT" | "SPECIALIST" | "STAFF" }[] = [
  { code: "EXECUTIVE", en: "Executive", th: "Executive (พนักงาน)", track: "STAFF" },
  { code: "SENIOR", en: "Senior", th: "Senior", track: "MANAGEMENT" },
  { code: "TEAM_LEAD", en: "Team Lead", th: "Team Lead", track: "MANAGEMENT" },
  { code: "MANAGER", en: "Manager", th: "Manager", track: "MANAGEMENT" },
  { code: "DIRECTOR", en: "Director", th: "Director", track: "MANAGEMENT" },
  { code: "SPECIALIST", en: "Specialist", th: "Specialist", track: "SPECIALIST" },
  { code: "SPECIALIST_LEAD", en: "Specialist Lead", th: "Specialist Lead", track: "SPECIALIST" },
  { code: "EXPERTISE", en: "Expertise", th: "Expertise", track: "SPECIALIST" },
];
export const levelLabel = (l: JobLevel | string) => LEVELS.find((x) => x.code === l)?.en ?? String(l);

/** Text from the Excel "Role" column → JobLevel */
export function parseLevel(raw: string): JobLevel {
  const s = raw.trim().toLowerCase().replace(/\s+/g, " ");
  if (s.startsWith("director")) return "DIRECTOR";
  if (s.startsWith("manager")) return "MANAGER";
  if (s.replace(" ", "") === "teamlead") return "TEAM_LEAD";
  if (s.startsWith("specialist lead")) return "SPECIALIST_LEAD";
  if (s.startsWith("specialist")) return "SPECIALIST";
  if (s.startsWith("expert")) return "EXPERTISE";
  if (s.startsWith("senior")) return "SENIOR";
  return "EXECUTIVE";
}

export const GROUPS: { code: CompetencyGroup; en: string; th: string; color: string; short: string }[] = [
  { code: "CORE", en: "Core", th: "Core (สมรรถนะหลัก)", color: "#006BFF", short: "Core" },
  { code: "MANAGERIAL", en: "Managerial", th: "Managerial (การบริหาร)", color: "#0E9F9A", short: "Mgr" },
  { code: "FUNCTIONAL", en: "Functional", th: "Functional (ตามสายงาน)", color: "#7C3AED", short: "Func" },
];

export const RATING_SCALE = [
  { score: 4, en: "Exceeds Expectations", th: "ทำได้สม่ำเสมอ เป็นแบบอย่างให้ผู้อื่น" },
  { score: 3, en: "Meets Expectations", th: "ทำได้ดีสม่ำเสมอ ตามบทบาทหน้าที่" },
  { score: 2, en: "Needs Improvement", th: "ทำได้บ้าง ยังต้องพัฒนา" },
  { score: 1, en: "Unacceptable", th: "ยังไม่ทำ หรือทำตรงข้าม" },
];

/** Gap = Manager score − Expected (from the "ความหมายและคำนิยาม" sheet) */
export type GapLabel = "CRITICAL" | "DEVELOPMENT" | "FIT" | "STRENGTH";
export function gapLabel(gap: number | null | undefined): GapLabel | null {
  if (gap === null || gap === undefined || Number.isNaN(gap)) return null;
  if (gap <= -1) return "CRITICAL";
  if (gap < 0) return "DEVELOPMENT";
  if (gap === 0) return "FIT";
  return "STRENGTH";
}
export const GAP_META: Record<GapLabel, { en: string; th: string; tone: string }> = {
  CRITICAL: { en: "Critical", th: "ต้องพัฒนาเร่งด่วน", tone: "danger" },
  DEVELOPMENT: { en: "Development", th: "ควรพัฒนา", tone: "warning" },
  FIT: { en: "Competency Fit", th: "ตรงตามมาตรฐาน", tone: "success" },
  STRENGTH: { en: "Strength", th: "จุดแข็ง", tone: "info" },
};

export const ACTIVITY_TYPES = [
  { code: "ONLINE_COURSE", en: "Online Course", th: "คอร์สออนไลน์" },
  { code: "COACHING", en: "Coaching", th: "Coaching" },
  { code: "OJT", en: "On-the-job Training", th: "On-the-job Training" },
  { code: "SELF_LEARNING", en: "Self Learning", th: "เรียนรู้ด้วยตนเอง" },
  { code: "OTHER", en: "Other", th: "อื่น ๆ" },
] as const;

export const REWARD_TIERS = [
  { code: "BRONZE", en: "Bronze", min: 300, color: "#B87333" },
  { code: "SILVER", en: "Silver", min: 1000, color: "#8A94A6" },
  { code: "GOLD", en: "Gold", min: 2500, color: "#FFA400" },
  { code: "PLATINUM", en: "Platinum", min: 5000, color: "#5B6CFF" },
];

export const GAMIFICATION = {
  quizQuestionsPerLesson: 5,
  quizReadSeconds: 15,
  quizAnswerSeconds: 20,
  quizSpeedPoints: [8, 6, 5, 4], // by answer speed quartile
  quizPerfectBonus: 10,
  quizLessonCap: 50,
  postTestQuestions: 10,
  postTestMaxAttempts: 3,
  postTestPoints: [30, 20, 10],
  courseCompletePoints: 100,
  idpGoalPoints: 25,
  dailyCap: 500,
  expiryMonths: 12,
};

export const ALLOWED_DOMAIN = process.env.ALLOWED_EMAIL_DOMAIN || "1moby.co.th";
