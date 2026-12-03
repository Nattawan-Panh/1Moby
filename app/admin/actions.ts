"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { and, eq, inArray, sql } from "drizzle-orm";
import bcrypt from "bcryptjs";
import { db, schema } from "@/db";
import type { JobLevel, Role } from "@/db/schema";
import { requireRole } from "@/lib/session";
import { ensureAssessment } from "@/lib/services/assessment";
import { notify } from "@/lib/services/notify";
import { generateIdpFromGaps } from "@/lib/services/recommend";
import { audit, logActivity } from "@/lib/services/log";
import { parseEmployeeRows, parseWorkbook } from "@/db/import-excel";
import { ALLOWED_DOMAIN } from "@/lib/constants";
import { awardPoints } from "@/lib/services/gamification";

const back = (path: string, msg: string, kind: "ok" | "err" = "ok"): never =>
  redirect(`${path}${path.includes("?") ? "&" : "?"}${kind}=${encodeURIComponent(msg)}`);
const str = (fd: FormData, k: string) => String(fd.get(k) ?? "").trim();
const opt = (fd: FormData, k: string) => str(fd, k) || null;
const date = (fd: FormData, k: string) => new Date(str(fd, k));

// ================= Users & organization =================
export async function saveUser(fd: FormData) {
  const admin = await requireRole("ADMIN");
  const id = opt(fd, "id");
  const code = str(fd, "employeeCode");
  if (!/^\d{3,4}$/.test(code)) back(id ? `/admin/users/${id}` : "/admin/users/new", "รหัสพนักงานต้องเป็นตัวเลข 3–4 หลัก / Employee ID must be 3–4 digits", "err");
  const email = str(fd, "email").toLowerCase();
  if (!email.endsWith(`@${ALLOWED_DOMAIN}`)) back(id ? `/admin/users/${id}` : "/admin/users/new", `อีเมลต้องเป็น @${ALLOWED_DOMAIN}`, "err");
  const vals = {
    employeeCode: code, prefix: opt(fd, "prefix"), firstName: str(fd, "firstName"), lastName: str(fd, "lastName"), nickname: opt(fd, "nickname"), email,
    position: str(fd, "position"), level: str(fd, "level") as JobLevel, role: str(fd, "role") as Role, department: str(fd, "department"), division: opt(fd, "division"),
    businessUnit: opt(fd, "businessUnit"), managerId: opt(fd, "managerId"), functionalTrackId: opt(fd, "functionalTrackId"), active: fd.get("active") === "on", remark: opt(fd, "remark"),
  };
  const dup = await db.query.users.findFirst({ where: sql`(${schema.users.employeeCode} = ${code} or ${schema.users.email} = ${email}) and ${schema.users.id} <> ${id ?? ""}` });
  if (dup) back(id ? `/admin/users/${id}` : "/admin/users/new", "รหัสพนักงานหรืออีเมลซ้ำ / Duplicate employee ID or e-mail", "err");
  const pw = str(fd, "password");
  if (id) {
    const before = await db.query.users.findFirst({ where: eq(schema.users.id, id) });
    await db.update(schema.users).set({ ...vals, ...(pw ? { passwordHash: await bcrypt.hash(pw, 10) } : {}) }).where(eq(schema.users.id, id));
    await audit(admin.id, "users", id, "UPDATE", { ...before, passwordHash: undefined }, vals);
  } else {
    const [u] = await db.insert(schema.users).values({ ...vals, passwordHash: pw ? await bcrypt.hash(pw, 10) : null }).returning();
    await audit(admin.id, "users", u.id, "CREATE", undefined, vals);
  }
  revalidatePath("/admin/users");
  back("/admin/users", "บันทึกผู้ใช้แล้ว / User saved");
}

export async function toggleUser(fd: FormData) {
  const admin = await requireRole("ADMIN");
  const u = await db.query.users.findFirst({ where: eq(schema.users.id, str(fd, "id")) });
  if (!u) back("/admin/users", "Not found", "err");
  await db.update(schema.users).set({ active: !u!.active }).where(eq(schema.users.id, u!.id));
  await audit(admin.id, "users", u!.id, "UPDATE", { active: u!.active }, { active: !u!.active });
  back("/admin/users", u!.active ? "ปิดการใช้งานแล้ว / Deactivated" : "เปิดใช้งานแล้ว / Activated");
}

