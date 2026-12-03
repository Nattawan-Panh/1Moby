import { and, desc, eq, sql } from "drizzle-orm";
import { CheckCircle2, Flame, Target, CalendarDays, Sparkles } from "lucide-react";
import { db, schema } from "@/db";
import { getLang, requireUser } from "@/lib/session";
import { tr } from "@/lib/i18n";
import { missionsFor } from "@/lib/queries";
import { Card, Kpi, Bar, Badge, fmtDate, Empty } from "@/components/ui";

const METRIC_LINK: Record<string, string> = { LESSON_COMPLETE: "/me/learning", QUIZ_PASS: "/me/learning", IDP_UPDATE: "/me/idp", COURSE_COMPLETE: "/me/learning", POSTTEST_PASS: "/me/learning", LOGIN: "/me/dashboard" };

export default async function Missions() {
  const user = await requireUser();
  const lang = await getLang();
  const t = tr(lang);
  const ms = await missionsFor(user.id);
  const history = await db.query.missionProgress.findMany({
    where: and(eq(schema.missionProgress.userId, user.id), sql`${schema.missionProgress.completedAt} is not null`),
    with: { mission: true }, orderBy: [desc(schema.missionProgress.completedAt)], limit: 15,
  });
  const days = await db.selectDistinct({ d: sql<string>`date(${schema.missionProgress.completedAt})` }).from(schema.missionProgress)
    .where(and(eq(schema.missionProgress.userId, user.id), sql`${schema.missionProgress.completedAt} is not null`)).orderBy(desc(sql`date(${schema.missionProgress.completedAt})`));
  let streak = 0;
  const cursor = new Date(); cursor.setHours(0, 0, 0, 0);
  for (const { d } of days) { if (String(d).slice(0, 10) === cursor.toISOString().slice(0, 10)) { streak++; cursor.setDate(cursor.getDate() - 1); } else break; }
  const earned = history.reduce((a, h) => a + h.mission.points, 0);
  const groups = [
    { key: "DAILY", icon: Target, title: t("ภารกิจรายวัน", "Daily Missions"), sub: t("รีเซ็ตทุกวัน", "Resets every day") },
    { key: "WEEKLY", icon: CalendarDays, title: t("ภารกิจรายสัปดาห์", "Weekly Missions"), sub: t("รีเซ็ตทุกวันจันทร์", "Resets every Monday") },
    { key: "SPECIAL", icon: Sparkles, title: t("ภารกิจพิเศษ / Training Journey", "Special Missions / Training Journey"), sub: t("ทำได้ครั้งเดียว", "One-time") },
  ];
  return (
    <>
      <div className="grid g4">
        <Kpi label={t("ภารกิจวันนี้", "Today")} value={`${ms.filter((m) => m.period === "DAILY" && m.completed).length}/${ms.filter((m) => m.period === "DAILY").length}`} hint={t("สำเร็จ", "completed")} icon={<Target />} />
        <Kpi label={t("สัปดาห์นี้", "This Week")} value={`${ms.filter((m) => m.period === "WEEKLY" && m.completed).length}/${ms.filter((m) => m.period === "WEEKLY").length}`} hint={t("สำเร็จ", "completed")} icon={<CalendarDays />} tone="purple" />
        <Kpi label="Streak" value={`${streak} ${t("วัน", "days")}`} hint={t("ทำภารกิจต่อเนื่อง", "consecutive mission days")} icon={<Flame />} tone="orange" />
        <Kpi label={t("แต้มจากภารกิจ", "Points from Missions")} value={earned} hint={t("ล่าสุด 15 ภารกิจ", "last 15 missions")} icon={<CheckCircle2 />} tone="green" />
      </div>
      <div className="grid g-main">
        <div className="stack">
          {groups.map((g) => { const list = ms.filter((m) => m.period === g.key); const I = g.icon; if (!list.length) return null; return (
            <Card key={g.key} title={<b className="row" style={{ gap: 6 }}><I size={16} color="var(--primary)" /> {g.title}</b>} action={<span className="muted small">{g.sub}</span>}>
              <div className="list">{list.map((m) => (
                <a key={m.id} href={METRIC_LINK[m.metric] ?? "#"} className="list-item" style={m.completed ? { background: "var(--green-50)", borderColor: "#c9ecd6" } : undefined}>
                  <span className={`icon-tile ${m.completed ? "tone-green" : "tone-blue"}`} style={{ width: 38, height: 38 }}>{m.completed ? <CheckCircle2 size={18} /> : <Target size={18} />}</span>
                  <div className="grow"><b>{lang === "th" ? m.titleTh ?? m.title : m.title}</b><div className="row mt8"><div className="grow" style={{ maxWidth: 260 }}><Bar value={(m.progress / m.target) * 100} tone={m.completed ? "green" : ""} /></div><span className="xs muted">{m.progress}/{m.target}</span></div></div>
                  <Badge tone={m.completed ? "green" : "orange"}>+{m.points} pts</Badge>
                </a>
              ))}</div>
            </Card>
          ); })}
        </div>
        <Card title={t("ประวัติภารกิจ", "Mission History")}>
          {history.length ? <div className="stack" style={{ gap: 10 }}>{history.map((h) => (
            <div key={h.id} className="row small"><CheckCircle2 size={16} color="var(--green)" /><span className="grow">{lang === "th" ? h.mission.titleTh ?? h.mission.title : h.mission.title}<div className="xs muted">{fmtDate(h.completedAt, lang)}</div></span><b>+{h.mission.points}</b></div>
          ))}</div> : <Empty title={t("ยังไม่มีภารกิจที่สำเร็จ", "No completed missions yet")} />}
        </Card>
      </div>
    </>
  );
}
