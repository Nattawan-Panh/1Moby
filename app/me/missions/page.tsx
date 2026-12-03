import { and, desc, eq, gte, sql } from "drizzle-orm";
import { db, schema } from "@/db";
import { getLang, requireUser } from "@/lib/session";
import { missionsFor } from "@/lib/queries";
import { pointBalance } from "@/lib/services/gamification";
import { fmtDate } from "@/components/ui";
import { V1Data } from "@/components/v1/data";
import MissionsPage from "@/components/v1/employee/missions/MissionsPage";
import type { MissionItemData } from "@/components/v1/employee/missions/MissionItem";

const L = (th: string, en: string = th) => ({ th, en });
const METRIC: Record<string, { link: string; icon: string; type: string; th: string; en: string }> = {
  LESSON_COMPLETE: { link: "/me/learning", icon: "📘", type: "Learning", th: "เรียนบทเรียนใดก็ได้ในระบบ Learning", en: "Complete any lesson in the learning platform." },
  QUIZ_PASS: { link: "/me/learning", icon: "📝", type: "Learning", th: "ทำ Quiz ท้ายบทเรียนให้ผ่าน", en: "Pass an in-lesson quiz." },
  IDP_UPDATE: { link: "/me/idp", icon: "🎯", type: "IDP", th: "อัปเดตความคืบหน้ากิจกรรมใน IDP", en: "Update progress on an IDP activity." },
  COURSE_COMPLETE: { link: "/me/learning", icon: "🎓", type: "Learning", th: "เรียนจบและสอบผ่าน 1 คอร์ส", en: "Finish and pass a course." },
  POSTTEST_PASS: { link: "/me/learning", icon: "🏆", type: "Learning", th: "สอบผ่าน Post-test", en: "Pass post-tests." },
  LOGIN: { link: "/me/dashboard", icon: "🔑", type: "Login", th: "เข้าสู่ระบบเพื่อเรียนรู้อย่างต่อเนื่อง", en: "Sign in to keep your learning streak." },
};