export async function setRole(fd: FormData) {
  const admin = await requireRole("ADMIN");
  const id = str(fd, "id");
  const role = str(fd, "role") as Role;
  if (id === admin.id && role !== "ADMIN") back("/admin/roles", "ไม่สามารถลดสิทธิ์ตัวเองได้ / You cannot demote yourself", "err");
  const u = await db.query.users.findFirst({ where: eq(schema.users.id, id) });
  await db.update(schema.users).set({ role }).where(eq(schema.users.id, id));
  await audit(admin.id, "users.role", id, "UPDATE", { role: u?.role }, { role });
  back("/admin/roles", "อัปเดตบทบาทแล้ว / Role updated");
}

export async function setManager(fd: FormData) {
  const admin = await requireRole("ADMIN");
  const id = str(fd, "id");
  const managerId = opt(fd, "managerId");
  if (managerId === id) back("/admin/users/org", "ไม่สามารถเป็นหัวหน้าตัวเองได้", "err");
  // prevent cycles
  let cursor = managerId;
  for (let i = 0; cursor && i < 20; i++) {
    if (cursor === id) back("/admin/users/org", "การกำหนดนี้ทำให้เกิดวงวน / This creates a reporting loop", "err");
    cursor = (await db.query.users.findFirst({ where: eq(schema.users.id, cursor) }))?.managerId ?? null;
  }
  await db.update(schema.users).set({ managerId }).where(eq(schema.users.id, id));
  if (managerId) await db.update(schema.users).set({ role: "MANAGER" }).where(and(eq(schema.users.id, managerId), eq(schema.users.role, "EMPLOYEE")));
  await audit(admin.id, "users.manager", id, "UPDATE", undefined, { managerId });
  back("/admin/users/org", "อัปเดตสายบังคับบัญชาแล้ว / Reporting line updated");
}

type ImportRow = ReturnType<typeof parseEmployeeRows>[number];
async function upsertEmployees(rows: ImportRow[], adminId: string, source: string) {
  let created = 0, updated = 0;
  const se = await db.query.functionalTracks.findFirst({ where: eq(schema.functionalTracks.code, "SE") });
  for (const r of rows) {
    const email = r.email ?? `emp${r.employeeCode}@${ALLOWED_DOMAIN}`;
    const existing = await db.query.users.findFirst({ where: eq(schema.users.employeeCode, r.employeeCode) });
    const vals = { prefix: r.prefix, firstName: r.firstName, lastName: r.lastName, nickname: r.nickname, position: r.position, level: r.level, department: r.department, division: r.division, businessUnit: r.businessUnit, remark: r.remark };
    if (existing) { await db.update(schema.users).set(vals).where(eq(schema.users.id, existing.id)); updated++; }
    else { await db.insert(schema.users).values({ ...vals, employeeCode: r.employeeCode, email, functionalTrackId: se?.id ?? null }); created++; }
  }
  // "Report to" by employee ID when present
  for (const r of rows.filter((x) => x.reportTo && /^\d{3,4}$/.test(x.reportTo))) {
    const m = await db.query.users.findFirst({ where: eq(schema.users.employeeCode, r.reportTo!) });
    if (m) {
      await db.update(schema.users).set({ managerId: m.id }).where(eq(schema.users.employeeCode, r.employeeCode));
      await db.update(schema.users).set({ role: "MANAGER" }).where(and(eq(schema.users.id, m.id), eq(schema.users.role, "EMPLOYEE")));
    }
  }
  await audit(adminId, "users", null, "IMPORT", undefined, { source, created, updated });
  await logActivity(adminId, "USER", "IMPORT", `${source}: +${created} / ~${updated}`);
  return { created, updated };
}

export async function importUsersFile(fd: FormData) {
  const admin = await requireRole("ADMIN");
  const file = fd.get("file") as File | null;
  if (!file || !file.size) back("/admin/users/import", "กรุณาเลือกไฟล์ / Choose a file", "err");
  let rows: ImportRow[] = [];
  try {
    if (file!.name.toLowerCase().endsWith(".csv")) rows = parseEmployeeRows(parseCsv(await file!.text()));
    else rows = (await parseWorkbook(Buffer.from(await file!.arrayBuffer()))).employees;
  } catch (e) { back("/admin/users/import", `ไฟล์ไม่ถูกต้อง: ${(e as Error).message}`, "err"); }
  const r = await upsertEmployees(rows, admin.id, file!.name);
  back("/admin/users/import", `นำเข้าแล้ว: เพิ่ม ${r.created} / อัปเดต ${r.updated} คน`);
}

function parseCsv(text: string): string[][] {
  const out: string[][] = []; let row: string[] = []; let cur = ""; let q = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) { if (c === '"' && text[i + 1] === '"') { cur += '"'; i++; } else if (c === '"') q = false; else cur += c; }
    else if (c === '"') q = true; else if (c === ",") { row.push(cur); cur = ""; }
    else if (c === "\n" || c === "\r") { if (c === "\r" && text[i + 1] === "\n") i++; row.push(cur); out.push(row); row = []; cur = ""; }
    else cur += c;
  }
  if (cur || row.length) { row.push(cur); out.push(row); }
  return out;
}

