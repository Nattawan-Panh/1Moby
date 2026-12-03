import Link from "next/link";
import { and, desc, eq, inArray } from "drizzle-orm";
import { ClipboardList, TrendingUp, Map as MapIcon, BookOpen, Star, Target, Gift, ArrowRight, CheckCircle2, Circle } from "lucide-react";
import { db, schema } from "@/db";
import { getLang, requireUser } from "@/lib/session";
import { tr, relTime } from "@/lib/i18n";
import { activeCycle, latestResult } from "@/lib/services/assessment";
import { pointBalance, expiringSoon } from "@/lib/services/gamification";
import { idpOverview, missionsFor, myEnrollments } from "@/lib/queries";
import { Card, Kpi, Badge, Bar, Ring, Empty, daysUntil, num, Tone } from "@/components/ui";
import { Radar } from "@/components/charts";
import { ACTIVITY_TYPES } from "@/lib/constants";

export default async function Dashboard({ searchParams }: { searchParams: Promise<{ denied?: string }> }) {
  const user = await requireUser();
  const lang = await getLang();
  const t = tr(lang);
  const { denied } = await searchParams;

  const cycle = await activeCycle();
  const current = cycle
    ? await db.query.assessments.findFirst({ where: and(eq(schema.assessments.cycleId, cycle.id), eq(schema.assessments.employeeId, user.id)), with: { scores: true, kpis: true } })
    : null;
  const result = await latestResult(user.id);
  const idp = await idpOverview(user.id);
  const enrollments = await myEnrollments(user.id);
  const active = enrollments.filter((e) => e.status === "IN_PROGRESS" || e.status === "ENROLLED");
  const learningPct = active.length ? Math.round(active.reduce((a, e) => a + e.progress, 0) / active.length) : enrollments.length ? 100 : 0;
  const balance = await pointBalance(user.id);
  const expiring = await expiringSoon(user.id, 60);
  const missions = (await missionsFor(user.id)).filter((m) => m.period === "DAILY");
  const pendingRedeem = await db.query.redemptions.findMany({ where: and(eq(schema.redemptions.userId, user.id), inArray(schema.redemptions.status, ["PENDING", "APPROVED", "READY"])), with: { reward: true } });
  const recent = await db.query.activityLogs.findMany({ where: eq(schema.activityLogs.userId, user.id), orderBy: [desc(schema.activityLogs.createdAt)], limit: 5 });

  const total = current ? current.scores.length + current.kpis.length : 0;
  const filled = current ? current.scores.filter((s) => s.selfScore !== null).length + current.kpis.filter((k) => k.selfScore !== null).length : 0;
  const assessPct = current?.status && !["NOT_STARTED", "SELF_IN_PROGRESS"].includes(current.status) ? 100 : total ? Math.round((filled / total) * 100) : 0;
  const statusText: Record<string, string> = {
    NOT_STARTED: t("ยังไม่เริ่ม", "Not Started"), SELF_IN_PROGRESS: t("กำลังทำ", "In Progress"), SELF_SUBMITTED: t("รอหัวหน้า", "Submitted"),
    MANAGER_IN_PROGRESS: t("หัวหน้ากำลังประเมิน", "In Review"), COMPLETED: t("เสร็จสิ้น", "Completed"),
  };
  const dueIn = daysUntil(cycle?.selfDueDate);

  const scores = result?.scores.filter((s) => s.managerScore !== null).sort((a, b) => a.competency.order - b.competency.order) ?? [];

  type Task = { label: string; tag: string; tone: Tone; href: string };
  const tasks: Task[] = [];
  if (current && ["NOT_STARTED", "SELF_IN_PROGRESS"].includes(current.status))
    tasks.push({ label: t("ทำแบบประเมินตนเอง", "Complete Self Assessment"), tag: dueIn !== null && dueIn <= 7 ? t("ใกล้ครบกำหนด", "Due soon") : t(`อีก ${dueIn} วัน`, `${dueIn} days left`), tone: dueIn !== null && dueIn <= 7 ? "orange" : "blue", href: `/me/assessment/${current.id}` });
  for (const e of active.slice(0, 2)) tasks.push({ label: `${t("เรียนต่อ", "Continue Course")}: ${e.course.title}`, tag: t("กำลังเรียน", "In progress"), tone: "blue", href: `/me/learning/course/${e.courseId}` });
  const needEvidence = idp.acts.find((a) => !a.courseId && a.status !== "COMPLETED" && a.evidence.length === 0);
  if (needEvidence) tasks.push({ label: `${t("อัปเดตหลักฐาน IDP", "Update IDP Evidence")}: ${needEvidence.title}`, tag: t("รอดำเนินการ", "Pending"), tone: "gray", href: `/me/idp/${needEvidence.goalId}` });
  const openMission = missions.find((m) => !m.completed);
  if (openMission) tasks.push({ label: `${t("ภารกิจวันนี้", "Daily Mission")}: ${lang === "th" ? openMission.titleTh ?? openMission.title : openMission.title}`, tag: t("วันนี้", "Today"), tone: "green", href: "/me/missions" });
  for (const r of pendingRedeem.slice(0, 1)) tasks.push({ label: `${t("คำขอแลกรางวัล", "Redeem request")}: ${r.reward.name}`, tag: r.status === "READY" ? t("พร้อมรับ", "Ready") : t("รออนุมัติ", "Pending"), tone: r.status === "READY" ? "purple" : "gray", href: "/me/rewards/history" });

  const typeStats = ACTIVITY_TYPES.slice(0, 4).map((ty) => {
    const list = idp.acts.filter((a) => a.type === ty.code);
    return { ...ty, pct: list.length ? Math.round(list.reduce((a, x) => a + x.progress, 0) / list.length) : 0, n: list.length };
  });
  const ringColors = ["#006BFF", "#0A3FC4", "#FC4C02", "#FFA400"];
  const moduleTone: Record<string, Tone> = { LMS: "blue", IDP: "purple", ASSESSMENT: "teal", REWARD: "orange", AUTH: "gray" };

  return (
    <>
      {denied && <div className="alert alert-warn">{t("คุณไม่มีสิทธิ์เข้าถึงหน้านั้น", "You don't have access to that page.")}</div>}
      <div className="grid g-main">
        <div className="stack">
          <div className="grid g4">
            <Kpi label={t("สถานะการประเมิน", "Assessment Status")} value={current ? statusText[current.status] : t("ไม่มีรอบ", "No cycle")}
              hint={cycle ? t(`ครบกำหนดใน ${dueIn} วัน`, `Self-assessment due in ${dueIn} days`) : "—"} icon={<ClipboardList />} tone="orange" bar={assessPct} barTone="orange" />
            <Kpi label={t("คะแนนสมรรถนะ", "Competency Score")} value={result?.competencyScore != null ? `${num(result.competencyScore)} / 4` : "–"}
              hint={result ? `${t("จากรอบ", "From")} ${result.cycle.name}` : t("ยังไม่มีผลประเมิน", "No result yet")} icon={<TrendingUp />} tone="blue" />
            <Kpi label={t("ความคืบหน้า IDP", "IDP Progress")} value={`${idp.progress}%`} hint={t(`${idp.done} จาก ${idp.acts.length} กิจกรรม`, `${idp.done} of ${idp.acts.length} activities completed`)} icon={<MapIcon />} tone="blue" bar={idp.progress} />
            <Kpi label={t("ความคืบหน้าการเรียน", "Learning Progress")} value={`${learningPct}%`} hint={t(`${active.length} คอร์สที่กำลังเรียน`, `${active.length} active courses`)} icon={<BookOpen />} tone="yellow" bar={learningPct} barTone="yellow" />
          </div>

          <div className="grid g-40">
            <Card title={t("ภาพรวมสมรรถนะ", "My Competency Overview")}>
              {scores.length ? (
                <>
                  <Radar labels={scores.map((s) => s.competency.nameEn)} values={scores.map((s) => s.managerScore)} expected={scores.map((s) => s.expected)} size={280} />
                  <div className="chart-legend"><span><i style={{ background: "var(--primary)" }} />{t("ระดับปัจจุบัน", "Current Level")}</span><span><i style={{ background: "var(--yellow)" }} />{t("ระดับคาดหวัง", "Expected Level")}</span></div>
                  <Link href="/me/profile" className="btn btn-soft btn-block mt12">{t("ดูโปรไฟล์และ Gap", "View My Profile & Gap")} <ArrowRight /></Link>
                </>
              ) : <Empty title={t("ยังไม่มีผลประเมิน", "No assessment result yet")} />}
            </Card>
            <Card title={t("งานของฉัน", "My Tasks")}>
              {tasks.length ? (
                <div className="list">
                  {tasks.map((tk, i) => (
                    <Link key={i} href={tk.href} className="list-item"><span className="dotb" /><b className="grow">{tk.label}</b><Badge tone={tk.tone}>{tk.tag}</Badge></Link>
                  ))}
                </div>
              ) : <Empty title={t("ไม่มีงานค้าง", "You're all caught up")} />}
            </Card>
          </div>

          <Card title={t("ความคืบหน้าการเรียนและ IDP", "Learning & IDP Progress")} action={<Link href="/me/learning" className="btn btn-primary btn-sm">{t("ไปที่การเรียน", "Go to Learning")} <ArrowRight /></Link>}>
            <div className="grid g2">
              <div>
                <div className="kpi"><div className="label">{t("คอร์สที่กำลังเรียน", "Active Courses")}</div></div>
                <div className="stack mt12" style={{ gap: 14 }}>
                  {active.length ? active.slice(0, 3).map((e) => (
                    <Link key={e.id} href={`/me/learning/course/${e.courseId}`}>
                      <div className="row between small"><b>{e.course.title}</b><b style={{ color: "var(--primary)" }}>{e.progress}%</b></div>
                      <div className="mt8"><Bar value={e.progress} thick /></div>
                    </Link>
                  )) : <p className="muted small">{t("ยังไม่มีคอร์ส — ดูคอร์สที่แนะนำ", "No active course — check recommended courses")}</p>}
                </div>
              </div>
              <div style={{ borderLeft: "1px solid var(--line)", paddingLeft: 20 }}>
                <div className="kpi"><div className="label">{t("กิจกรรม IDP", "IDP Activities")}</div></div>
                <div className="row between mt12">
                  {typeStats.map((s, i) => (
                    <div key={s.code} className="center" style={{ flex: 1 }}>
                      <Ring value={s.pct} size={58} color={ringColors[i]} />
                      <div className="small bold mt8">{lang === "th" ? s.th : s.en}</div>
                      <div className="xs muted">{s.n} {t("กิจกรรม", "items")}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Card>

          <Card title={t("กิจกรรมล่าสุด", "Recent Activity")}>
            <div>
              {recent.length ? (
                <table className="t">
                  <thead><tr><th>{t("กิจกรรม", "Activity")}</th><th>{t("โมดูล", "Module")}</th><th>{t("วันที่", "Date")}</th></tr></thead>
                  <tbody>
                    {recent.map((r) => (
                      <tr key={r.id}><td><b>{r.action.replaceAll("_", " ").toLowerCase().replace(/^\w/, (c) => c.toUpperCase())}</b>{r.detail && <span className="muted small"> — {r.detail}</span>}</td>
                        <td><Badge tone={moduleTone[r.module] ?? "gray"}>{r.module}</Badge></td><td className="muted">{relTime(r.createdAt, lang)}</td></tr>
                    ))}
                  </tbody>
                </table>
              ) : <Empty title={t("ยังไม่มีกิจกรรม", "No activity yet")} />}
            </div>
          </Card>
        </div>

        <div className="stack">
          <section className="card points-card">
            <div className="row between"><b className="row" style={{ gap: 6 }}><Star size={16} /> {t("สรุปแต้ม", "Points Summary")}</b><Link href="/me/points" className="xs" style={{ opacity: 0.8 }}>{t("ดูทั้งหมด", "View All")}</Link></div>
            <div className="small mt12" style={{ opacity: 0.8 }}>{t("แต้มทั้งหมด", "Total Points")}</div>
            <div><span className="big">{balance.toLocaleString()}</span> <span style={{ opacity: 0.8 }}>pts</span></div>
            <div className="mt12" style={{ background: "rgba(255,255,255,.12)", borderRadius: 10, padding: "8px 12px" }}>
              <div className="row between small"><span>{t("ใกล้หมดอายุ (60 วัน)", "Expiring Soon")}</span><b style={{ color: "#ff8a50" }}>{expiring} pts</b></div>
            </div>
            <Link href="/me/points" className="btn btn-block mt12" style={{ background: "rgba(255,255,255,.15)", color: "#fff", border: "1px solid rgba(255,255,255,.3)" }}>{t("ดูแต้ม", "View Points")}</Link>
          </section>
          <Card title={<b className="row" style={{ gap: 6 }}><Target size={16} color="var(--primary)" /> {t("ภารกิจวันนี้", "Daily Missions")}</b>} action={<span className="muted small">{missions.filter((m) => m.completed).length}/{missions.length}</span>}>
            <div className="stack" style={{ gap: 10 }}>
              {missions.map((m) => (
                <div key={m.id} className="row small">
                  {m.completed ? <CheckCircle2 size={18} color="var(--primary)" /> : <Circle size={18} color="#c3cad6" />}
                  <span style={m.completed ? { textDecoration: "line-through", color: "var(--muted)" } : undefined}>{lang === "th" ? m.titleTh ?? m.title : m.title}</span>
                  <span className="xs muted" style={{ marginLeft: "auto" }}>+{m.points}</span>
                </div>
              ))}
              <Bar value={missions.length ? (missions.filter((m) => m.completed).length / missions.length) * 100 : 0} />
            </div>
          </Card>
          <section className="card reward-card">
            <b className="row" style={{ gap: 6 }}><Gift size={16} color="var(--orange)" /> {t("รางวัล", "Rewards")}</b>
            <div className="mt12" style={{ borderRadius: 12, overflow: "hidden", border: "1px solid #ffe0cc" }}>
              <div style={{ background: "linear-gradient(90deg,#fc4c02,#ff8a2a)", color: "#fff", padding: "16px", fontWeight: 800 }} className="row"><Gift size={20} /> {t("ของรางวัลพิเศษ", "Special Rewards")}</div>
              <div style={{ padding: 12, background: "#fff" }}><b style={{ color: "var(--orange)" }}>{balance.toLocaleString()} pts {t("พร้อมใช้", "available")}</b><div className="xs muted">{t("แลกรางวัลด้วยแต้มสะสม", "Redeem rewards with your points")}</div></div>
            </div>
            <Link href="/me/rewards" className="btn btn-orange btn-block mt12">{t("ดูรางวัล", "Browse Rewards")} <ArrowRight /></Link>
          </section>
        </div>
      </div>
    </>
  );
}
