import { eq } from "drizzle-orm";
import { db, schema } from "@/db";
import { getLang, requireRole } from "@/lib/session";
import { tr } from "@/lib/i18n";
import { setManager } from "../../actions";
import { Card, PageHead, Avatar, fullName, Badge } from "@/components/ui";
import { Submit } from "@/components/client";
import { levelLabel } from "@/lib/constants";

type U = typeof schema.users.$inferSelect;
export default async function Org() {
  await requireRole("ADMIN");
  const lang = await getLang();
  const t = tr(lang);
  const users = await db.query.users.findMany({ where: eq(schema.users.active, true), orderBy: (u, { asc }) => [asc(u.firstName)] });
  const kids = (id: string | null) => users.filter((u) => u.managerId === id && u.role !== "ADMIN");
  const roots = users.filter((u) => !u.managerId && u.role !== "ADMIN");
  const Node = ({ u, depth }: { u: U; depth: number }) => (
    <>
      <div className="row" style={{ paddingLeft: depth * 28, padding: "6px 0 6px " + depth * 28 + "px", borderBottom: "1px dashed var(--line)" }}>
        <Avatar name={fullName(u)} size="sm" />
        <div className="grow"><b className="small">{fullName(u)}</b> <span className="xs muted">EMP{u.employeeCode} · {u.position} · {levelLabel(u.level)}</span><div className="xs muted">{u.division}</div></div>
        {kids(u.id).length > 0 && <Badge tone="green">{kids(u.id).length} {t("ลูกทีม", "reports")}</Badge>}
        <form action={setManager} className="row" style={{ gap: 4 }}>
          <input type="hidden" name="id" value={u.id} />
          <select name="managerId" className="select sm" defaultValue={u.managerId ?? ""} style={{ maxWidth: 220 }}>
            <option value="">— {t("ไม่มีหัวหน้า", "No manager")} —</option>
            {users.filter((m) => m.id !== u.id).map((m) => <option key={m.id} value={m.id}>{fullName(m)}</option>)}
          </select>
          <Submit className="btn btn-outline btn-sm">{t("บันทึก", "Save")}</Submit>
        </form>
      </div>
      {kids(u.id).map((k) => <Node key={k.id} u={k} depth={depth + 1} />)}
    </>
  );
  return (
    <>
      <PageHead crumbs={[{ label: t("ผู้ใช้และองค์กร", "User & Organization"), href: "/admin/users" }, { label: "Org" }]} title={t("โครงสร้างองค์กรและสายบังคับบัญชา", "Organization Structure & Manager Mapping")}
        sub={t("หัวหน้าจะเห็นและประเมินได้เฉพาะลูกทีมในสายของตน — ข้อมูลตั้งต้นอนุมานจาก Division ในไฟล์ Excel (ไฟล์ไม่มีคอลัมน์ Report to)", "Managers can only see and evaluate their reporting line — initial mapping was inferred from Division because the Excel file has no 'Report to' column.")} />
      <Card>{roots.map((r) => <Node key={r.id} u={r} depth={0} />)}</Card>
    </>
  );
}
