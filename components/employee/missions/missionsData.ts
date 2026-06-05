import type { LocalizedText, Mission, MissionHistory, MissionStatus } from "./missionsTypes";

export const missionKpis = [
  {
    title: { th: "ภารกิจที่ใช้งานอยู่", en: "Active Missions" },
    value: "5",
    detail: { th: "วันนี้และสัปดาห์นี้", en: "Today & This Week" },
    icon: "📋",
    progress: 100,
    tone: "blue",
  },
  {
    title: { th: "คะแนนสัปดาห์นี้", en: "Total Points This Week" },
    value: "450",
    detail: { th: "คะแนนที่ได้รับ", en: "Points Earned" },
    icon: "⭐",
    progress: 80,
    tone: "orange",
  },
  {
    title: { th: "ความคืบหน้ารายวัน", en: "Daily Progress" },
    value: "2 / 3",
    detail: { th: "สำเร็จแล้ว 67%", en: "67% completed" },
    icon: "📅",
    progress: 67,
    tone: "green",
  },
  {
    title: { th: "ความคืบหน้ารายสัปดาห์", en: "Weekly Progress" },
    value: "1 / 2",
    detail: { th: "สำเร็จแล้ว 50%", en: "50% completed" },
    icon: "🗓️",
    progress: 50,
    tone: "purple",
  },
  {
    title: { th: "Mission Streak", en: "Mission Streak" },
    value: "7",
    detail: { th: "ทำต่อเนื่อง 7 วัน", en: "Days in a Row" },
    icon: "🔥",
    progress: 100,
    tone: "orange",
  },
] as const;

export const dailyMissions: Mission[] = [
  {
    id: "daily-lesson",
    scope: "daily",
    category: "Learning",
    title: { th: "เรียนให้ครบ 1 บทเรียน", en: "Complete 1 lesson" },
    description: {
      th: "เรียนบทเรียนใดก็ได้ในระบบ Learning ให้ครบ 1 บท",
      en: "Complete any lesson in the learning platform.",
    },
    icon: "📘",
    points: 50,
    current: 1,
    target: 1,
    progress: 100,
    status: "ready-to-claim",
    actionHref: "/employee/learning",
  },
  {
    id: "daily-quiz",
    scope: "daily",
    category: "Learning",
    title: { th: "ผ่าน Quiz 1 ครั้ง", en: "Pass 1 quiz" },
    description: {
      th: "ทำ Quiz จากบทเรียนและได้คะแนนอย่างน้อย 70%",
      en: "Pass any learning quiz with score 70% or higher.",
    },
    icon: "❔",
    points: 50,
    current: 0,
    target: 1,
    progress: 0,
    status: "in-progress",
    actionHref: "/employee/learning",
  },
  {
    id: "daily-course",
    scope: "daily",
    category: "Learning",
    title: { th: "เรียนคอร์สที่ได้รับมอบหมาย", en: "Continue assigned course" },
    description: {
      th: "เข้าเรียนคอร์ส Learning ที่ได้รับมอบหมายอย่างน้อย 1 ครั้ง",
      en: "Continue at least one assigned learning course.",
    },
    icon: "▶️",
    points: 25,
    current: 1,
    target: 1,
    progress: 100,
    status: "ready-to-claim",
    actionHref: "/employee/learning",
  },
];

export const weeklyMissions: Mission[] = [
  {
    id: "weekly-lessons",
    scope: "weekly",
    category: "Learning",
    title: { th: "เรียนให้ครบ 3 บทเรียนในสัปดาห์นี้", en: "Complete 3 lessons this week" },
    description: {
      th: "เรียนบทเรียนในระบบ Learning ให้ครบ 3 บทภายในสัปดาห์นี้",
      en: "Complete any 3 learning lessons this week.",
    },
    icon: "📚",
    points: 150,
    current: 1,
    target: 3,
    progress: 33,
    status: "in-progress",
    actionHref: "/employee/learning",
  },
  {
    id: "weekly-post-test",
    scope: "weekly",
    category: "Learning",
    title: { th: "ผ่าน Post-test 1 ครั้ง", en: "Finish 1 post-test" },
    description: {
      th: "ทำ Post-test ของคอร์ส Learning และผ่านเกณฑ์ 70%",
      en: "Complete any learning post-test with score 70% or higher.",
    },
    icon: "🧾",
    points: 100,
    current: 0,
    target: 1,
    progress: 0,
    status: "not-started",
    actionHref: "/employee/learning",
  },
];

