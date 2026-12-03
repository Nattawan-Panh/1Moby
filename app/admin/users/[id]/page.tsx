import { notFound } from "next/navigation";
import { desc, eq } from "drizzle-orm";
import { db, schema } from "@/db";
import { getLang, requireRole } from "@/lib/session";
import { tr, relTime } from "@/lib/i18n";
import { Card, PageHead, fullName, StatusBadge, num, Badge } from "@/components/ui";
import { UserForm } from "@/components/user-form";

export default async function EditUser({ params }: { params: Promise<{ id: string }> }) {
  await requireRole("ADMIN");
  const lang = await getLang();
  const t = tr(lang);
  const { id } = await params;
  const isNew = id === "new";
  const user = isNew ? undefined : await db.query.users.findFirst({ where: eq(schema.users.id, id) });
  if (!isNew && !user) notFound();
  const all = await db.query.users.findMany({ where: eq(schema.users.active, true), orderBy: (u, { asc }) => [asc(u.firstName)] });
  const tracks = await db.query.functionalTracks.findMany();
  const assessments = user ? await db.query.assessments.findMany({ where: eq(schema.assessments.employeeId, user.id), with: { cycle: true } }) : [];
  const logs = user ? await db.query.activityLogs.findMany({ where: eq(schema.activityLogs.userId, user.id), orderBy: [desc(schema.activityLogs.createdAt)], limit: 8 }) : [];
  return (
    <>
      <PageHead crumbs={[{ label: t("ผู้ใช้และองค์กร", "User & Organization"), href: "/admin/users" }, { label: isNew ? t("เพิ่มผู้ใช้", "Add user") : fullName(user!) }]} title={isNew ? t("เพิ่มผู้ใช้", "Add User") : fullName(user!)} sub={user?.email} />
      <div className={isNew ? "" : "grid g-main"}>
        <Card title={t("ข้อมูลผู้ใช้", "User details")}><UserForm user={user} lang={lang} tracks={tracks} managers={all.map((u) => ({ id: u.id, name: `${fullName(u)} (${u.employeeCode})` }))} /></Card>
        {!isNew && (
          <div className="stack">
            <Card title={t("การประเมิน", "Assessments")}>{assessments.map((a) => <div key={a.id} className="row between small" style={{ marginBottom: 6 }}><span>{a.cycle.name}</span><span><StatusBadge status={a.status} lang={lang} /> {num(a.finalScore)}</span></div>)}{!assessments.length && <span className="muted small">–</span>}</Card>
            <Card title={t("กิจกรรมล่าสุด", "Recent activity")}>{logs.map((l) => <div key={l.id} className="row between xs" style={{ marginBottom: 6 }}><span><Badge tone="gray">{l.module}</Badge> {l.action}</span><span className="muted">{relTime(l.createdAt, lang)}</span></div>)}{!logs.length && <span className="muted small">–</span>}</Card>
          </div>
        )}
      </div>
    </>
  );
}
