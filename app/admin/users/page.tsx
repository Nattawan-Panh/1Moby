import Link from "next/link";
import { and, eq, ilike, or, sql, type SQL } from "drizzle-orm";
import { Users, Building2, ShieldCheck, Globe, Lock, UserPlus, Upload, Download, GitBranch } from "lucide-react";
import { db, schema } from "@/db";
import type { Role } from "@/db/schema";
import { getLang, requireRole } from "@/lib/session";
import { tr, relTime } from "@/lib/i18n";
import { toggleUser } from "../actions";
import { Card, Kpi, Person, Badge, Empty, fullName } from "@/components/ui";
import { Donut } from "@/components/charts";
import { AutoSelect, Submit } from "@/components/client";
import { levelLabel } from "@/lib/constants";

const PAGE = 15;
export default async function AdminUsers({ searchParams }: { searchParams: Promise<{ q?: string; dept?: string; role?: string; status?: string; page?: string }> }) {
  await requireRole("ADMIN");
  const lang = await getLang();
  const t = tr(lang);
  const sp = await searchParams;
  const page = Math.max(1, Number(sp.page) || 1);
  const all = await db.query.users.findMany();
  const conds: SQL[] = [];
  if (sp.q) conds.push(or(ilike(schema.users.firstName, `%${sp.q}%`), ilike(schema.users.lastName, `%${sp.q}%`), ilike(schema.users.email, `%${sp.q}%`), ilike(schema.users.employeeCode, `%${sp.q}%`))!);
  if (sp.dept) conds.push(eq(schema.users.department, sp.dept));
  if (sp.role) conds.push(eq(schema.users.role, sp.role as Role));
  if (sp.status) conds.push(eq(schema.users.active, sp.status === "active"));
  const where = conds.length ? and(...conds) : undefined;
  const [{ total }] = await db.select({ total: sql<number>`count(*)` }).from(schema.users).where(where);
  const list = await db.query.users.findMany({ where, with: { manager: true }, orderBy: (u, { asc }) => [asc(u.department), asc(u.employeeCode)], limit: PAGE, offset: (page - 1) * PAGE });
  const pages = Math.max(1, Math.ceil(Number(total) / PAGE));
  const byRole = (r: Role) => all.filter((u) => u.role === r && u.active).length;
  const depts = [...new Set(all.map((u) => u.department))];
  const qs = (p: number) => `/admin/users?${new URLSearchParams({ ...Object.fromEntries(Object.entries(sp).filter(([, v]) => v)), page: String(p) })}`;
  const activeN = all.filter((u) => u.active).length;
  return (
    <>
      <div className="row end">
        <Link href="/admin/users/org" className="btn btn-outline"><GitBranch /> {t("โครงสร้าง / Manager Mapping", "Org & Manager Mapping")}</Link>
        <Link href="/admin/users/import" className="btn btn-outline"><Upload /> {t("นำเข้า Excel / Google Sheet", "Import Excel / Google Sheet")}</Link>
        <a href="/api/export?type=users" className="btn btn-outline"><Download /> Export Excel</a>
        <Link href="/admin/users/new" className="btn btn-primary"><UserPlus /> {t("เพิ่มผู้ใช้", "Add User")}</Link>
      </div>
      <div className="grid g5">
        <Kpi label={t("ผู้ใช้ทั้งหมด", "Total Users")} value={all.length} icon={<Users />} tone="purple" />
        <Kpi label={t("หน่วยงาน", "Organizations")} value={new Set(all.map((u) => u.division ?? u.department)).size} hint={`${depts.length} ${t("แผนก", "departments")}`} icon={<Building2 />} tone="green" />
        <Kpi label={t("บทบาท", "Roles")} value={3} hint="Employee / Manager / Admin" icon={<ShieldCheck />} tone="orange" />
        <Kpi label={t("ใช้งานอยู่", "Active Users")} value={activeN} hint={`${Math.round((activeN / Math.max(1, all.length)) * 100)}%`} icon={<Globe />} />
        <Kpi label={t("ปิดใช้งาน", "Inactive Users")} value={all.length - activeN} icon={<Lock />} tone="red" />
      </div>
      <Card title={t("สรุปผู้ใช้ตามบทบาท", "User Summary by Role")} action={<Link href="/admin/roles" className="link">{t("จัดการบทบาท", "View role management")} →</Link>}>
        <div className="row" style={{ gap: 40 }}>
          <Donut data={[{ value: byRole("EMPLOYEE"), color: "#006BFF" }, { value: byRole("MANAGER"), color: "#16A34A" }, { value: byRole("ADMIN"), color: "#7C3AED" }]} label={String(activeN)} sub={t("ผู้ใช้", "Total Users")} />
          <div className="grow stack">{([["Employee", byRole("EMPLOYEE"), "#006BFF"], ["Manager", byRole("MANAGER"), "#16A34A"], ["Admin", byRole("ADMIN"), "#7C3AED"]] as const).map(([l, n, c]) => (
            <div key={l}><div className="row between small"><b className="row"><i style={{ width: 10, height: 10, borderRadius: 3, background: c, display: "inline-block" }} /> {l}</b><span><b>{n}</b> <span className="muted">{Math.round((n / Math.max(1, activeN)) * 100)}%</span></span></div>
              <div className="bar mt8"><i style={{ width: `${(n / Math.max(1, activeN)) * 100}%`, background: c }} /></div></div>
          ))}</div>
        </div>
      </Card>
      <Card title={t("จัดการผู้ใช้", "User Management")} action={<span className="pill">{Number(total)} {t("คน", "users")}</span>}>
        <form className="filters" style={{ marginBottom: 12 }}>
          <input className="input sm" name="q" defaultValue={sp.q} placeholder={t("ค้นหาชื่อ อีเมล หรือรหัสพนักงาน", "Search by name, email, or employee ID")} style={{ width: 280 }} />
          <AutoSelect name="dept" value={sp.dept ?? ""} options={[{ value: "", label: t("ทุกหน่วยงาน", "All Organizations") }, ...depts.map((d) => ({ value: d, label: d }))]} />
          <AutoSelect name="role" value={sp.role ?? ""} options={[{ value: "", label: t("ทุกบทบาท", "All Roles") }, { value: "EMPLOYEE", label: "Employee" }, { value: "MANAGER", label: "Manager" }, { value: "ADMIN", label: "Admin" }]} />
          <AutoSelect name="status" value={sp.status ?? ""} options={[{ value: "", label: t("ทุกสถานะ", "All Status") }, { value: "active", label: "Active" }, { value: "inactive", label: "Inactive" }]} />
          <button className="btn btn-outline btn-sm">{t("ค้นหา", "Search")}</button>
        </form>
        {list.length ? <div className="table-wrap"><table className="t">
          <thead><tr><th>{t("ผู้ใช้", "User")}</th><th>{t("รหัส", "Employee ID")}</th><th>{t("หน่วยงาน", "Organization")}</th><th>{t("ระดับ", "Level")}</th><th>{t("บทบาท", "Role")}</th><th>{t("หัวหน้า", "Reports to")}</th><th>{t("สถานะ", "Status")}</th><th>{t("เข้าระบบล่าสุด", "Last Login")}</th><th>{t("จัดการ", "Actions")}</th></tr></thead>
          <tbody>{list.map((u) => (
            <tr key={u.id}><td><Person name={fullName(u)} sub={u.email} href={`/admin/users/${u.id}`} /></td><td>EMP{u.employeeCode}</td>
              <td><b className="small">{u.department}</b><div className="xs muted">{u.division}</div></td><td className="small">{levelLabel(u.level)}</td>
              <td><Badge tone={u.role === "ADMIN" ? "purple" : u.role === "MANAGER" ? "green" : "blue"}>{u.role}</Badge></td><td className="small">{u.manager ? fullName(u.manager) : "–"}</td>
              <td><span className="small bold" style={{ color: u.active ? "var(--green)" : "var(--red)" }}>● {u.active ? "Active" : "Inactive"}</span></td>
              <td className="small muted">{u.lastLoginAt ? relTime(u.lastLoginAt, lang) : "–"}</td>
              <td><div className="row" style={{ gap: 4 }}><Link href={`/admin/users/${u.id}`} className="btn btn-outline btn-sm">{t("แก้ไข", "Edit")}</Link>
                <form action={toggleUser}><input type="hidden" name="id" value={u.id} /><Submit className="btn btn-outline btn-sm" confirm={u.active ? t("ปิดการใช้งานผู้ใช้นี้?", "Deactivate this user?") : undefined}>{u.active ? <Lock size={14} /> : "✓"}</Submit></form></div></td></tr>
          ))}</tbody></table></div> : <Empty title={t("ไม่พบผู้ใช้", "No users found")} />}
        <div className="row between mt12"><span className="small muted">{t(`แสดง ${(page - 1) * PAGE + 1}–${Math.min(page * PAGE, Number(total))} จาก ${total}`, `Showing ${(page - 1) * PAGE + 1} to ${Math.min(page * PAGE, Number(total))} of ${total} users`)}</span>
          <div className="row" style={{ gap: 4 }}>{Array.from({ length: pages }, (_, i) => i + 1).map((p) => <Link key={p} href={qs(p)} className={`btn btn-sm ${p === page ? "btn-primary" : "btn-outline"}`}>{p}</Link>)}</div></div>
      </Card>
    </>
  );
}