export const missionSummary = {
  dailyCompleted: 2,
  dailyTotal: 3,
  weeklyCompleted: 1,
  weeklyTotal: 2,
  nextDailyReset: "05:00",
  nextWeeklyReset: { th: "วันอาทิตย์ 05:00", en: "Sunday 05:00" },
};

export const missionRewards = {
  pointsAvailableToday: 75,
  pointsAvailableThisWeek: 200,
  totalPointsBalance: 1250,
  nextMilestone: 500,
  milestoneProgress: 450,
};

export const upcomingRewards = [
  {
    id: "reward-500",
    title: { th: "500 pts Milestone", en: "500 pts Milestone" },
    description: { th: "สะสมคะแนนภารกิจให้ครบ 500 คะแนน", en: "Points Milestone" },
    progress: 90,
    value: "450 / 500",
    icon: "⭐",
  },
  {
    id: "reward-streak",
    title: { th: "3-Day Streak", en: "3-Day Streak" },
    description: { th: "ทำภารกิจต่อเนื่อง 3 วัน", en: "Badge" },
    progress: 100,
    value: "7 / 3",
    icon: "🛡️",
  },
  {
    id: "reward-weekly",
    title: { th: "Weekly Achiever", en: "Weekly Achiever" },
    description: { th: "ทำภารกิจรายสัปดาห์ให้ครบ", en: "Badge" },
    progress: 50,
    value: "1 / 2",
    icon: "🏆",
  },
];

export const missionHistory: MissionHistory[] = [
  {
    id: "history-lesson",
    mission: { th: "เรียนให้ครบ 1 บทเรียน", en: "Complete 1 lesson" },
    category: "Learning",
    completedOn: { th: "วันนี้ 08:15", en: "Today 08:15" },
    points: 50,
    status: "claimed",
  },
  {
    id: "history-quiz",
    mission: { th: "ผ่าน Quiz 1 ครั้ง", en: "Pass 1 quiz" },
    category: "Learning",
    completedOn: { th: "เมื่อวาน 17:42", en: "Yesterday 17:42" },
    points: 50,
    status: "claimed",
  },
  {
    id: "history-course",
    mission: { th: "เรียนคอร์สที่ได้รับมอบหมาย", en: "Continue assigned course" },
    category: "Learning",
    completedOn: { th: "7 พ.ค. 2025 14:10", en: "May 7, 2025 14:10" },
    points: 25,
    status: "claimed",
  },
];

export const statusLabel: Record<MissionStatus, LocalizedText> = {
  "not-started": { th: "ยังไม่เริ่ม", en: "Not Started" },
  "in-progress": { th: "กำลังทำ", en: "In Progress" },
  "ready-to-claim": { th: "พร้อมรับคะแนน", en: "Ready to Claim" },
  claimed: { th: "รับคะแนนแล้ว", en: "Claimed" },
  expired: { th: "หมดเวลา", en: "Expired" },
};

export const statusAction: Record<MissionStatus, LocalizedText> = {
  "not-started": { th: "เริ่ม", en: "Start" },
  "in-progress": { th: "ไปทำต่อ", en: "Go Now" },
  "ready-to-claim": { th: "รับคะแนน", en: "Claim Point" },
  claimed: { th: "ดูคะแนน", en: "View Points" },
  expired: { th: "ดูความคืบหน้า", en: "View Progress" },
};