export async function importUsersSheet(fd: FormData) {
  const admin = await requireRole("ADMIN");
  const url = str(fd, "url");
  const m = url.match(/docs\.google\.com\/spreadsheets\/d\/([\w-]+)/);
  if (!m) back("/admin/users/import", "ลิงก์ Google Sheet ไม่ถูกต้อง / Invalid Google Sheet link", "err");
  const gid = url.match(/[#&?]gid=(\d+)/)?.[1] ?? "0";
  let rows: ImportRow[] = [];
  try {
    const res = await fetch(`https://docs.google.com/spreadsheets/d/${m![1]}/export?format=csv&gid=${gid}`, { cache: "no-store" });
    if (!res.ok) throw new Error(`HTTP ${res.status} — แชร์ Sheet เป็น "Anyone with the link can view"`);
    rows = parseEmployeeRows(parseCsv(await res.text()));
  } catch (e) { back("/admin/users/import", `ดึงข้อมูลไม่สำเร็จ: ${(e as Error).message}`, "err"); }
  await db.insert(schema.systemSettings).values({ key: "import.googleSheetUrl", value: url }).onConflictDoUpdate({ target: schema.systemSettings.key, set: { value: url } });
  const r = await upsertEmployees(rows, admin.id, "Google Sheet");
  back("/admin/users/import", `ซิงก์จาก Google Sheet แล้ว: เพิ่ม ${r.created} / อัปเดต ${r.updated} คน`);
}

// ================= Competency framework =================
export async function saveCompetency(fd: FormData) {
  const admin = await requireRole("ADMIN");
  const id = opt(fd, "id");
  const vals = { code: str(fd, "code"), group: str(fd, "group") as "CORE" | "MANAGERIAL" | "FUNCTIONAL", nameEn: str(fd, "nameEn"), nameTh: str(fd, "nameTh") || str(fd, "nameEn"), definition: str(fd, "definition"), order: Number(fd.get("order")) || 0, active: fd.get("active") === "on", trackId: opt(fd, "trackId") };
  if (id) { await db.update(schema.competencies).set(vals).where(eq(schema.competencies.id, id)); await audit(admin.id, "competencies", id, "UPDATE", undefined, vals); back(`/admin/competency/${id}`, "บันทึกแล้ว / Saved"); }
  const [c] = await db.insert(schema.competencies).values(vals).returning();
  await audit(admin.id, "competencies", c.id, "CREATE", undefined, vals);
  back(`/admin/competency/${c.id}`, "สร้าง Competency แล้ว / Competency created");
}

export async function saveIndicators(fd: FormData) {
  const admin = await requireRole("ADMIN");
  const competencyId = str(fd, "competencyId");
  const ids = fd.getAll("bid").map(String);
  for (const id of ids) {
    if (fd.get(`del_${id}`) === "1") { await db.delete(schema.behavioralIndicators).where(eq(schema.behavioralIndicators.id, id)); continue; }
    await db.update(schema.behavioralIndicators).set({ subCompetency: opt(fd, `sub_${id}`), levelDescription: str(fd, `desc_${id}`), behaviors: str(fd, `beh_${id}`) }).where(eq(schema.behavioralIndicators.id, id));
  }
  if (str(fd, "newDesc")) await db.insert(schema.behavioralIndicators).values({ competencyId, score: Number(fd.get("newScore")) || 3, subCompetency: opt(fd, "newSub"), levelDescription: str(fd, "newDesc"), behaviors: str(fd, "newBeh") || "-" });
  await audit(admin.id, "behavioral_indicators", competencyId, "UPDATE");
  back(`/admin/competency/${competencyId}`, "บันทึก BI แล้ว / Indicators saved");
}

export async function saveExpectedLevels(fd: FormData) {
  const admin = await requireRole("ADMIN");
  const entries = [...fd.entries()].filter(([k]) => k.startsWith("e|"));
  for (const [k, v] of entries) {
    const [, competencyId, level] = k.split("|");
    const val = Number(v);
    if (!val) await db.delete(schema.expectedLevels).where(and(eq(schema.expectedLevels.competencyId, competencyId), eq(schema.expectedLevels.level, level as JobLevel)));
    else await db.insert(schema.expectedLevels).values({ competencyId, level: level as JobLevel, expected: Math.max(1, Math.min(4, val)) })
      .onConflictDoUpdate({ target: [schema.expectedLevels.competencyId, schema.expectedLevels.level], set: { expected: Math.max(1, Math.min(4, val)) } });
  }
  await audit(admin.id, "expected_levels", null, "UPDATE");
  back("/admin/competency?tab=expected", "บันทึกระดับคาดหวังแล้ว (มีผลกับรอบประเมินใหม่) / Saved — applies to new assessments");
}

export async function saveWeights(fd: FormData) {
  const admin = await requireRole("ADMIN");
  const levels = fd.getAll("level").map(String) as JobLevel[];
  for (const level of levels) {
    const v = (k: string) => Math.max(0, Number(fd.get(`${k}_${level}`)) || 0);
    if (v("kpi") + v("comp") !== 100) back("/admin/competency?tab=weights", `${level}: KPI + Competency ต้องรวม 100% / must total 100%`, "err");
    if (v("core") + v("mgr") + v("func") !== 100) back("/admin/competency?tab=weights", `${level}: Core + Managerial + Functional ต้องรวม 100%`, "err");
    await db.insert(schema.weightSettings).values({ level, kpiWeight: v("kpi"), competencyWeight: v("comp"), coreWeight: v("core"), managerialWeight: v("mgr"), functionalWeight: v("func") })
      .onConflictDoUpdate({ target: schema.weightSettings.level, set: { kpiWeight: v("kpi"), competencyWeight: v("comp"), coreWeight: v("core"), managerialWeight: v("mgr"), functionalWeight: v("func") } });
  }
  await audit(admin.id, "weight_settings", null, "UPDATE");
  back("/admin/competency?tab=weights", "บันทึกน้ำหนักคะแนนแล้ว / Weighting saved");
}

// ================= Assessment cycles =================
export async function saveCycle(fd: FormData) {
  const admin = await requireRole("ADMIN");
  const id = opt(fd, "id");
  const vals = { name: str(fd, "name"), description: opt(fd, "description"), startDate: date(fd, "startDate"), endDate: date(fd, "endDate"), selfDueDate: date(fd, "selfDueDate"), managerDueDate: date(fd, "managerDueDate") };
  if (!(vals.endDate > vals.startDate) || vals.selfDueDate > vals.managerDueDate) back(id ? `/admin/cycles/${id}` : "/admin/cycles/new", "ตรวจสอบวันที่ (เริ่ม < กำหนดส่งตนเอง ≤ กำหนดหัวหน้า ≤ สิ้นสุด)", "err");
  if (id) { await db.update(schema.cycles).set(vals).where(eq(schema.cycles.id, id)); await audit(admin.id, "assessment_cycles", id, "UPDATE", undefined, vals); back(`/admin/cycles/${id}`, "บันทึกแล้ว / Saved"); }
  const [c] = await db.insert(schema.cycles).values(vals).returning();
  await audit(admin.id, "assessment_cycles", c.id, "CREATE", undefined, vals);
  back(`/admin/cycles/${c.id}`, "สร้างรอบประเมินแล้ว — มอบหมายผู้ถูกประเมินได้เลย / Cycle created");
}

export async function assignCycle(fd: FormData) {
  const admin = await requireRole("ADMIN");
  const cycleId = str(fd, "cycleId");
  const cycle = await db.query.cycles.findFirst({ where: eq(schema.cycles.id, cycleId) });
  if (!cycle) back("/admin/cycles", "Not found", "err");
  const scope = str(fd, "scope");
  const conds = [eq(schema.users.active, true), inArray(schema.users.role, ["EMPLOYEE", "MANAGER"])];
  if (scope === "dept") conds.push(eq(schema.users.department, str(fd, "department")));
  if (scope === "level") conds.push(eq(schema.users.level, str(fd, "level") as JobLevel));
  let users = await db.query.users.findMany({ where: and(...conds) });
  if (scope === "pick") { const ids = new Set(fd.getAll("userIds").map(String)); users = users.filter((u) => ids.has(u.id)); }
  let n = 0;
  for (const u of users) {
    const existed = await db.query.assessments.findFirst({ where: and(eq(schema.assessments.cycleId, cycleId), eq(schema.assessments.employeeId, u.id)) });
    if (!existed) { await ensureAssessment(cycleId, u.id); n++; }
  }
  if (fd.get("activate") === "on" && cycle!.status === "DRAFT") await db.update(schema.cycles).set({ status: "ACTIVE" }).where(eq(schema.cycles.id, cycleId));
  if (fd.get("notify") === "on" && n) await notify(users.map((u) => u.id), "ASSESSMENT_ASSIGNED", { cycle: cycle!.name, due: cycle!.selfDueDate.toLocaleDateString("th-TH") }, "/me/assessment");
  await audit(admin.id, "assessments", cycleId, "CREATE", undefined, { assigned: n, scope });
  back(`/admin/cycles/${cycleId}`, `มอบหมายแล้ว ${n} คน / Assigned ${n} people`);
}

export async function setCycleStatus(fd: FormData) {
  const admin = await requireRole("ADMIN");
  const id = str(fd, "id");
  const status = str(fd, "status") as "DRAFT" | "ACTIVE" | "CLOSED";
  if (status === "ACTIVE") await db.update(schema.cycles).set({ status: "CLOSED" }).where(and(eq(schema.cycles.status, "ACTIVE"), sql`${schema.cycles.id} <> ${id}`));
  await db.update(schema.cycles).set({ status }).where(eq(schema.cycles.id, id));
  await audit(admin.id, "assessment_cycles", id, "UPDATE", undefined, { status });
  back(`/admin/cycles/${id}`, `สถานะ: ${status}`);
}

export async function sendCycleReminders(fd: FormData) {
  await requireRole("ADMIN");
  const id = str(fd, "id");
  const cycle = await db.query.cycles.findFirst({ where: eq(schema.cycles.id, id) });
  const list = await db.query.assessments.findMany({ where: eq(schema.assessments.cycleId, id) });
  const days = (d: Date) => Math.max(0, Math.ceil((d.getTime() - Date.now()) / 86400000));
  const selfPending = list.filter((a) => ["NOT_STARTED", "SELF_IN_PROGRESS"].includes(a.status)).map((a) => a.employeeId);
  await notify(selfPending, "ASSESSMENT_REMINDER", { cycle: cycle!.name, days: days(cycle!.selfDueDate), due: cycle!.selfDueDate.toLocaleDateString("th-TH") }, "/me/assessment");
  const byMgr = new Map<string, number>();
  for (const a of list.filter((x) => ["SELF_SUBMITTED", "MANAGER_IN_PROGRESS"].includes(x.status) && x.managerId)) byMgr.set(a.managerId!, (byMgr.get(a.managerId!) ?? 0) + 1);
  for (const [mid, count] of byMgr) await notify(mid, "MANAGER_REMINDER", { count, due: cycle!.managerDueDate.toLocaleDateString("th-TH") }, "/team/assessment");
  back(`/admin/cycles/${id}`, `ส่งเตือนพนักงาน ${selfPending.length} คน และหัวหน้า ${byMgr.size} คน`);
}

export async function regenerateIdps(fd: FormData) {
  const admin = await requireRole("ADMIN");
  const onlyMissing = fd.get("onlyMissing") === "on";
  const users = await db.query.users.findMany({ where: and(eq(schema.users.active, true), inArray(schema.users.role, ["EMPLOYEE", "MANAGER"])) });
  let n = 0;
  for (const u of users) {
    if (onlyMissing && (await db.query.idps.findFirst({ where: and(eq(schema.idps.userId, u.id), eq(schema.idps.status, "ACTIVE")) }))) continue;
    if (await generateIdpFromGaps(u.id, admin.id)) n++;
  }
  back("/admin/idp?tab=settings", `สร้าง IDP แนะนำ ${n} คน / Generated ${n} IDPs`);
}

// ================= LMS =================
export async function saveCourse(fd: FormData) {
  const admin = await requireRole("ADMIN");
  const id = opt(fd, "id");
  const vals = { code: str(fd, "code"), title: str(fd, "title"), titleTh: opt(fd, "titleTh"), description: str(fd, "description"), category: str(fd, "category"), difficulty: str(fd, "difficulty"),
    durationMin: Number(fd.get("durationMin")) || 60, coverColor: str(fd, "coverColor") || "#006BFF", instructor: opt(fd, "instructor"), passingScore: Number(fd.get("passingScore")) || 70,
    pretestEnabled: fd.get("pretestEnabled") === "on", published: fd.get("published") === "on" };
  const comps = fd.getAll("competencyIds").map(String);
  let courseId = id;
  if (id) await db.update(schema.courses).set(vals).where(eq(schema.courses.id, id));
  else courseId = (await db.insert(schema.courses).values(vals).returning())[0].id;
  const before = await db.select().from(schema.courseCompetencies).where(eq(schema.courseCompetencies.courseId, courseId!));
  await db.delete(schema.courseCompetencies).where(eq(schema.courseCompetencies.courseId, courseId!));
  if (comps.length) await db.insert(schema.courseCompetencies).values(comps.map((competencyId) => ({ courseId: courseId!, competencyId })));
  // notify people whose active IDP targets a newly mapped competency
  const added = comps.filter((c) => !before.some((b) => b.competencyId === c));
  if (added.length && vals.published) {
    const targets = await db.selectDistinct({ userId: schema.idps.userId }).from(schema.idpGoals).innerJoin(schema.idps, eq(schema.idps.id, schema.idpGoals.idpId))
      .where(and(inArray(schema.idpGoals.competencyId, added), eq(schema.idps.status, "ACTIVE")));
    await notify(targets.map((x) => x.userId), "NEW_COURSE_MATCH", { course: vals.title }, `/me/learning/course/${courseId}`);
  }
  await audit(admin.id, "courses", courseId, id ? "UPDATE" : "CREATE", undefined, { ...vals, competencies: comps });
  back(`/admin/lms/courses/${courseId}`, "บันทึกคอร์สแล้ว / Course saved");
}

export async function saveLesson(fd: FormData) {
  const admin = await requireRole("ADMIN");
  const courseId = str(fd, "courseId");
  const id = opt(fd, "id");
  const file = fd.get("file") as File | null;
  let fileId: string | undefined;
  if (file && file.size) {
    if (file.size > 25 * 1024 * 1024) back(`/admin/lms/courses/${courseId}`, "ไฟล์ต้องไม่เกิน 25MB (วิดีโอขนาดใหญ่ให้ใช้ลิงก์) / Max 25MB — use a URL for large videos", "err");
    fileId = (await db.insert(schema.files).values({ name: file.name, mime: file.type || "application/octet-stream", size: file.size, data: Buffer.from(await file.arrayBuffer()) }).returning({ id: schema.files.id }))[0].id;
  }
  const vals = { title: str(fd, "title"), type: str(fd, "type") as "VIDEO" | "PDF", contentUrl: opt(fd, "contentUrl"), durationMin: Number(fd.get("durationMin")) || 10, summary: opt(fd, "summary"), order: Number(fd.get("order")) || 1, ...(fileId ? { fileId } : {}) };
  if (id) await db.update(schema.lessons).set(vals).where(eq(schema.lessons.id, id));
  else await db.insert(schema.lessons).values({ courseId, ...vals });
  await audit(admin.id, "lessons", id ?? courseId, id ? "UPDATE" : "CREATE", undefined, { ...vals });
  back(`/admin/lms/courses/${courseId}?tab=lessons`, "บันทึกบทเรียนแล้ว / Lesson saved");
}

export async function deleteLesson(fd: FormData) {
  const admin = await requireRole("ADMIN");
  await db.delete(schema.lessons).where(eq(schema.lessons.id, str(fd, "id")));
  await audit(admin.id, "lessons", str(fd, "id"), "DELETE");
  back(`/admin/lms/courses/${str(fd, "courseId")}?tab=lessons`, "ลบบทเรียนแล้ว / Lesson deleted");
}

export async function saveQuestion(fd: FormData) {
  const admin = await requireRole("ADMIN");
  const courseId = str(fd, "courseId");
  const id = opt(fd, "id");
  const options = [0, 1, 2, 3].map((i) => str(fd, `opt${i}`)).filter(Boolean);
  if (options.length < 2) back(`/admin/lms/courses/${courseId}?tab=questions`, "ต้องมีตัวเลือกอย่างน้อย 2 ข้อ", "err");
  const lessonId = opt(fd, "lessonId");
  if (lessonId && !id) {
    const [{ n }] = await db.select({ n: sql<number>`count(*)` }).from(schema.questions).where(and(eq(schema.questions.lessonId, lessonId), eq(schema.questions.kind, "QUIZ")));
    if (Number(n) >= 5) back(`/admin/lms/courses/${courseId}?tab=questions`, "Quiz ในบทเรียนได้สูงสุด 5 ข้อ / Max 5 quiz questions per lesson", "err");
  }
  const vals = { text: str(fd, "text"), options, correctIndex: Math.min(options.length - 1, Number(fd.get("correctIndex")) || 0), kind: lessonId ? "QUIZ" : "TEST", lessonId };
  if (id) await db.update(schema.questions).set(vals).where(eq(schema.questions.id, id));
  else await db.insert(schema.questions).values({ courseId, ...vals });
  await audit(admin.id, "questions", id ?? courseId, id ? "UPDATE" : "CREATE");
  back(`/admin/lms/courses/${courseId}?tab=questions`, "บันทึกคำถามแล้ว / Question saved");
}

export async function deleteQuestion(fd: FormData) {
  await requireRole("ADMIN");
  await db.delete(schema.questions).where(eq(schema.questions.id, str(fd, "id")));
  back(`/admin/lms/courses/${str(fd, "courseId")}?tab=questions`, "ลบคำถามแล้ว / Question deleted");
}

export async function savePath(fd: FormData) {
  const admin = await requireRole("ADMIN");
  const id = opt(fd, "id");
  const vals = { title: str(fd, "title"), description: str(fd, "description"), audience: fd.getAll("audience").map(String).join(",") || "ALL" };
  const courseIds = [...fd.entries()].filter(([k, v]) => k.startsWith("order_") && Number(v) > 0)
    .sort((a, b) => Number(a[1]) - Number(b[1])).map(([k]) => k.slice(6));
  const pathId = id ?? (await db.insert(schema.learningPaths).values(vals).returning())[0].id;
  if (id) await db.update(schema.learningPaths).set(vals).where(eq(schema.learningPaths.id, id));
  await db.delete(schema.learningPathCourses).where(eq(schema.learningPathCourses.pathId, pathId));
  if (courseIds.length) await db.insert(schema.learningPathCourses).values(courseIds.map((courseId, i) => ({ pathId, courseId, order: i + 1 })));
  await audit(admin.id, "learning_paths", pathId, id ? "UPDATE" : "CREATE", undefined, { ...vals, courseIds });
  back("/admin/lms?tab=paths", "บันทึก Learning Path แล้ว / Path saved");
}

export async function deletePath(fd: FormData) {
  await requireRole("ADMIN");
  await db.delete(schema.learningPaths).where(eq(schema.learningPaths.id, str(fd, "id")));
  back("/admin/lms?tab=paths", "ลบแล้ว / Deleted");
}

export async function revokeCertificate(fd: FormData) {
  const admin = await requireRole("ADMIN");
  const c = await db.query.certificates.findFirst({ where: eq(schema.certificates.id, str(fd, "id")) });
  await db.delete(schema.certificates).where(eq(schema.certificates.id, str(fd, "id")));
  await audit(admin.id, "certificates", c?.id ?? null, "DELETE", c);
  back("/admin/lms?tab=certificates", "เพิกถอนใบประกาศแล้ว / Certificate revoked");
}

// ================= Engagement =================
export async function saveMission(fd: FormData) {
  const admin = await requireRole("ADMIN");
  const id = opt(fd, "id");
  const vals = { title: str(fd, "title"), titleTh: opt(fd, "titleTh"), period: str(fd, "period"), metric: str(fd, "metric"), target: Number(fd.get("target")) || 1, points: Number(fd.get("points")) || 10, active: fd.get("active") === "on" };
  if (id) await db.update(schema.missions).set(vals).where(eq(schema.missions.id, id)); else await db.insert(schema.missions).values(vals);
  await audit(admin.id, "missions", id, id ? "UPDATE" : "CREATE", undefined, vals);
  back("/admin/engagement", "บันทึกภารกิจแล้ว / Mission saved");
}

export async function savePointRules(fd: FormData) {
  const admin = await requireRole("ADMIN");
  for (const key of fd.getAll("key").map(String)) {
    await db.update(schema.pointRules).set({ points: Number(fd.get(`p_${key}`)) || 0, active: fd.get(`a_${key}`) === "on" }).where(eq(schema.pointRules.key, key));
  }
  for (const [k, def] of [["points.dailyCap", 500], ["points.expiryMonths", 12]] as const) {
    const v = Number(fd.get(k)) || def;
    await db.insert(schema.systemSettings).values({ key: k, value: v }).onConflictDoUpdate({ target: schema.systemSettings.key, set: { value: v } });
  }
  await audit(admin.id, "point_rules", null, "UPDATE");
  back("/admin/engagement?tab=points", "บันทึกกฎแต้มแล้ว / Point rules saved");
}

export async function adjustPoints(fd: FormData) {
  const admin = await requireRole("ADMIN");
  const userId = str(fd, "userId");
  const amount = Math.round(Number(fd.get("amount")));
  const reason = str(fd, "reason");
  if (!amount || !reason) back("/admin/engagement?tab=points", "ระบุจำนวนและเหตุผล / Amount and reason required", "err");
  if (amount > 0) await awardPoints(userId, amount, `Adjustment: ${reason}`, "ADJUST");
  else await db.insert(schema.pointTransactions).values({ userId, amount, reason: `Adjustment: ${reason}`, sourceType: "ADJUST" });
  await audit(admin.id, "point_transactions", userId, "CREATE", undefined, { amount, reason });
  back("/admin/engagement?tab=points", "ปรับแต้มแล้ว / Points adjusted");
}

export async function saveBadge(fd: FormData) {
  const admin = await requireRole("ADMIN");
  const id = opt(fd, "id");
  const vals = { code: str(fd, "code"), name: str(fd, "name"), description: str(fd, "description"), icon: str(fd, "icon") || "award", color: str(fd, "color") || "#FFA400", criteria: str(fd, "criteria") };
  if (id) await db.update(schema.badges).set(vals).where(eq(schema.badges.id, id)); else await db.insert(schema.badges).values(vals);
  await audit(admin.id, "badges", id, id ? "UPDATE" : "CREATE", undefined, vals);
  back("/admin/engagement?tab=badges", "บันทึกเหรียญแล้ว / Badge saved");
}

export async function saveReward(fd: FormData) {
  const admin = await requireRole("ADMIN");
  const id = opt(fd, "id");
  const vals = { name: str(fd, "name"), nameTh: opt(fd, "nameTh"), description: str(fd, "description"), tier: str(fd, "tier"), pointsCost: Number(fd.get("pointsCost")) || 0, stock: Number(fd.get("stock")) || 0, color: str(fd, "color") || "#FC4C02", active: fd.get("active") === "on" };
  if (id) await db.update(schema.rewards).set(vals).where(eq(schema.rewards.id, id)); else await db.insert(schema.rewards).values(vals);
  await audit(admin.id, "rewards", id, id ? "UPDATE" : "CREATE", undefined, vals);
  back("/admin/rewards?tab=catalog", "บันทึกรางวัลแล้ว / Reward saved");
}

export async function updateRedemption(fd: FormData) {
  const admin = await requireRole("ADMIN");
  const r = await db.query.redemptions.findFirst({ where: eq(schema.redemptions.id, str(fd, "id")), with: { reward: true } });
  if (!r) back("/admin/rewards", "Not found", "err");
  const status = str(fd, "status") as "APPROVED" | "READY" | "PICKED_UP" | "REJECTED";
  const flow: Record<string, string[]> = { PENDING: ["APPROVED", "REJECTED"], APPROVED: ["READY", "REJECTED"], READY: ["PICKED_UP"], PICKED_UP: [], REJECTED: [] };
  if (!flow[r!.status].includes(status)) back("/admin/rewards", "สถานะไม่ถูกต้อง / Invalid transition", "err");
  await db.update(schema.redemptions).set({ status, note: opt(fd, "note") ?? r!.note, updatedAt: new Date(), pickedUpAt: status === "PICKED_UP" ? new Date() : null }).where(eq(schema.redemptions.id, r!.id));
  if (status === "REJECTED") {
    await db.insert(schema.pointTransactions).values({ userId: r!.userId, amount: r!.points, reason: `Refund: ${r!.reward.name}`, sourceType: "REFUND", sourceId: r!.id });
    await db.update(schema.rewards).set({ stock: sql`${schema.rewards.stock} + 1` }).where(eq(schema.rewards.id, r!.rewardId));
  }
  const label: Record<string, string> = { APPROVED: "อนุมัติแล้ว", READY: "พร้อมรับของ", PICKED_UP: "รับของแล้ว", REJECTED: "ไม่อนุมัติ (คืนแต้มแล้ว)" };
  await notify(r!.userId, "REDEMPTION_UPDATE", { reward: r!.reward.name, status: label[status], note: opt(fd, "note") ?? "" }, "/me/rewards/history");
  await audit(admin.id, "redemptions", r!.id, status === "REJECTED" ? "REJECT" : "APPROVE", { status: r!.status }, { status });
  back(str(fd, "return") || "/admin/rewards", `อัปเดตเป็น ${status}`);
}

// ================= Notifications & settings =================
export async function saveTemplate(fd: FormData) {
  const admin = await requireRole("ADMIN");
  const key = str(fd, "key");
  await db.update(schema.notificationTemplates).set({ subject: str(fd, "subject"), body: str(fd, "body"), email: fd.get("email") === "on", inApp: fd.get("inApp") === "on" }).where(eq(schema.notificationTemplates.key, key));
  await audit(admin.id, "notification_templates", key, "UPDATE");
  back("/admin/notifications", "บันทึก Template แล้ว / Template saved");
}

export async function saveSettings(fd: FormData) {
  const admin = await requireRole("ADMIN");
  const keys = fd.getAll("settingKey").map(String);
  for (const k of keys) {
    const raw = str(fd, k);
    const value = /^\d+$/.test(raw) ? Number(raw) : raw;
    await db.insert(schema.systemSettings).values({ key: k, value }).onConflictDoUpdate({ target: schema.systemSettings.key, set: { value } });
  }
  await audit(admin.id, "system_settings", null, "UPDATE", undefined, Object.fromEntries(keys.map((k) => [k, str(fd, k)])));
  back(str(fd, "return") || "/admin/settings", "บันทึกการตั้งค่าแล้ว / Settings saved");
}

export async function runReminders() {
  await requireRole("ADMIN");
  const { runScheduledReminders } = await import("@/lib/services/reminders");
  const r = await runScheduledReminders();
  back("/admin/notifications?tab=reminders", `ส่งเตือนแล้ว ${r.sent} รายการ / ${r.sent} reminders sent`);
}
