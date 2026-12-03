import { saveUser } from "@/app/admin/actions";
import { Submit } from "./client";
import { LEVELS } from "@/lib/constants";
import type { Lang } from "@/lib/session";

type U = { id: string; employeeCode: string; prefix: string | null; firstName: string; lastName: string; nickname: string | null; email: string; position: string; level: string; role: string; businessUnit: string | null; department: string; division: string | null; managerId: string | null; functionalTrackId: string | null; active: boolean; remark: string | null };

export function UserForm({ user, managers, tracks, lang }: { user?: U; managers: { id: string; name: string }[]; tracks: { id: string; name: string }[]; lang: Lang }) {
  const t = (th: string, en: string) => (lang === "th" ? th : en);
  const f = (label: string, name: keyof U | "password", props: React.InputHTMLAttributes<HTMLInputElement> = {}) => (
    <div className="field"><label>{label}</label><input className="input" name={name} defaultValue={name === "password" ? "" : String(user?.[name as keyof U] ?? "")} {...props} /></div>
  );
  return (
    <form action={saveUser} className="form">
      {user && <input type="hidden" name="id" value={user.id} />}
      <div className="grid g3">
        {f(t("รหัสพนักงาน (3–4 หลัก)", "Employee ID (3–4 digits)"), "employeeCode", { required: true, pattern: "\\d{3,4}", inputMode: "numeric", maxLength: 4 })}
        {f(t("คำนำหน้า", "Prefix"), "prefix")}
        {f(t("ชื่อเล่น", "Nickname"), "nickname")}
        {f(t("ชื่อ", "First name"), "firstName", { required: true })}
        {f(t("นามสกุล", "Last name"), "lastName", { required: true })}
        {f(t("อีเมลบริษัท", "Company e-mail"), "email", { required: true, type: "email" })}
        {f(t("ตำแหน่ง", "Position"), "position", { required: true })}
        <div className="field"><label>Level</label><select className="select" name="level" defaultValue={user?.level ?? "EXECUTIVE"}>{LEVELS.map((l) => <option key={l.code} value={l.code}>{l.en}</option>)}</select></div>
        <div className="field"><label>{t("บทบาทในระบบ", "System role")}</label><select className="select" name="role" defaultValue={user?.role ?? "EMPLOYEE"}><option value="EMPLOYEE">Employee</option><option value="MANAGER">Manager</option><option value="ADMIN">Admin</option></select></div>
        {f("Business Unit", "businessUnit")}
        {f("Department", "department", { required: true })}
        {f("Division", "division")}
        <div className="field"><label>{t("รายงานต่อ (Report to)", "Report to")}</label><select className="select" name="managerId" defaultValue={user?.managerId ?? ""}><option value="">—</option>{managers.filter((m) => m.id !== user?.id).map((m) => <option key={m.id} value={m.id}>{m.name}</option>)}</select></div>
        <div className="field"><label>Functional track</label><select className="select" name="functionalTrackId" defaultValue={user?.functionalTrackId ?? tracks[0]?.id ?? ""}><option value="">—</option>{tracks.map((x) => <option key={x.id} value={x.id}>{x.name}</option>)}</select></div>
        {f(t("รหัสผ่าน (เว้นว่าง = ใช้ SSO)", "Password (blank = SSO only)"), "password", { type: "password", autoComplete: "new-password" })}
      </div>
      {f("Remark", "remark")}
      <label className="check"><input type="checkbox" name="active" defaultChecked={user?.active ?? true} /> Active</label>
      <div className="row end"><Submit>{t("บันทึก", "Save")}</Submit></div>
    </form>
  );
}
