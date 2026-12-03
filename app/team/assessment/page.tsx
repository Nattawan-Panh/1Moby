import Link from "next/link";
import { getLang, requireRole } from "@/lib/session";
import { tr } from "@/lib/i18n";
import { teamData } from "@/lib/team";
import { v1TeamData } from "@/lib/v1team";
import { remindMember } from "../actions";
import { fullName, fmtDate, num, STATUS } from "@/components/ui";
import { levelLabel } from "@/lib/constants";
import { TeamAssessmentPage } from "@/components/v1/nested/TeamPages";

export default async function TeamAssessment() {
  const me = await requireRole("MANAGER", "ADMIN");
  const lang = await getLang();
  const t = tr(lang);
  const d = await teamData(me);
  const data = await v1TeamData(me);
  const rows = d.members.map((m) => ({ m, a: d.current.find((x) => x.employeeId === m.id), last: d.latest.get(m.id) }));
  const direct = (managerId: string | null) => managerId === me.id || me.role === "ADMIN";
  const order = (s?: string) => (s === "SELF_SUBMITTED" || s === "MANAGER_IN_PROGRESS" ? 0 : s === "SELF_IN_PROGRESS" || s === "NOT_STARTED" ? 1 : 2);
  rows.sort((x, y) => order(x.a?.status) - order(y.a?.status));
  const statusText = (s?: string) => (s ? (STATUS[s]?.[lang] ?? s) : "–");

  const memberTable = (
    <article className="manager-team-card">
      <div className="manager-team-card-title">
        <h2>{t("พนักงานในทีม — สถานะการประเมิน", "Team members — assessment status")}</h2>
        <span>{d.cycle ? `${d.cycle.name} · ${t("หัวหน้าประเมินภายใน", "manager due")} ${fmtDate(d.cycle.managerDueDate, lang)}` : t("ไม่มีรอบที่เปิดอยู่", "No active cycle")}</span>
      </div>
      <div className="manager-team-table-scroll">
        <table className="manager-team-table">
          <thead><tr><th>{t("พนักงาน", "Employee")}</th><th>{t("ระดับ", "Level")}</th><th>{t("สถานะ", "Status")}</th><th>{t("ส่งประเมินตนเอง", "Self submitted")}</th><th>{t("ผลล่าสุด", "Latest result")}</th><th /></tr></thead>
          <tbody>
            {rows.map(({ m, a, last }) => (
              <tr key={m.id}>
                <td><div className="manager-team-identity"><span className="manager-team-avatar blue">{m.firstName[0]}</span><span><strong><Link href={`/team/members/${m.id}`}>{fullName(m)}</Link></strong><small>{m.position}</small></span></div></td>
                <td>{levelLabel(m.level)}</td>
                <td><em className={`manager-idp-status ${a?.status === "COMPLETED" ? "completed" : a && ["SELF_SUBMITTED", "MANAGER_IN_PROGRESS"].includes(a.status) ? "in-progress" : "not-started"}`}>{statusText(a?.status)}</em></td>
                <td>{fmtDate(a?.selfSubmittedAt, lang)}</td>
                <td>{last ? <Link href={`/team/assessment/${last.id}`}><b>{num(last.finalScore)}</b> / 4 <small>({last.cycle.name})</small></Link> : "–"}</td>
                <td>
                  {a && ["SELF_SUBMITTED", "MANAGER_IN_PROGRESS"].includes(a.status) && direct(m.managerId) ? (
                    <Link className="manager-team-outline-button" href={`/team/assessment/${a.id}`}>{t("ประเมิน", "Evaluate")} ›</Link>
                  ) : a && ["NOT_STARTED", "SELF_IN_PROGRESS"].includes(a.status) ? (
                    <form action={remindMember}>
                      <input type="hidden" name="userId" value={m.id} />
                      <input type="hidden" name="return" value="/team/assessment" />
                      <button type="submit" className="manager-team-tool">🔔 {t("ส่งเตือน", "Remind")}</button>
                    </form>
                  ) : a ? (
                    <Link href={`/team/assessment/${a.id}`}>{t("ดู", "View")} ›</Link>
                  ) : null}
                </td>
              </tr>
            ))}
            {!rows.length && <tr><td colSpan={6}>{t("ไม่มีสมาชิก", "No members")}</td></tr>}
          </tbody>
        </table>
      </div>
    </article>
  );

  return <TeamAssessmentPage data={data} memberTable={memberTable} />;
}
