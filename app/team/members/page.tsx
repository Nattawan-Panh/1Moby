import Link from "next/link";
import { getLang, requireRole } from "@/lib/session";
import { tr } from "@/lib/i18n";
import { teamData, idpProgress } from "@/lib/team";
import { Card, Person, StatusBadge, Bar, Empty, fullName, num } from "@/components/ui";
import { levelLabel } from "@/lib/constants";

export default async function Members({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const me = await requireRole("MANAGER", "ADMIN");
  const lang = await getLang();
  const t = tr(lang);
  const { q = "" } = await searchParams;
  const d = await teamData(me);
  const list = d.members.filter((m) => !q || `${fullName(m)} ${m.employeeCode} ${m.position}`.toLowerCase().includes(q.toLowerCase()));
  const byId = new Map(d.members.map((m) => [m.id, m]));
  return (
    <Card title={`${t("สมาชิกทีม", "Team Members")} (${d.members.length})`} action={<form><input className="input sm" name="q" defaultValue={q} placeholder={t("ค้นหา…", "Search…")} /></form>}>
      {list.length ? <div className="table-wrap"><table className="t">
        <thead><tr><th>{t("พนักงาน", "Employee")}</th><th>ID</th><th>{t("ระดับ", "Level")}</th><th>{t("หัวหน้า", "Reports to")}</th><th>{t("การประเมิน", "Assessment")}</th><th>Score</th><th style={{ width: 130 }}>IDP</th><th style={{ width: 130 }}>{t("การเรียน", "Learning")}</th></tr></thead>
        <tbody>{list.map((m) => {
          const a = d.current.find((x) => x.employeeId === m.id); const last = d.latest.get(m.id); const idp = idpProgress(d.idps, m.id);
          const en = d.enrollments.filter((e) => e.userId === m.id); const lp = en.length ? Math.round(en.reduce((s, e) => s + e.progress, 0) / en.length) : 0;
          const mgr = m.managerId ? byId.get(m.managerId) : null;
          return (
            <tr key={m.id}><td><Person name={fullName(m)} sub={m.position} href={`/team/members/${m.id}`} /></td><td>{m.employeeCode}</td><td>{levelLabel(m.level)}</td>
              <td className="small">{mgr ? fullName(mgr) : me.role !== "ADMIN" && m.managerId === me.id ? t("คุณ", "You") : "–"}</td>
              <td>{a ? <StatusBadge status={a.status} lang={lang} /> : "–"}</td><td><b>{num(last?.competencyScore)}</b></td>
              <td><Bar value={idp.pct} /><span className="xs muted">{idp.pct}%</span></td><td><Bar value={lp} tone="green" /><span className="xs muted">{lp}%</span></td></tr>
          );
        })}</tbody></table></div> : <Empty title={t("ไม่พบสมาชิก", "No members")} />}
      <p className="xs muted mt12">{t("แสดงทุกคนในสายบังคับบัญชาของคุณ (รวมลูกทีมของหัวหน้าทีมย่อย)", "Shows everyone in your reporting line, including reports of your team leads.")} <Link href="/team/competency" className="link">Heatmap →</Link></p>
    </Card>
  );
}
