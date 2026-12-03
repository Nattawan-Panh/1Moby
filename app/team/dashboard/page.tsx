import Link from "next/link";
import { ClipboardList, Star, AlertTriangle, BookOpen, Users, Lightbulb, CalendarClock } from "lucide-react";
import { getLang, requireRole } from "@/lib/session";
import { tr } from "@/lib/i18n";
import { teamData, idpProgress } from "@/lib/team";
import { Card, Kpi, Bar, Ring, Badge, Empty, fullName, Avatar, num, fmtDate, daysUntil } from "@/components/ui";
import { VBars, HBar } from "@/components/charts";

export default async function TeamDashboard() {
  const me = await requireRole("MANAGER", "ADMIN");
  const lang = await getLang();
  const t = tr(lang);
  const d = await teamData(me);
  if (!d.members.length) return <Card><Empty title={t("ยังไม่มีสมาชิกในทีม", "No team members yet")}>{t("ติดต่อ Admin เพื่อกำหนดสายบังคับบัญชา", "Ask Admin to set up manager mapping")}</Empty></Card>;

  const done = d.current.filter((a) => a.status === "COMPLETED").length;
  const selfDone = d.current.filter((a) => !["NOT_STARTED", "SELF_IN_PROGRESS"].includes(a.status)).length;
  const pendingEval = d.current.filter((a) => a.status === "SELF_SUBMITTED" || a.status === "MANAGER_IN_PROGRESS");
  const latest = [...d.latest.values()];
  const avg = latest.length ? latest.reduce((a, x) => a + (x.competencyScore ?? 0), 0) / latest.length : null;
  const gaps = latest.flatMap((a) => a.scores.filter((s) => s.gap !== null).map((s) => s.gap as number));
  const bucket = { high: gaps.filter((g) => g <= -2).length, med: gaps.filter((g) => g === -1).length, none: gaps.filter((g) => g === 0).length, str: gaps.filter((g) => g > 0).length };
  const learnPct = d.enrollments.length ? Math.round(d.enrollments.reduce((a, e) => a + e.progress, 0) / d.enrollments.length) : 0;
  const groups = [...new Set(d.members.map((m) => m.division ?? m.department))].map((name) => {
    const mem = d.members.filter((m) => (m.division ?? m.department) === name);
    const ids = new Set(mem.map((m) => m.id));
    const cur = d.current.filter((a) => ids.has(a.employeeId));
    const lt = latest.filter((a) => ids.has(a.employeeId));
    const en = d.enrollments.filter((e) => ids.has(e.userId));
    return {
      name, n: mem.length, done: cur.filter((a) => !["NOT_STARTED", "SELF_IN_PROGRESS"].includes(a.status)).length, total: cur.length,
      avg: lt.length ? lt.reduce((a, x) => a + (x.competencyScore ?? 0), 0) / lt.length : 0,
      learn: en.length ? Math.round(en.reduce((a, e) => a + e.progress, 0) / en.length) : 0,
    };
  });
  const attention = d.members.map((m) => {
    const cur = d.current.find((a) => a.employeeId === m.id);
    const lt = d.latest.get(m.id);
    const high = lt?.scores.filter((s) => (s.gap ?? 0) <= -2) ?? [];
    const locked = d.enrollments.find((e) => e.userId === m.id && e.status === "LOCKED");
    const idp = idpProgress(d.idps, m.id);
    if (locked) return { m, text: `${t("สอบ Post-test ไม่ผ่าน", "Post-test failed")}: ${locked.course.title}`, tag: t("ต้องดำเนินการ", "Action Required"), tone: "orange" as const, href: "/team/learning" };
    if (cur?.status === "SELF_SUBMITTED") return { m, text: t("รอคุณประเมิน", "Awaiting your evaluation"), tag: t("ประเมิน", "Evaluate"), tone: "purple" as const, href: `/team/assessment/${cur.id}` };
    if (high.length) return { m, text: `High Gap: ${high.map((s) => s.competency.nameEn).slice(0, 2).join(", ")}`, tag: t("ดู IDP", "Review IDP"), tone: "red" as const, href: `/team/idp/${m.id}` };
    if (cur && cur.status === "NOT_STARTED" && (daysUntil(d.cycle?.selfDueDate) ?? 99) < 10) return { m, text: t("ยังไม่เริ่มประเมินตนเอง", "Self-assessment not started"), tag: t("ยังไม่เริ่ม", "Not Started"), tone: "gray" as const, href: "/team/assessment" };
    if (idp.acts.length && idp.pct < 10) return { m, text: `IDP ${idp.pct}%`, tag: t("ติดตาม", "Follow Up"), tone: "yellow" as const, href: `/team/idp/${m.id}` };
    return null;
  }).filter(Boolean) as { m: (typeof d.members)[number]; text: string; tag: string; tone: "orange" | "purple" | "red" | "gray" | "yellow"; href: string }[];
  const overdueIdp = d.members.filter((m) => d.idps.some((i) => i.userId === m.id && i.goals.some((g) => g.status !== "COMPLETED" && g.dueDate < new Date()))).length;
  const compAvg = new Map<string, { name: string; sum: number; n: number; gapSum: number }>();
  for (const a of latest) for (const s of a.scores) if (s.managerScore !== null) {
    const c = compAvg.get(s.competencyId) ?? { name: s.competency.nameEn, sum: 0, n: 0, gapSum: 0 };
    c.sum += s.managerScore; c.n++; c.gapSum += s.gap ?? 0; compAvg.set(s.competencyId, c);
  }
  const compList = [...compAvg.values()].map((c) => ({ ...c, avgGap: c.gapSum / c.n }));
  const worst = [...compList].sort((a, b) => a.avgGap - b.avgGap)[0];
  const bestGroup = [...groups].sort((a, b) => b.avg - a.avg)[0];
  const colors = ["#006BFF", "#16A34A", "#7C3AED", "#FFA400", "#FC4C02"];

  return (
    <>
      <div className="grid g5">
        <Kpi label={t("ความครบถ้วนการประเมิน", "Team Assessment Completion")} value={`${d.current.length ? Math.round((selfDone / d.current.length) * 100) : 0}%`} hint={t(`${selfDone} จาก ${d.current.length} ส่งแล้ว`, `${selfDone} of ${d.current.length} submitted`)} icon={<ClipboardList />} bar={d.current.length ? (selfDone / d.current.length) * 100 : 0} />
        <Kpi label={t("คะแนนเฉลี่ยทีม", "Team Average Score")} value={`${num(avg)} / 4`} hint={t("คะแนนสมรรถนะเฉลี่ย", "Average competency score")} icon={<Star />} />
        <Kpi label="Team Gap" value={bucket.high} hint="High Gap (≤ −2)" icon={<AlertTriangle />} tone="red" />
        <Kpi label={t("ความคืบหน้าการเรียน", "Team Learning Progress")} value={`${learnPct}%`} hint={t("ความคืบหน้าคอร์สเฉลี่ย", "Avg. course progress")} icon={<BookOpen />} tone="green" bar={learnPct} barTone="green" />
        <Kpi label={t("ต้องติดตาม", "Needs Attention")} value={attention.length} hint={t("คน", "Employees")} icon={<Users />} tone="yellow" />
      </div>
      <div className="grid g3">
        <Card title={t("ความครบถ้วนรายทีม", "Team Assessment Completion")} action={<Link href="/team/assessment" className="link">{t("ดูรายละเอียด", "View Details")}</Link>}>
          <div className="stack">{groups.map((g) => <HBar key={g.name} label={g.name} value={g.total ? (g.done / g.total) * 100 : 0} display={`${g.done} / ${g.total} · ${g.total ? Math.round((g.done / g.total) * 100) : 0}%`} />)}</div>
        </Card>
        <Card title={t("คะแนนเฉลี่ยรายทีม", "Team Average Score")} action={<Link href="/team/competency" className="link">{t("ดูรายละเอียด", "View Details")}</Link>}>
          <VBars max={4} data={groups.map((g, i) => ({ label: g.name.replace(/ Product Development| Development/, ""), value: Math.round(g.avg * 100) / 100, color: colors[i % colors.length], display: num(g.avg) }))} />
        </Card>
        <Card title={t("ต้องติดตาม", "Needs Attention")} action={<Link href="/team/members" className="link">{t("ดูทั้งหมด", "View All")}</Link>}>
          {attention.length ? <div className="stack" style={{ gap: 8 }}>{attention.slice(0, 6).map(({ m, text, tag, tone, href }) => (
            <Link key={m.id} href={href} className="row small"><Avatar name={fullName(m)} size="sm" /><div className="grow" style={{ minWidth: 0 }}><b>{m.firstName} {m.lastName[0]}.</b><div className="xs muted" style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{m.division} — {text}</div></div><Badge tone={tone}>{tag}</Badge></Link>
          ))}</div> : <Empty title={t("ไม่มีรายการ", "All good")} />}
        </Card>
      </div>
      <div className="grid g-60">
        <Card title={t("ภาพรวม Gap ของทีม", "Team Gap Overview")} action={<Link href="/team/competency" className="link">{t("ดูรายละเอียด", "View Details")}</Link>}>
          <VBars data={[{ label: "High Gap (≤−2)", value: bucket.high, color: "#FC4C02" }, { label: "Medium (−1)", value: bucket.med, color: "#FFA400" }, { label: "No Gap (0)", value: bucket.none, color: "#006BFF" }, { label: "Strength (+)", value: bucket.str, color: "#16A34A" }]} />
          <div className="xs muted mt8">{t("จำนวนสมรรถนะที่ประเมินทั้งหมด", "Total competency areas")}: {gaps.length}</div>
        </Card>
        <Card title={t("ความคืบหน้าการเรียนรายทีม", "Team Learning Progress")} action={<Link href="/team/learning" className="link">{t("ดูรายละเอียด", "View Details")}</Link>}>
          <div className="stack">{groups.map((g, i) => <HBar key={g.name} label={g.name} value={g.learn} display={`${g.learn}%`} tone={["", "green", "purple", "yellow"][i % 4]} />)}</div>
        </Card>
      </div>
      <div className="grid g4">
        <Card title={<b className="row" style={{ gap: 6 }}><CalendarClock size={16} /> {t("งานที่กำลังจะถึง", "Upcoming Team Actions")}</b>}>
          <div className="list">
            {d.cycle && <div className="list-item" style={{ borderLeft: "3px solid var(--red)" }}><div className="grow"><b className="small">{t("ประเมินลูกทีม", "Pending Evaluations")}</b><div className="xs muted">{pendingEval.length} {t("คน", "employees")} · {fmtDate(d.cycle.managerDueDate, lang)}</div></div></div>}
            {d.cycle && <div className="list-item" style={{ borderLeft: "3px solid var(--orange)" }}><div className="grow"><b className="small">{t("กำหนดส่งประเมินตนเอง", "Self-assessment deadline")}</b><div className="xs muted">{fmtDate(d.cycle.selfDueDate, lang)} · {d.current.length - selfDone} {t("คนยังไม่ส่ง", "not submitted")}</div></div></div>}
          </div>
        </Card>
        <Card title={<b className="row" style={{ gap: 6 }}><Lightbulb size={16} color="var(--yellow)" /> {t("ข้อมูลเชิงลึก", "Quick Insights")}</b>}>
          <div className="list">
            {bestGroup && <div className="list-item"><div><div className="xs muted">{t("ทีมที่คะแนนสูงสุด", "Best Performing Team")}</div><b className="small">{bestGroup.name} — {num(bestGroup.avg)} / 4</b></div></div>}
            {worst && <div className="list-item"><div><div className="xs muted">{t("สมรรถนะที่ Gap มากที่สุด", "Highest Gap Area")}</div><b className="small">{worst.name} ({num(worst.avgGap)})</b></div></div>}
          </div>
        </Card>
        <div className="card center"><b>{t("รอการประเมิน", "Pending Evaluation")}</b><div className="mt12"><Ring value={d.members.length ? (pendingEval.length / d.members.length) * 100 : 0} size={90} label={<>{pendingEval.length}<br /><span className="xs muted">{t("คน", "Employees")}</span></>} /></div><Link href="/team/assessment" className="link mt8">{t("ไปประเมิน", "Evaluate")} →</Link></div>
        <div className="card center"><b>{t("IDP เกินกำหนด", "Overdue IDP")}</b><div className="mt12"><Ring value={d.members.length ? (overdueIdp / d.members.length) * 100 : 0} size={90} color="var(--orange)" label={<>{overdueIdp}<br /><span className="xs muted">{t("คน", "Employees")}</span></>} /></div><Link href="/team/idp" className="link mt8">Team IDP →</Link></div>
      </div>
    </>
  );
}
