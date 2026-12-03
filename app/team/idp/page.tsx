import Link from "next/link";
import { getLang, requireRole } from "@/lib/session";
import { tr } from "@/lib/i18n";
import { teamData, idpProgress } from "@/lib/team";
import { reviewEvidence } from "../actions";
import { Card, Kpi, Person, Bar, Empty, fullName, fmtDate, Badge } from "@/components/ui";
import { Submit } from "@/components/client";

export default async function TeamIdp() {
  const me = await requireRole("MANAGER", "ADMIN");
  const lang = await getLang();
  const t = tr(lang);
  const d = await teamData(me);
  const pending = d.idps.flatMap((i) => i.goals.flatMap((g) => g.activities.flatMap((a) => a.evidence.filter((e) => e.status === "PENDING").map((e) => ({ e, a, g, userId: i.userId })))));
  const allGoals = d.idps.flatMap((i) => i.goals);
  const overdue = allGoals.filter((g) => g.status !== "COMPLETED" && g.dueDate < new Date()).length;
  const avg = d.members.length ? Math.round(d.members.reduce((a, m) => a + idpProgress(d.idps, m.id).pct, 0) / d.members.length) : 0;
  const name = (id: string) => { const m = d.members.find((x) => x.id === id); return m ? fullName(m) : "–"; };
  return (
    <>
      <div className="grid g4">
        <Kpi label="Active IDP" value={d.idps.length} hint={t(`จาก ${d.members.length} คน`, `of ${d.members.length} people`)} />
        <Kpi label={t("ความคืบหน้าเฉลี่ย", "Average progress")} value={`${avg}%`} bar={avg} />
        <Kpi label={t("หลักฐานรอตรวจ", "Evidence to review")} value={pending.length} tone="purple" />
        <Kpi label={t("เป้าหมายเกินกำหนด", "Overdue goals")} value={overdue} tone="red" />
      </div>
      {pending.length > 0 && (
        <Card title={t("หลักฐานรอตรวจ", "Evidence awaiting review")}>
          <table className="t"><thead><tr><th>{t("พนักงาน", "Employee")}</th><th>{t("กิจกรรม", "Activity")}</th><th>{t("ไฟล์/ลิงก์", "File / link")}</th><th>{t("ส่งเมื่อ", "Submitted")}</th><th style={{ width: 330 }} /></tr></thead>
            <tbody>{pending.map(({ e, a, g, userId }) => (
              <tr key={e.id}><td><b>{name(userId)}</b></td><td><b className="small">{a.title}</b><div className="xs muted">{g.title}</div>{e.note && <div className="xs">“{e.note}”</div>}</td>
                <td>{e.fileId ? <a className="link" href={`/api/files/${e.fileId}`} target="_blank">{t("เปิดไฟล์", "Open file")}</a> : <a className="link" href={e.url!} target="_blank">{t("เปิดลิงก์", "Open link")}</a>}</td><td className="small">{fmtDate(e.createdAt, lang)}</td>
                <td><form action={reviewEvidence} className="row"><input type="hidden" name="evidenceId" value={e.id} /><input type="hidden" name="return" value="/team/idp" />
                  <input className="input sm" name="note" placeholder={t("ความเห็น", "Note")} style={{ width: 120 }} />
                  <Submit name="decision" value="approve" className="btn btn-success btn-sm">{t("อนุมัติ", "Approve")}</Submit>
                  <Submit name="decision" value="reject" className="btn btn-danger btn-sm">{t("ส่งกลับ", "Return")}</Submit></form></td></tr>
            ))}</tbody></table>
        </Card>
      )}
      <Card title={t("IDP ของลูกทีม", "Team members' IDP")}>
        {d.members.length ? <table className="t"><thead><tr><th>{t("พนักงาน", "Employee")}</th><th>{t("กำลังพัฒนา", "Currently developing")}</th><th className="center">{t("เป้าหมาย", "Goals")}</th><th style={{ width: 180 }}>{t("ความคืบหน้า", "Progress")}</th><th /></tr></thead>
          <tbody>{d.members.map((m) => { const p = idpProgress(d.idps, m.id); const goals = d.idps.filter((i) => i.userId === m.id).flatMap((i) => i.goals); return (
            <tr key={m.id}><td><Person name={fullName(m)} sub={m.position} /></td>
              <td><div className="row wrap">{goals.filter((g) => g.status !== "COMPLETED").slice(0, 3).map((g) => <Badge key={g.id} tone="blue">{g.competency?.nameEn ?? g.title}</Badge>)}{goals.length > 3 && <span className="xs muted">+{goals.length - 3}</span>}{!goals.length && <span className="muted xs">{t("ยังไม่มี IDP", "No IDP")}</span>}</div></td>
              <td className="center">{goals.filter((g) => g.status === "COMPLETED").length}/{goals.length}</td><td><Bar value={p.pct} /><span className="xs muted">{p.pct}%</span></td>
              <td className="right"><Link href={`/team/idp/${m.id}`} className="btn btn-outline btn-sm">{t("ดู / ตั้งเป้าหมาย", "View / Set goal")}</Link></td></tr>
          ); })}</tbody></table> : <Empty title={t("ไม่มีสมาชิก", "No members")} />}
      </Card>
    </>
  );
}
