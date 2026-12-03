import { and, eq, inArray, isNull, lt, sql } from "drizzle-orm";
import { db, schema } from "@/db";
import { notify } from "./notify";

async function setting(key: string, fallback: number) {
  const r = await db.query.systemSettings.findFirst({ where: eq(schema.systemSettings.key, key) });
  return typeof r?.value === "number" ? r.value : fallback;
}

/**
 * Daily job (Vercel Cron → /api/cron/reminders): assessment reminders for employees & managers,
 * learning deadline reminders. Each reminder type is sent at most once per user per day.
 */
export async function runScheduledReminders() {
  let sent = 0;
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const alreadyToday = async (userId: string, type: string) =>
    Boolean(await db.query.notifications.findFirst({ where: and(eq(schema.notifications.userId, userId), eq(schema.notifications.type, type), sql`${schema.notifications.createdAt} >= ${today}`) }));
  const days = (d: Date) => Math.ceil((d.getTime() - Date.now()) / 86400000);

  const cycle = await db.query.cycles.findFirst({ where: eq(schema.cycles.status, "ACTIVE") });
  if (cycle) {
    const selfBefore = await setting("reminder.selfDaysBefore", 7);
    const mgrBefore = await setting("reminder.managerDaysBefore", 5);
    const list = await db.query.assessments.findMany({ where: eq(schema.assessments.cycleId, cycle.id) });
    if (days(cycle.selfDueDate) <= selfBefore && days(cycle.selfDueDate) >= 0) {
      for (const a of list.filter((x) => ["NOT_STARTED", "SELF_IN_PROGRESS"].includes(x.status))) {
        if (await alreadyToday(a.employeeId, "ASSESSMENT_REMINDER")) continue;
        await notify(a.employeeId, "ASSESSMENT_REMINDER", { cycle: cycle.name, days: days(cycle.selfDueDate), due: cycle.selfDueDate.toLocaleDateString("th-TH") }, "/me/assessment");
        sent++;
      }
    }
    if (days(cycle.managerDueDate) <= mgrBefore && days(cycle.managerDueDate) >= 0) {
      const byMgr = new Map<string, number>();
      for (const a of list.filter((x) => ["SELF_SUBMITTED", "MANAGER_IN_PROGRESS"].includes(x.status) && x.managerId)) byMgr.set(a.managerId!, (byMgr.get(a.managerId!) ?? 0) + 1);
      for (const [mid, count] of byMgr) {
        if (await alreadyToday(mid, "MANAGER_REMINDER")) continue;
        await notify(mid, "MANAGER_REMINDER", { count, due: cycle.managerDueDate.toLocaleDateString("th-TH") }, "/team/assessment");
        sent++;
      }
    }
  }
  const learnBefore = await setting("reminder.learningDaysBefore", 3);
  const soon = new Date(Date.now() + learnBefore * 86400000);
  const due = await db.query.enrollments.findMany({
    where: and(inArray(schema.enrollments.status, ["ENROLLED", "IN_PROGRESS"]), lt(schema.enrollments.dueDate, soon), isNull(schema.enrollments.completedAt)),
    with: { course: true },
  });
  for (const e of due.filter((x) => x.dueDate && x.dueDate >= today)) {
    if (await alreadyToday(e.userId, "LEARNING_DEADLINE")) continue;
    await notify(e.userId, "LEARNING_DEADLINE", { course: e.course.title, due: e.dueDate!.toLocaleDateString("th-TH") }, `/me/learning/course/${e.courseId}`);
    sent++;
  }
  return { sent };
}
