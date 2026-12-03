import Link from "next/link";
import { getLang, requireRole } from "@/lib/session";
import { tr } from "@/lib/i18n";
import { teamData } from "@/lib/team";
import { remindMember } from "../actions";
import { Card, Kpi, Person, StatusBadge, Tabs, Empty, fullName, num, fmtDate, Bar } from "@/components/ui";
import { Submit } from "@/components/client";
import { levelLabel } from "@/lib/constants";

export default async function TeamAssessment({ searchParams }: { searchParams: Promise<{ tab?: string }> }) {
  const me = await requireRole("MANAGER", "ADMIN");
  const lang = await getLang();
  const t = tr(lang);
  const { tab = "todo" } = await searchParams;
  const d = await teamData(me);
  const rows = d.members.map((m) => ({ m, a: d.current.find((x) => x.employeeId === m.id), last: d.latest.get(m.id) }));
  const direct = (r: (typeof rows)[number]) => r.m.managerId === me.id || me.role === "ADMIN";
  const todo = rows.filter((r) => r.a && ["SELF_SUBMITTED", "MANAGER_IN_PROGRESS"].includes(r.a.status) && direct(r));
  const list = tab === "todo" ? todo : tab === "results" ? rows.filter((r) => r.last) : rows;
  const c = (s: string[]) => d.current.filter((a) => s.includes(a.status)).length;
  return (
    <>
      {d.cycle && <div className="hero"><div><div className="label">{t("รอบปัจจุบัน", "Current Cycle")}</div><h3>{d.cycle.name}</h3><div style={{ opacity: 0.85 }}>{t("หัวหน้าประเมินภายใน", "Manager evaluation due")} {fmtDate(d.cycle.managerDueDate, lang)}</div></div>
        <div className="box"><div className="label">{t("รอคุณประเมิน", "Awaiting you")}</div><b>{todo.length}</b><span className="small">{t("คน", "people")}</span></div></div>}
      <div className="grid g4">
        <Kpi label={t("ยังไม่เริ่ม", "Not Started")} value={c(["NOT_STARTED"])} tone="gray" />
        <Kpi label={t("กำลังประเมินตนเอง", "Self in Progress")} value={c(["SELF_IN_PROGRESS"])} tone="yellow" />
        <Kpi label={t("รอหัวหน้า", "Awaiting Manager")} value={c(["SELF_SUBMITTED", "MANAGER_IN_PROGRESS"])} tone="purple" />
        <Kpi label={t("เสร็จสิ้น", "Completed")} value={c(["COMPLETED"])} tone="green" bar={d.current.length ? (c(["COMPLETED"]) / d.current.length) * 100 : 0} barTone="green" />
      </div>
      <Card>
        <Tabs active={tab} items={[
          { key: "todo", label: t("รอฉันประเมิน", "To Evaluate"), href: "/team/assessment", count: todo.length },
          { key: "all", label: t("ทั้งทีม", "Whole Team"), href: "/team/assessment?tab=all", count: rows.length },
          { key: "results", label: t("ผลประเมินล่าสุด", "Latest Results"), href: "/team/assessment?tab=results" },
        ]} />
        {list.length ? (
          <div className="table-wrap mt12"><table className="t">
            <thead><tr><th>{t("พนักงาน", "Employee")}</th><th>{t("ระดับ", "Level")}</th>{tab !== "results" ? <><th>{t("สถานะ", "Status")}</th><th>{t("ส่งเมื่อ", "Self submitted")}</th></> : <><th>{t("รอบ", "Cycle")}</th><th>Competency</th><th>KPI</th><th>Final</th><th>Gaps</th></>}<th /></tr></thead>
            <tbody>{list.map(({ m, a, last }) => (
              <tr key={m.id}>
                <td><Person name={fullName(m)} sub={`${m.position} · ${m.division ?? ""}`} href={`/team/members/${m.id}`} /></td><td>{levelLabel(m.level)}</td>
                {tab !== "results" ? <>
                  <td>{a ? <StatusBadge status={a.status} lang={lang} /> : "–"}</td><td className="small">{fmtDate(a?.selfSubmittedAt, lang)}</td>
                  <td className="right">{a && ["SELF_SUBMITTED", "MANAGER_IN_PROGRESS"].includes(a.status) && direct({ m, a, last }) ? <Link href={`/team/assessment/${a.id}`} className="btn btn-primary btn-sm">{t("ประเมิน", "Evaluate")}</Link>
                    : a && ["NOT_STARTED", "SELF_IN_PROGRESS"].includes(a.status) ? <form action={remindMember}><input type="hidden" name="userId" value={m.id} /><input type="hidden" name="return" value={`/team/assessment?tab=${tab}`} /><Submit className="btn btn-outline btn-sm">{t("ส่งเตือน", "Remind")}</Submit></form>
                    : a ? <Link href={`/team/assessment/${a.id}`} className="link">{t("ดู", "View")} →</Link> : null}</td>
                </> : <>
                  <td className="small">{last?.cycle.name}</td><td><b>{num(last?.competencyScore)}</b></td><td>{num(last?.kpiScore)}</td>
                  <td style={{ width: 120 }}><b style={{ color: "var(--primary)" }}>{num(last?.finalScore)}</b><Bar value={((last?.finalScore ?? 0) / 4) * 100} /></td>
                  <td><span style={{ color: "var(--red)", fontWeight: 700 }}>{last?.scores.filter((s) => (s.gap ?? 0) < 0).length}</span></td>
                  <td className="right"><Link href={`/team/assessment/${last?.id}`} className="link">{t("ดูผล", "View")} →</Link></td>
                </>}
              </tr>
            ))}</tbody>
          </table></div>
        ) : <Empty title={tab === "todo" ? t("ไม่มีแบบประเมินที่รอคุณ", "Nothing waiting for you") : t("ไม่มีข้อมูล", "No data")} />}
      </Card>
    </>
  );
}
