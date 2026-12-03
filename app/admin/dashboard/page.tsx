import Link from "next/link";
import { desc, eq, sql } from "drizzle-orm";
import { Users, CalendarDays, CheckCircle2, BarChart3, AlertTriangle } from "lucide-react";
import { db, schema } from "@/db";
import { getLang, requireRole } from "@/lib/session";
import { tr, relTime } from "@/lib/i18n";
import { activeCycle } from "@/lib/services/assessment";
import { Card, Kpi, Badge, num, fmtDate, fullName } from "@/components/ui";
import { VBars, HBar } from "@/components/charts";

export default async function AdminDashboard() {
  await requireRole("ADMIN");
  const lang = await getLang();
  const t = tr(lang);
  const users = await db.query.users.findMany({ where: eq(schema.users.active, true) });
  const cycle = await activeCycle();
  const cur = cycle ? await db.query.assessments.findMany({ where: eq(schema.assessments.cycleId, cycle.id) }) : [];
  const submitted = cur.filter((a) => !["NOT_STARTED", "SELF_IN_PROGRESS"].includes(a.status)).length;
  const completed = await db.query.assessments.findMany({ where: eq(schema.assessments.status, "COMPLETED"), with: { scores: true }, orderBy: [desc(schema.assessments.managerSubmittedAt)] });
  const latest = new Map<string, (typeof completed)[number]>();
  for (const a of completed) if (!latest.has(a.employeeId)) latest.set(a.employeeId, a);
  const lv = [...latest.values()];
  const avg = lv.length ? lv.reduce((a, x) => a + (x.competencyScore ?? 0), 0) / lv.length : null;
  const gaps = lv.flatMap((a) => a.scores.map((s) => s.gap).filter((g): g is number => g !== null));
  const pendingRed = await db.query.redemptions.findMany({ where: eq(schema.redemptions.status, "PENDING") });
  const pendingEv = await db.query.evidence.findMany({ where: eq(schema.evidence.status, "PENDING") });
  const locked = await db.query.enrollments.findMany({ where: eq(schema.enrollments.status, "LOCKED") });
  const depts = [...new Set(users.map((u) => u.division ?? u.department))].map((d) => {
    const ids = new Set(users.filter((u) => (u.division ?? u.department) === d).map((u) => u.id));
    const a = cur.filter((x) => ids.has(x.employeeId));
    return { d, pct: a.length ? Math.round((a.filter((x) => !["NOT_STARTED", "SELF_IN_PROGRESS"].includes(x.status)).length / a.length) * 100) : 0, n: a.length };
  });
  const [lms] = await db.select({
    courses: sql<number>`(select count(*) from courses where published)`, month: sql<number>`(select count(*) from enrollments where completed_at >= date_trunc('month', now()))`,
    passed: sql<number>`(select count(*) from test_attempts where type='POST' and passed)`, certs: sql<number>`(select count(*) from certificates)`,
  }).from(sql`(select 1) x`);
  const [idp] = await db.select({
    active: sql<number>`(select count(*) from idps where status='ACTIVE')`, done: sql<number>`(select count(*) from idp_goals where status='COMPLETED')`,
    overdue: sql<number>`(select count(*) from idp_activities where status<>'COMPLETED' and due_date < now())`, avg: sql<number>`(select coalesce(round(avg(progress)),0) from idp_activities)`,
  }).from(sql`(select 1) x`);
  const [eng] = await db.select({
    issued: sql<number>`(select coalesce(sum(amount),0) from point_transactions where amount>0 and source_type not in ('REFUND'))`, badges: sql<number>`(select count(*) from user_badges)`,
    daily: sql<number>`(select count(*) from mission_progress where completed_at is not null and period_key = to_char(now(),'YYYY-MM-DD'))`,
  }).from(sql`(select 1) x`);
  const [rw] = await db.select({
    total: sql<number>`(select count(*) from redemptions where status='PICKED_UP')`, ready: sql<number>`(select count(*) from redemptions where status in ('APPROVED','READY'))`, low: sql<number>`(select count(*) from rewards where stock <= 3 and active)`,
  }).from(sql`(select 1) x`);
  const logs = await db.query.activityLogs.findMany({ orderBy: [desc(schema.activityLogs.createdAt)], limit: 8, with: { user: true } });
  const colors = ["var(--primary)", "var(--green)", "var(--orange)", "var(--purple)", "var(--yellow)"];

  return (
    <>
      <div className="grid g5">
        <Kpi label={t("พนักงานทั้งหมด", "Total Employees")} value={users.length} hint={t(`${new Set(users.map((u) => u.department)).size} แผนก`, `Across ${new Set(users.map((u) => u.department)).size} departments`)} icon={<Users />} tone="purple" />
        <Kpi label={t("รอบประเมินปัจจุบัน", "Active Assessment Cycle")} value={<span style={{ fontSize: 17 }}>{cycle?.name ?? "–"}</span>} hint={cycle ? `${t("ถึง", "Open until")} ${fmtDate(cycle.endDate, lang)}` : ""} icon={<CalendarDays />} tone="orange" />
        <Kpi label={t("ความครบถ้วนการประเมิน", "Assessment Completion")} value={`${cur.length ? Math.round((submitted / cur.length) * 100) : 0}%`} hint={`${submitted} / ${cur.length}`} icon={<CheckCircle2 />} bar={cur.length ? (submitted / cur.length) * 100 : 0} />
        <Kpi label={t("คะแนนสมรรถนะเฉลี่ย", "Average Competency Score")} value={`${num(avg)} / 4`} hint={t("ค่าเฉลี่ยองค์กร", "Organization average")} icon={<BarChart3 />} />
        <Kpi label={t("รออนุมัติรางวัล", "Pending Reward Approval")} value={pendingRed.length} hint={t("รอ Admin ตรวจ", "Need Admin review")} icon={<AlertTriangle />} tone="yellow" />
      </div>
      <div className="grid g3">
        <Card title={t("สรุปการประเมินตามหน่วยงาน", "Assessment Summary")} action={<Link href="/admin/cycles" className="link">{t("ดูรายละเอียด", "View Details")} →</Link>}>
          <div className="stack" style={{ gap: 12 }}>{depts.map((d, i) => <HBar key={d.d} label={d.d} value={d.pct} display={`${d.pct}%`} tone={["", "green", "yellow", "orange", "purple"][i % 5]} />)}</div>
        </Card>
        <Card title={t("สรุป Gap สมรรถนะ", "Competency Gap Summary")} action={<Link href="/admin/results" className="link">{t("ดูรายละเอียด", "View Details")} →</Link>}>
          <VBars data={[{ label: "High Gap", value: gaps.filter((g) => g <= -2).length, color: "#E5484D" }, { label: "Medium Gap", value: gaps.filter((g) => g === -1).length, color: "#FFA400" }, { label: "No Gap", value: gaps.filter((g) => g === 0).length, color: "#006BFF" }, { label: "Strength", value: gaps.filter((g) => g > 0).length, color: "#16A34A" }]} />
        </Card>
        <Card title={t("รอ Admin ดำเนินการ", "Needs Admin Review")}>
          <div className="list">
            {[[t("คำขอแลกรางวัลรออนุมัติ", "Reward redemption awaiting approval"), pendingRed.length, "/admin/rewards", "yellow", "Pending"], [t("หลักฐาน IDP รอตรวจ", "IDP evidence awaiting review"), pendingEv.length, "/admin/idp?tab=evidence", "red", "Review"],
              [t("คอร์สถูกล็อก (สอบไม่ผ่าน 3 ครั้ง)", "Post-test locked courses"), locked.length, "/admin/lms?tab=progress", "purple", "Action"]].map(([l, n, href, tone, tag]) => (
              <Link key={l as string} href={href as string} className="list-item"><div className="grow"><div className="small">{l as string}</div><Badge tone={tone as "yellow"}>{tag as string}</Badge></div><b style={{ fontSize: 20 }}>{n as number}</b></Link>
            ))}
          </div>
        </Card>
      </div>
      <div className="grid g4">
        <Card title={t("สรุปการเรียน", "Learning Summary")} action={<Link href="/admin/lms" className="link">LMS →</Link>}>
          <div className="grid g2">{[[lms.courses, t("คอร์สที่เปิด", "Active Courses"), colors[0]], [lms.month, t("จบเดือนนี้", "Completed This Month"), colors[1]], [lms.passed, t("ผ่าน Post-test", "Post-tests Passed"), colors[3]], [lms.certs, t("ใบประกาศ", "Certificates Issued"), colors[4]]].map(([v, l, c]) => (
            <div key={l as string} className="stat-tile"><b style={{ color: c as string }}>{Number(v)}</b><span>{l as string}</span></div>))}</div>
        </Card>
        <Card title={t("สรุป IDP", "IDP Summary")} action={<Link href="/admin/idp" className="link">IDP →</Link>}>
          <div className="list">{[[t("IDP ที่ใช้งาน", "Active IDPs"), idp.active, "var(--primary)"], [t("เป้าหมายสำเร็จ", "Completed Goals"), idp.done, "var(--green)"], [t("กิจกรรมเกินกำหนด", "Overdue Activities"), idp.overdue, "var(--red)"], [t("ความคืบหน้าเฉลี่ย", "Avg. IDP Progress"), `${idp.avg}%`, "var(--yellow)"]].map(([l, v, c]) => (
            <div key={l as string} className="row between small" style={{ padding: "4px 0" }}><span>{l as string}</span><b style={{ color: c as string }}>{String(v)}</b></div>))}</div>
        </Card>
        <Card title={t("สรุป Engagement", "Engagement Summary")} action={<Link href="/admin/engagement" className="link">→</Link>}>
          <div className="list">{[[t("ภารกิจวันนี้ที่สำเร็จ", "Daily missions completed today"), eng.daily], [t("แต้มที่แจกทั้งหมด", "Total Points Issued"), Number(eng.issued).toLocaleString()], [t("เหรียญที่มอบ", "Badges Awarded"), eng.badges]].map(([l, v]) => <div key={l as string} className="row between small" style={{ padding: "4px 0" }}><span>{l as string}</span><b>{String(v)}</b></div>)}</div>
        </Card>
        <Card title={t("ภาพรวมรางวัล", "Rewards Overview")} action={<Link href="/admin/rewards" className="link">→</Link>}>
          <div className="grid g2">{[[rw.total, t("รับของแล้ว", "Total Redemptions"), "var(--green)"], [pendingRed.length, t("รออนุมัติ", "Pending Approval"), "var(--yellow)"], [rw.ready, t("รอรับของ", "Pending Pickup"), "var(--primary)"], [rw.low, t("ของใกล้หมด", "Low stock"), "var(--red)"]].map(([v, l, c]) => (
            <div key={l as string} className="stat-tile center"><b style={{ color: c as string }}>{Number(v)}</b><span>{l as string}</span></div>))}</div>
        </Card>
      </div>
      <Card title={t("กิจกรรมล่าสุดในระบบ", "Recent Activity")} action={<Link href="/admin/settings?tab=activity" className="link">{t("ดูทั้งหมด", "View All")} →</Link>}>
        <table className="t"><thead><tr><th>{t("กิจกรรม", "Activity")}</th><th>{t("โมดูล", "Module")}</th><th>{t("ผู้ใช้", "User")}</th><th>{t("เวลา", "Date")}</th></tr></thead>
          <tbody>{logs.map((l) => <tr key={l.id}><td><b>{l.action}</b> <span className="muted small">{l.detail}</span></td><td><Badge tone="blue">{l.module}</Badge></td><td>{l.user ? fullName(l.user) : "System"}</td><td className="muted small">{relTime(l.createdAt, lang)}</td></tr>)}</tbody></table>
      </Card>
    </>
  );
}
