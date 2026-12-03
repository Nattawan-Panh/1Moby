import { eq } from "drizzle-orm";
import { Check, X } from "lucide-react";
import { db, schema } from "@/db";
import { getLang, requireRole } from "@/lib/session";
import { tr } from "@/lib/i18n";
import { setRole } from "../actions";
import { Card, Person, fullName } from "@/components/ui";
import { Submit } from "@/components/client";

const MATRIX: [string, string, boolean, boolean, boolean][] = [
  ["ประเมินตนเอง / ดูผลของตนเอง", "Self-assess & view own results", true, true, true],
  ["ดูผลประเมินของเพื่อนร่วมทีม", "View peers' results", false, false, true],
  ["ประเมินลูกทีม / ตั้ง KPI", "Evaluate reports / set KPIs", false, true, true],
  ["ดู Heatmap / IDP / การเรียนของทีม", "Team heatmap / IDP / learning", false, true, true],
  ["ตรวจหลักฐาน IDP และตั้งเป้าหมายให้ลูกทีม", "Review evidence & set goals for reports", false, true, true],
  ["ลงทะเบียนเรียนเอง / แลกรางวัล", "Self-enroll courses / redeem rewards", true, true, true],
  ["ตั้งค่า Competency Framework / Expected Level / Weighting", "Configure framework / expected level / weighting", false, false, true],
  ["สร้างรอบประเมินและมอบหมาย", "Create & assign assessment cycles", false, false, true],
  ["จัดการผู้ใช้ บทบาท นำเข้า/ส่งออก", "Manage users, roles, import/export", false, false, true],
  ["จัดการคอร์ส ข้อสอบ ภารกิจ แต้ม รางวัล", "Manage courses, tests, missions, points, rewards", false, false, true],
  ["รายงานทั้งบริษัท / Activity Log / Audit Trail", "Company reports / activity log / audit trail", false, false, true],
];

export default async function Roles() {
  const me = await requireRole("ADMIN");
  const lang = await getLang();
  const t = tr(lang);
  const users = await db.query.users.findMany({ where: eq(schema.users.active, true), orderBy: (u, { asc }) => [asc(u.role), asc(u.firstName)] });
  return (
    <div className="grid g-60">
      <Card title={t("สิทธิ์ตามบทบาท (Role-based Access Control)", "Permissions by role (RBAC)")} sub={t("ผู้ใช้ไม่สามารถเลือกบทบาทเองได้ — Admin เป็นผู้กำหนด และหัวหน้าเห็นเฉพาะลูกทีมในสายบังคับบัญชา", "Users cannot choose their own role — Admin assigns it, and managers only see their reporting line.")}>
        <table className="t"><thead><tr><th>{t("สิทธิ์", "Permission")}</th><th className="center">Employee</th><th className="center">Manager</th><th className="center">Admin</th></tr></thead>
          <tbody>{MATRIX.map(([th, en, e, m, a]) => <tr key={en}><td className="small">{lang === "th" ? th : en}</td>{[e, m, a].map((v, i) => <td key={i} className="center">{v ? <Check size={16} color="var(--green)" /> : <X size={16} color="#c3cad6" />}</td>)}</tr>)}</tbody></table>
      </Card>
      <Card title={t("กำหนดบทบาทผู้ใช้", "Assign roles")}>
        <table className="t"><tbody>{users.map((u) => (
          <tr key={u.id}><td><Person name={fullName(u)} sub={u.position} /></td>
            <td><form action={setRole} className="row" style={{ gap: 4 }}><input type="hidden" name="id" value={u.id} />
              <select name="role" className="select sm" defaultValue={u.role} disabled={u.id === me.id}><option value="EMPLOYEE">Employee</option><option value="MANAGER">Manager</option><option value="ADMIN">Admin</option></select>
              {u.id !== me.id && <Submit className="btn btn-outline btn-sm">{t("บันทึก", "Save")}</Submit>}</form></td></tr>
        ))}</tbody></table>
      </Card>
    </div>
  );
}
