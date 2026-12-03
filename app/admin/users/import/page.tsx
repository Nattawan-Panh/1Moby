import { eq } from "drizzle-orm";
import { FileSpreadsheet, Link2, Info } from "lucide-react";
import { db, schema } from "@/db";
import { getLang, requireRole } from "@/lib/session";
import { tr } from "@/lib/i18n";
import { importUsersFile, importUsersSheet } from "../../actions";
import { Card, PageHead } from "@/components/ui";
import { Submit } from "@/components/client";

export default async function ImportUsers() {
  await requireRole("ADMIN");
  const lang = await getLang();
  const t = tr(lang);
  const saved = (await db.query.systemSettings.findFirst({ where: eq(schema.systemSettings.key, "import.googleSheetUrl") }))?.value as string | undefined;
  return (
    <>
      <PageHead crumbs={[{ label: t("ผู้ใช้และองค์กร", "User & Organization"), href: "/admin/users" }, { label: "Import" }]} title={t("นำเข้ารายชื่อพนักงาน", "Import Employees")} sub={t("รองรับไฟล์ Excel (.xlsx) / CSV และลิงก์ Google Sheet", "Supports Excel (.xlsx) / CSV and Google Sheet links")} />
      <div className="alert alert-info"><Info /> {t("คอลัมน์ที่ใช้: Employee_ID (3–4 หลัก), คำนำหน้า, ชื่อ, นามสกุล, ชื่อเล่น, Position, Role/Level, Business Unit, Department, Division, Report to (รหัสหัวหน้า), Email, Remark — ระบบอัปเดตตามรหัสพนักงาน (ไม่สร้างซ้ำ)", "Columns: Employee_ID (3–4 digits), prefix, first/last name, nickname, Position, Role/Level, Business Unit, Department, Division, Report to (manager ID), Email, Remark — rows are upserted by Employee ID.")}</div>
      <div className="grid g2">
        <Card title={<b className="row" style={{ gap: 6 }}><FileSpreadsheet size={17} color="var(--green)" /> Excel / CSV</b>}>
          <form action={importUsersFile} className="form">
            <input className="input" type="file" name="file" accept=".xlsx,.csv" required />
            <p className="xs muted">{t("ใช้รูปแบบเดียวกับไฟล์ Mock_Data__1Moby.xlsx (sheet Namelist) หรือไฟล์ที่ Export จากระบบ", "Same format as Mock_Data__1Moby.xlsx (Namelist sheet) or the system export")}</p>
            <div className="row"><Submit>{t("นำเข้า", "Import")}</Submit><a href="/api/export?type=users" className="btn btn-outline">{t("ดาวน์โหลดไฟล์ตัวอย่าง (Export ปัจจุบัน)", "Download template (current export)")}</a></div>
          </form>
        </Card>
        <Card title={<b className="row" style={{ gap: 6 }}><Link2 size={17} color="var(--primary)" /> Google Sheet</b>}>
          <form action={importUsersSheet} className="form">
            <input className="input" name="url" type="url" defaultValue={saved ?? ""} placeholder="https://docs.google.com/spreadsheets/d/…/edit#gid=0" required />
            <p className="xs muted">{t("ตั้งค่าแชร์เป็น 'Anyone with the link can view' — ระบบจะจำลิงก์ไว้เพื่อซิงก์ครั้งถัดไป", "Share as 'Anyone with the link can view' — the link is remembered for the next sync")}</p>
            <Submit>{t("ซิงก์จาก Google Sheet", "Sync from Google Sheet")}</Submit>
          </form>
        </Card>
      </div>
    </>
  );
}