export default async function Missions() {
  const user = await requireUser();
  const lang = await getLang();
  const ms = await missionsFor(user.id);
  const history = await db.query.missionProgress.findMany({
    where: and(eq(schema.missionProgress.userId, user.id), sql`${schema.missionProgress.completedAt} is not null`),
    with: { mission: true },
    orderBy: [desc(schema.missionProgress.completedAt)],
    limit: 15,
  });
  const days = await db
    .selectDistinct({ d: sql<string>`date(${schema.missionProgress.completedAt})` })
    .from(schema.missionProgress)
    .where(and(eq(schema.missionProgress.userId, user.id), sql`${schema.missionProgress.completedAt} is not null`))
    .orderBy(desc(sql`date(${schema.missionProgress.completedAt})`));
  const doneDays = new Set(days.map(({ d }) => String(d).slice(0, 10)));
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  let streak = 0;
  const cursor = new Date(today);
  if (!doneDays.has(cursor.toISOString().slice(0, 10))) cursor.setDate(cursor.getDate() - 1); // today not done yet keeps yesterday's streak
  while (doneDays.has(cursor.toISOString().slice(0, 10))) {
    streak++;
    cursor.setDate(cursor.getDate() - 1);
  }
  const streakDays = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(today);
    d.setDate(d.getDate() - 6 + i);
    return doneDays.has(d.toISOString().slice(0, 10)) ? "✓" : String(d.getDate());
  });

  const weekStart = new Date(today);
  weekStart.setDate(weekStart.getDate() - ((weekStart.getDay() + 6) % 7));
  const [wk] = await db
    .select({ s: sql<number>`coalesce(sum(${schema.pointTransactions.amount}),0)` })
    .from(schema.pointTransactions)
    .where(and(eq(schema.pointTransactions.userId, user.id), gte(schema.pointTransactions.createdAt, weekStart), sql`${schema.pointTransactions.amount} > 0`));
  const weekPoints = Number(wk?.s ?? 0);
  const balance = await pointBalance(user.id);

  const daily = ms.filter((m) => m.period === "DAILY");
  const weekly = ms.filter((m) => m.period !== "DAILY");
  const dDone = daily.filter((m) => m.completed).length;
  const wDone = weekly.filter((m) => m.completed).length;
  const pct = (a: number, b: number) => (b ? Math.round((a / b) * 100) : 0);

  const toItem = (m: (typeof ms)[number]): MissionItemData => {
    const meta = METRIC[m.metric] ?? { link: "/me/dashboard", icon: "⭐", type: "Mission", th: m.description ?? "", en: m.description ?? "" };
    const progress = Math.min(100, Math.round((m.progress / m.target) * 100));
    return {
      id: m.id,
      icon: meta.icon,
      title: L(m.titleTh ?? m.title, m.title),
      description: m.description ? L(m.description) : L(meta.th, meta.en),
      type: m.period === "SPECIAL" ? `${meta.type} · Special` : meta.type,
      points: m.points,
      current: Math.min(m.progress, m.target),
      target: m.target,
      progress,
      status: m.completed ? "claimed" : m.progress > 0 ? "in-progress" : "not-started",
      actionLabel: m.completed ? L("ได้รับคะแนนแล้ว", "Points Earned") : L("ไปทำภารกิจ", "Go to Mission"),
      href: meta.link,
    };
  };

  const missionKpis = [
    { title: L("ภารกิจที่ใช้งานอยู่", "Active Missions"), value: String(ms.length), detail: L("วันนี้ สัปดาห์นี้ และภารกิจพิเศษ", "Today, this week & special"), icon: "📋", progress: 100, tone: "blue" },
    { title: L("คะแนนสัปดาห์นี้", "Total Points This Week"), value: weekPoints.toLocaleString(), detail: L("คะแนนที่ได้รับ", "Points Earned"), icon: "⭐", progress: Math.min(100, pct(weekPoints, 500)), tone: "orange" },
    { title: L("ความคืบหน้ารายวัน", "Daily Progress"), value: `${dDone} / ${daily.length}`, detail: L(`สำเร็จแล้ว ${pct(dDone, daily.length)}%`, `${pct(dDone, daily.length)}% completed`), icon: "📅", progress: pct(dDone, daily.length), tone: "green" },
    { title: L("ความคืบหน้ารายสัปดาห์", "Weekly Progress"), value: `${wDone} / ${weekly.length}`, detail: L(`สำเร็จแล้ว ${pct(wDone, weekly.length)}%`, `${pct(wDone, weekly.length)}% completed`), icon: "🗓️", progress: pct(wDone, weekly.length), tone: "purple" },
    { title: L("Mission Streak"), value: String(streak), detail: L(`ทำต่อเนื่อง ${streak} วัน`, "Days in a Row"), icon: "🔥", progress: Math.min(100, pct(streak, 7)), tone: "orange" },
  ];

  const progressOverview = [
    { id: "daily-progress", title: L("ภารกิจประจำวัน", "Daily Missions"), detail: L(`สำเร็จแล้ว ${dDone} จาก ${daily.length} ภารกิจ`, `${dDone} of ${daily.length} completed`), value: `${pct(dDone, daily.length)}%`, progress: pct(dDone, daily.length), tone: "blue" },
    { id: "weekly-progress", title: L("ภารกิจประจำสัปดาห์ / พิเศษ", "Weekly & Special Missions"), detail: L(`สำเร็จแล้ว ${wDone} จาก ${weekly.length} ภารกิจ`, `${wDone} of ${weekly.length} completed`), value: `${pct(wDone, weekly.length)}%`, progress: pct(wDone, weekly.length), tone: "purple" },
  ];

  const rewardList = await db.query.rewards.findMany({ where: eq(schema.rewards.active, true), orderBy: (r, { asc }) => [asc(r.pointsCost)] });
  const upcoming = [...rewardList.filter((r) => r.pointsCost > balance), ...rewardList.filter((r) => r.pointsCost <= balance).reverse()].slice(0, 3);
  const upcomingRewards = upcoming.map((r) => ({
    id: r.id,
    icon: "🎁",
    title: L(r.nameTh ?? r.name, r.name),
    detail: L(`${r.tier} · ${r.pointsCost.toLocaleString()} pts`),
    progressText: `${Math.min(balance, r.pointsCost).toLocaleString()} / ${r.pointsCost.toLocaleString()} pts`,
    progress: Math.min(100, pct(balance, r.pointsCost)),
  }));
  const next = upcoming[0];
  const nextReward = next
    ? { title: L(next.nameTh ?? next.name, next.name), progress: Math.min(100, pct(balance, next.pointsCost)), progressText: `${Math.min(balance, next.pointsCost).toLocaleString()} / ${next.pointsCost.toLocaleString()} pts` }
    : { title: L("ยังไม่มีของรางวัล", "No rewards yet"), progress: 0, progressText: "-" };

  const summaryItems = [
    { id: "daily", label: L("ภารกิจวันนี้", "Today's Missions"), value: `${dDone} / ${daily.length}` },
    { id: "weekly", label: L("ภารกิจสัปดาห์นี้", "This Week's Missions"), value: `${wDone} / ${weekly.length}` },
    { id: "streak", label: L("Streak ปัจจุบัน", "Current Streak"), value: L(`${streak} วัน`, `${streak} days`) },
    { id: "earned", label: L("คะแนนจากภารกิจ (15 รายการล่าสุด)", "Mission points (last 15)"), value: `${history.reduce((a, h) => a + h.mission.points, 0).toLocaleString()} pts` },
  ];
  const rewardItems = [
    { id: "available-today", label: L("คะแนนที่รับได้วันนี้", "Points available today"), value: daily.filter((m) => !m.completed).reduce((a, m) => a + m.points, 0) },
    { id: "available-week", label: L("คะแนนที่รับได้สัปดาห์นี้", "Points available this week"), value: weekly.filter((m) => !m.completed).reduce((a, m) => a + m.points, 0) },
    { id: "total-balance", label: L("คะแนนสะสมทั้งหมด", "Total Points Balance"), value: balance },
  ];

  const historyItems = history.map((h) => ({
    id: h.id,
    mission: L(h.mission.titleTh ?? h.mission.title, h.mission.title),
    type: METRIC[h.mission.metric]?.type ?? "Mission",
    completedOn: L(fmtDate(h.completedAt, "th", true), fmtDate(h.completedAt, "en", true)),
    points: h.mission.points,
    status: L("ได้รับแล้ว", "Earned"),
  }));

  return (
    <V1Data
      value={{
        missionKpis, progressOverview, upcomingRewards, summaryItems, rewardItems, nextReward, historyItems,
        dailyMissions: daily.map(toItem),
        weeklyMissions: weekly.map(toItem),
        streak, streakDays,
        missionTabCounts: { daily: daily.length, weekly: weekly.length, history: history.length },
      }}
    >
      <MissionsPage />
    </V1Data>
  );
}
