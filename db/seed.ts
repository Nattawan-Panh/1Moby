/* eslint-disable no-console */
import "dotenv/config";
import { readFileSync } from "node:fs";
import path from "node:path";
import bcrypt from "bcryptjs";
import { eq, sql } from "drizzle-orm";
import { db, schema } from "./index";
import { parseWorkbook, type ParsedCompetency } from "./import-excel";
import type { JobLevel, CompetencyGroup } from "./schema";
import { computeScores } from "@/lib/services/assessment";
import { generateIdpFromGaps } from "@/lib/services/recommend";

// ---------- deterministic helpers ----------
let seedState = 20261203;
const rand = () => ((seedState = (seedState * 1664525 + 1013904223) % 4294967296) / 4294967296);
const shuffle = <T,>(a: T[]) => { const x = [...a]; for (let i = x.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [x[i], x[j]] = [x[j], x[i]]; } return x; };
const pick = <T,>(a: T[]) => a[Math.floor(rand() * a.length)];
const d = (s: string) => new Date(s);
const clip = (s: string, n = 160) => (s.length > n ? s.slice(0, n - 1).trimEnd() + "…" : s);
const firstBullet = (s: string, i = 0) => s.split(/\n|\s-\s|^-/m).map((x) => x.replace(/^[-•\s]+/, "").trim()).filter((x) => x.length > 12 && !/^ตัวอย่าง/.test(x))[i] ?? "";

const MALE = ["Nattawat", "Pongsakorn", "Thanawat", "Kittipong", "Chaiwat", "Anucha", "Teerapat", "Sarawut", "Jirayu", "Phuwadol", "Krit", "Tanakorn", "Weerachai", "Sittichai", "Panupong", "Rattapon", "Ekkachai", "Nopparat", "Wiroj", "Pakorn"];
const FEMALE = ["Kanyarat", "Supreeya", "Ananya", "Pimchanok", "Waraporn", "Siriporn", "Nattaya", "Chanida"];
const LAST = ["Jongdee", "Sriwong", "Teerawat", "Maneerat", "Limpiboon", "Charoensuk", "Wongsakul", "Rattanapong", "Saetang", "Boonmee", "Kaewkla", "Thongdee", "Phromma", "Suksawat", "Chaiyaporn", "Intharak", "Pholsri", "Nakprasert", "Somboon", "Wattana", "Prasertsri", "Kongkaew"];

async function reset() {
  const tables = [
    "audit_trail", "activity_logs", "system_settings", "email_logs", "notification_templates", "notifications", "redemptions", "rewards",
    "mission_progress", "missions", "user_badges", "badges", "point_rules", "point_transactions", "learning_path_courses", "learning_paths",
    "certificates", "test_attempts", "lesson_progress", "enrollments", "questions", "lessons", "course_competencies", "courses", "evidence",
    "files", "idp_activities", "idp_goals", "idps", "kpi_items", "assessment_scores", "assessments", "assessment_cycles", "weight_settings",
    "expected_levels", "behavioral_indicators", "competencies", "users", "functional_tracks",
  ];
  await db.execute(sql.raw(`TRUNCATE ${tables.map((t) => `"${t}"`).join(", ")} CASCADE`));
}

async function main() {
  const file = process.env.SEED_XLSX || path.join(process.cwd(), "db/data/Mock_Data_1Moby.xlsx");
  console.log("Reading", file);
  const wb = await parseWorkbook(readFileSync(file));
  await reset();

  // ---------- settings ----------
  await db.insert(schema.systemSettings).values([
    { key: "points.dailyCap", value: 500 },
    { key: "points.expiryMonths", value: 12 },
    { key: "reminder.selfDaysBefore", value: 7 },
    { key: "reminder.managerDaysBefore", value: 5 },
    { key: "reminder.learningDaysBefore", value: 3 },
    { key: "security.allowedDomain", value: process.env.ALLOWED_EMAIL_DOMAIN || "1moby.co.th" },
    { key: "security.sessionHours", value: 10 },
    { key: "kpi.defaultItems", value: [
      { title: "Deliver committed sprint scope", target: "≥ 90% of committed story points per sprint", weight: 40 },
      { title: "Production quality", target: "≤ 2 P1/P2 incidents caused per quarter", weight: 30 },
      { title: "Code review turnaround", target: "Review PRs within 1 working day", weight: 30 },
    ] },
  ]);
  await db.insert(schema.pointRules).values([
    { key: "QUIZ_SPEED", label: "In-lesson quiz (per correct answer, by speed)", points: 8, description: "8 / 6 / 5 / 4 by answer speed, +10 perfect bonus, max 50 per lesson" },
    { key: "COURSE_COMPLETE", label: "Course completed", points: 100 },
    { key: "POSTTEST_1", label: "Post-test passed — 1st attempt", points: 30 },
    { key: "POSTTEST_2", label: "Post-test passed — 2nd attempt", points: 20 },
    { key: "POSTTEST_3", label: "Post-test passed — 3rd attempt", points: 10 },
    { key: "IDP_GOAL", label: "IDP goal closed (all activities done)", points: 25 },
  ]);
  await db.insert(schema.notificationTemplates).values([
    { key: "ASSESSMENT_ASSIGNED", name: "Assessment assigned", subject: "แบบประเมิน {{cycle}} เปิดแล้ว", body: "กรุณาทำแบบประเมินตนเองภายใน {{due}}" },
    { key: "ASSESSMENT_REMINDER", name: "Assessment reminder", subject: "เตือน: แบบประเมิน {{cycle}} ใกล้ครบกำหนด", body: "เหลือเวลาอีก {{days}} วัน ({{due}})" },
    { key: "SELF_SUBMITTED", name: "Self-assessment submitted (to manager)", subject: "{{employee}} ส่งแบบประเมินตนเองแล้ว", body: "กรุณาประเมินผลภายใน {{due}}" },
    { key: "MANAGER_REMINDER", name: "Manager evaluation reminder", subject: "เตือน: มีลูกทีมรอการประเมิน {{count}} คน", body: "กรุณาประเมินให้ครบก่อน {{due}}" },
    { key: "ASSESSMENT_COMPLETED", name: "Assessment result released", subject: "ผลการประเมิน {{cycle}} พร้อมแล้ว", body: "ดูผลประเมิน Gap Analysis และ IDP ที่แนะนำได้ในระบบ" },
    { key: "IDP_CREATED", name: "IDP recommended", subject: "ระบบแนะนำแผนพัฒนา (IDP) ใหม่ให้คุณ", body: "มี {{count}} เป้าหมายจากผล Gap Analysis" },
    { key: "IDP_GOAL_SET", name: "Goal set by manager", subject: "หัวหน้ากำหนดเป้าหมายพัฒนาใหม่: {{goal}}", body: "กำหนดเสร็จ {{due}}" },
    { key: "EVIDENCE_SUBMITTED", name: "Evidence submitted", subject: "{{employee}} แนบหลักฐานการเรียนรู้", body: "{{activity}}" },
    { key: "EVIDENCE_REVIEWED", name: "Evidence reviewed", subject: "หลักฐานของคุณได้รับการ{{status}}", body: "{{activity}}" },
    { key: "NEW_COURSE_MATCH", name: "New course matches your IDP", subject: "คอร์สใหม่ตรงกับ IDP ของคุณ: {{course}}", body: "เริ่มเรียนได้ทันทีในเมนู My Learning" },
    { key: "LEARNING_DEADLINE", name: "Learning deadline", subject: "ใกล้ครบกำหนดเรียน: {{course}}", body: "ครบกำหนด {{due}}" },
    { key: "POSTTEST_LOCKED", name: "Post-test locked (to manager)", subject: "{{employee}} สอบ Post-test ไม่ผ่านครบ 3 ครั้ง", body: "คอร์ส {{course}} ถูกล็อก — กรุณาพูดคุยและปลดล็อกในหน้า Team Learning", email: true },
    { key: "COURSE_UNLOCKED", name: "Course unlocked by manager", subject: "ปลดล็อก Post-test คอร์ส {{course}} แล้ว", body: "ทบทวนบทเรียนและสอบใหม่ได้อีก 3 ครั้ง", email: false },
    { key: "CERTIFICATE_ISSUED", name: "Certificate issued", subject: "ยินดีด้วย! คุณได้รับใบประกาศ {{course}}", body: "ดาวน์โหลดใบประกาศได้ในระบบ", email: false },
    { key: "BADGE_EARNED", name: "Badge earned", subject: "ได้รับเหรียญ {{badge}}", body: "ดูเหรียญทั้งหมดในหน้า Points & Badges", email: false },
    { key: "MISSION_COMPLETED", name: "Mission completed", subject: "ภารกิจสำเร็จ: {{mission}}", body: "+{{points}} pts", email: false },
    { key: "REDEMPTION_UPDATE", name: "Redemption status", subject: "คำขอแลกรางวัล {{reward}}: {{status}}", body: "{{note}}" },
  ]);
  const badgeRows = await db.insert(schema.badges).values([
    { code: "SELF_STARTER", name: "Self Starter", description: "Submitted your first self-assessment", criteria: "ASSESSMENT_SELF", icon: "clipboard", color: "#006BFF" },
    { code: "ASSESSED", name: "Assessment Complete", description: "Completed a full assessment cycle", criteria: "ASSESSMENT_COMPLETE", icon: "check", color: "#16A34A" },
    { code: "FIRST_COURSE", name: "Fast Learner", description: "Completed your first course", criteria: "FIRST_COURSE", icon: "book", color: "#FFA400" },
    { code: "FIVE_COURSES", name: "Knowledge Seeker", description: "Completed 5 courses", criteria: "FIVE_COURSES", icon: "award", color: "#7C3AED" },
    { code: "GOAL_GETTER", name: "Goal Getter", description: "Closed an IDP goal", criteria: "IDP_GOAL", icon: "target", color: "#FC4C02" },
    { code: "MISSION_PRO", name: "Mission Pro", description: "Completed 10 missions", criteria: "MISSIONS_10", icon: "zap", color: "#0E9F9A" },
    { code: "PERFECT", name: "Perfect Score", description: "Answered every quiz question correctly", criteria: "PERFECT_QUIZ", icon: "star", color: "#E11D48" },
  ]).returning();
  await db.insert(schema.missions).values([
    { title: "Complete 1 lesson", titleTh: "เรียนจบ 1 บทเรียน", period: "DAILY", metric: "LESSON_COMPLETE", target: 1, points: 10 },
    { title: "Pass 1 quiz", titleTh: "ผ่าน Quiz 1 ครั้ง", period: "DAILY", metric: "QUIZ_PASS", target: 1, points: 10 },
    { title: "Update IDP progress", titleTh: "อัปเดตความคืบหน้า IDP", period: "DAILY", metric: "IDP_UPDATE", target: 1, points: 10 },
    { title: "Complete 3 lessons this week", titleTh: "เรียนจบ 3 บทเรียนในสัปดาห์นี้", period: "WEEKLY", metric: "LESSON_COMPLETE", target: 3, points: 30 },
    { title: "Finish a course this week", titleTh: "เรียนจบ 1 คอร์สในสัปดาห์นี้", period: "WEEKLY", metric: "COURSE_COMPLETE", target: 1, points: 50 },
    { title: "Log in 5 days this week", titleTh: "เข้าระบบ 5 วันในสัปดาห์นี้", period: "WEEKLY", metric: "LOGIN", target: 5, points: 20 },
    { title: "Pass 3 post-tests", titleTh: "สอบผ่าน Post-test 3 คอร์ส", period: "SPECIAL", metric: "POSTTEST_PASS", target: 3, points: 100 },
  ]);
  await db.insert(schema.rewards).values([
    { name: "1Moby Coffee Voucher", nameTh: "บัตรกาแฟ 1Moby", description: "Coffee voucher at the office café", tier: "BRONZE", pointsCost: 300, stock: 50, color: "#B87333" },
    { name: "Half-day Learning Leave", nameTh: "ลาเรียนรู้ครึ่งวัน", description: "Half-day leave dedicated to self-learning", tier: "BRONZE", pointsCost: 500, stock: 20, color: "#B87333" },
    { name: "1Moby Hoodie", nameTh: "เสื้อฮู้ด 1Moby", description: "Limited 1Moby hoodie", tier: "SILVER", pointsCost: 1000, stock: 15, color: "#8A94A6" },
    { name: "Online Course Budget 1,500 THB", nameTh: "งบคอร์สออนไลน์ 1,500 บาท", description: "Budget for an external online course", tier: "GOLD", pointsCost: 2500, stock: 10, color: "#FFA400" },
    { name: "Mechanical Keyboard", nameTh: "คีย์บอร์ด Mechanical", description: "Developer mechanical keyboard", tier: "GOLD", pointsCost: 3000, stock: 5, color: "#FFA400" },
    { name: "Conference Ticket", nameTh: "ตั๋วงานสัมมนา", description: "Ticket to a tech conference of your choice", tier: "PLATINUM", pointsCost: 5000, stock: 3, color: "#5B6CFF" },
  ]);

  // ---------- competency framework ----------
  const [se] = await db.insert(schema.functionalTracks).values({ code: "SE", name: "Software Engineering" }).returning();
  const TH: Record<string, string> = {
    "Create Impact": "สร้างผลลัพธ์ที่มีคุณค่า", "Take Ownership": "ความเป็นเจ้าของงาน", Adaptive: "การปรับตัว", Collaboration: "การทำงานร่วมกัน",
    Process: "การบริหารกระบวนการ", Purpose: "การกำหนดทิศทางเชิงกลยุทธ์", People: "การบริหารคน", Result: "การมุ่งผลลัพธ์",
    "Programming & Code Quality": "การเขียนโปรแกรมและคุณภาพโค้ด", "Software Architecture and Design": "สถาปัตยกรรมและการออกแบบซอฟต์แวร์",
    "Databases & Data Management": "ฐานข้อมูลและการจัดการข้อมูล", "Code Version Control": "การจัดการเวอร์ชันโค้ด",
    "Analytical Thinking & Time Management": "การคิดวิเคราะห์และการบริหารเวลา",
  };
  const compIds: { group: CompetencyGroup; id: string; name: string; parsed: ParsedCompetency }[] = [];
  const insertGroup = async (group: CompetencyGroup, list: ParsedCompetency[], prefix: string, trackId: string | null, start: number) => {
    let i = 0;
    for (const c of list) {
      i++;
      const [row] = await db.insert(schema.competencies).values({
        code: `${prefix}${String(i).padStart(2, "0")}`, group, nameEn: c.name, nameTh: TH[c.name] ?? c.name, definition: c.definition, order: start + i, trackId,
      }).returning();
      if (c.indicators.length) await db.insert(schema.behavioralIndicators).values(c.indicators.map((b) => ({ competencyId: row.id, ...b })));
      compIds.push({ group, id: row.id, name: c.name, parsed: c });
    }
  };
  await insertGroup("CORE", wb.core, "CORE", null, 0);
  await insertGroup("MANAGERIAL", wb.managerial, "MGR", null, 10);
  await insertGroup("FUNCTIONAL", wb.functional, "SE-FC", se.id, 20);
  const ALL_LEVELS: JobLevel[] = ["EXECUTIVE", "SENIOR", "TEAM_LEAD", "MANAGER", "DIRECTOR", "SPECIALIST", "SPECIALIST_LEAD", "EXPERTISE"];
  for (const c of compIds) {
    if (c.group === "MANAGERIAL") {
      const map = wb.managerialExpected[Object.keys(wb.managerialExpected).find((k) => k.trim().toLowerCase() === c.name.trim().toLowerCase()) ?? ""] ?? {};
      const vals = Object.entries(map).map(([level, expected]) => ({ competencyId: c.id, level: level as JobLevel, expected: expected as number }));
      if (vals.length) await db.insert(schema.expectedLevels).values(vals);
    } else {
      const exp = c.group === "CORE" ? wb.coreExpected[c.name] ?? 3 : 3;
      await db.insert(schema.expectedLevels).values(ALL_LEVELS.map((level) => ({ competencyId: c.id, level, expected: exp })));
    }
  }
  await db.insert(schema.weightSettings).values(ALL_LEVELS.map((level) => {
    const staff = level === "EXECUTIVE";
    const spec = ["SPECIALIST", "SPECIALIST_LEAD", "EXPERTISE"].includes(level);
    return { level, kpiWeight: 50, competencyWeight: 50, coreWeight: staff ? 50 : 30, managerialWeight: staff ? 0 : spec ? 20 : 40, functionalWeight: staff ? 50 : spec ? 50 : 30 };
  }));

  // ---------- users ----------
  const passwordHash = await bcrypt.hash(process.env.SEED_PASSWORD || "1Moby@2026", 10);
  const domain = process.env.ALLOWED_EMAIL_DOMAIN || "1moby.co.th";
  const pseudo = process.env.SEED_KEEP_ENTITY_NAMES !== "true";
  let mi = 0, fi = 0;
  const created: { id: string; code: string; level: JobLevel; division: string | null; department: string }[] = [];
  for (const [i, e] of wb.employees.entries()) {
    const female = e.prefix === "ENTITY_0003" || /นาง|ms|mrs/i.test(e.prefix ?? "");
    const anonymised = /^ENTITY_/.test(e.firstName);
    const firstName = pseudo && anonymised ? (female ? FEMALE[fi++ % FEMALE.length] : MALE[mi++ % MALE.length]) : e.firstName;
    const lastName = pseudo && anonymised ? LAST[i % LAST.length] : e.lastName;
    const [u] = await db.insert(schema.users).values({
      employeeCode: e.employeeCode, prefix: anonymised ? (female ? "Ms." : "Mr.") : e.prefix, firstName, lastName,
      nickname: anonymised ? firstName.slice(0, 3) : e.nickname, email: e.email ?? `emp${e.employeeCode}@${domain}`,
      position: e.position, level: e.level, department: e.department, division: e.division, businessUnit: e.businessUnit ?? "Technology",
      functionalTrackId: se.id, passwordHash,
      remark: anonymised ? `Source name: ${[e.prefix, e.firstName, e.lastName, e.nickname].filter(Boolean).join(" ")}` : e.remark,
    }).returning();
    created.push({ id: u.id, code: u.employeeCode, level: u.level, division: u.division, department: u.department });
  }
  // Reporting lines (inferred: the sheet has no "Report to" column — Admin can change them in Manager Mapping)
  const director = created.find((u) => u.level === "DIRECTOR");
  const byDiv = new Map<string, typeof created>();
  for (const u of created) if (u !== director) byDiv.set(u.division ?? u.department, [...(byDiv.get(u.division ?? u.department) ?? []), u]);
  const managers = new Set<string>();
  const setManager = async (uid: string, mid: string | undefined) => {
    if (!mid || mid === uid) return;
    await db.update(schema.users).set({ managerId: mid }).where(eq(schema.users.id, uid));
    managers.add(mid);
  };
  for (const [, members] of byDiv) {
    const mgr = members.find((m) => m.level === "MANAGER");
    const leads = members.filter((m) => m.level === "TEAM_LEAD");
    if (mgr) await setManager(mgr.id, director?.id);
    for (const l of leads) await setManager(l.id, mgr?.id ?? director?.id);
    let rr = 0;
    for (const m of members) {
      if (m === mgr || leads.includes(m)) continue;
      if (["EXPERTISE", "SPECIALIST_LEAD"].includes(m.level)) { await setManager(m.id, mgr?.id ?? director?.id); continue; }
      const head = mgr ?? (leads.length ? leads[rr++ % leads.length] : director);
      await setManager(m.id, head?.id);
    }
  }
  for (const id of managers) await db.update(schema.users).set({ role: "MANAGER" }).where(eq(schema.users.id, id));
  const [admin] = await db.insert(schema.users).values({
    employeeCode: "9001", prefix: "Ms.", firstName: "HR", lastName: "Administrator", nickname: "HR", email: `admin@${domain}`,
    position: "HR Business Partner", level: "SENIOR", role: "ADMIN", department: "People & Organization", division: "People Excellence",
    businessUnit: "People & Organization Impact", passwordHash,
  }).returning();

  // ---------- LMS content generated from the competency framework ----------
  const scaleLabel = (s: number) => ["", "1 – ยังไม่ทำ หรือทำตรงข้าม", "2 – ทำได้บ้าง ยังต้องพัฒนา", "3 – ทำได้ดีสม่ำเสมอ ตามบทบาท", "4 – ทำได้สม่ำเสมอ เป็นแบบอย่าง"][s];
  const colors: Record<CompetencyGroup, string[]> = { CORE: ["#006BFF", "#0B5CD5", "#2563EB", "#1D4ED8"], MANAGERIAL: ["#0E9F9A", "#0F766E", "#14B8A6", "#0D9488"], FUNCTIONAL: ["#7C3AED", "#6D28D9", "#8B5CF6", "#5B21B6", "#9333EA"] };
  const VIDEO = process.env.SEED_SAMPLE_VIDEO || "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4";
  const courseByComp = new Map<string, string>();
  let ci = 0;
  for (const c of compIds) {
    const inds = c.parsed.indicators;
    const subs = [...new Set(inds.map((x) => x.subCompetency).filter(Boolean))] as string[];
    const levelText = (s: number) => inds.filter((x) => x.score === s).map((x) => `${x.subCompetency ? `[${x.subCompetency.split(" - ")[0]}] ` : ""}${x.levelDescription}`).join("\n");
    const [course] = await db.insert(schema.courses).values({
      code: `C${String(++ci).padStart(3, "0")}`,
      title: `${c.name} Essentials`, titleTh: `พื้นฐาน ${TH[c.name] ?? c.name}`,
      description: `${c.parsed.definition}\n\nคอร์สนี้อธิบายพฤติกรรมชี้วัด (Behavioral Indicators) ทั้ง 4 ระดับของ ${c.name} พร้อมตัวอย่างสถานการณ์ เพื่อช่วยปิด Gap ตามแผน IDP`,
      category: c.group === "CORE" ? "Core Competency" : c.group === "MANAGERIAL" ? "Leadership" : "Software Engineering",
      difficulty: c.group === "MANAGERIAL" ? "Intermediate" : "Beginner", durationMin: 45 + (ci % 3) * 15,
      coverColor: colors[c.group][ci % colors[c.group].length], instructor: c.group === "FUNCTIONAL" ? "1Moby Engineering Academy" : "People Excellence Team",
    }).returning();
    courseByComp.set(c.id, course.id);
    await db.insert(schema.courseCompetencies).values({ courseId: course.id, competencyId: c.id });
    const lessonDefs = [
      { title: `ความหมายและองค์ประกอบของ ${c.name}`, type: "PDF" as const, summary: `${c.parsed.definition}\n\n${subs.length ? `Sub-competency:\n${subs.map((s) => `• ${s}`).join("\n")}\n\n` : ""}ระดับคะแนน 1–4:\n${[4, 3, 2, 1].map((s) => `${scaleLabel(s)}\n${levelText(s)}`).join("\n\n")}` },
      { title: `พฤติกรรมชี้วัดแต่ละระดับ`, type: "VIDEO" as const, contentUrl: VIDEO, summary: [4, 3, 2, 1].map((s) => `ระดับ ${s}\n${inds.filter((x) => x.score === s).map((x) => x.behaviors).join("\n")}`).join("\n\n") },
      { title: `กรณีศึกษาและการนำไปใช้`, type: "PDF" as const, summary: inds.map((x) => `ระดับ ${x.score}${x.subCompetency ? ` (${x.subCompetency.split(" - ")[0]})` : ""}: ${x.example ?? firstBullet(x.behaviors, 0)}`).join("\n\n") },
    ];
    const lessonRows = await db.insert(schema.lessons).values(lessonDefs.map((l, i) => ({ courseId: course.id, order: i + 1, durationMin: 10 + i * 5, ...l }))).returning();

    // Question bank derived from the indicators
    const others = compIds.filter((o) => o.id !== c.id);
    const mainInds = [1, 2, 3, 4].map((s) => inds.find((x) => x.score === s)!).filter(Boolean);
    type Q = { text: string; options: string[]; correctIndex: number };
    const mk = (text: string, correct: string, wrong: string[]): Q => {
      const options = shuffle([correct, ...wrong.slice(0, 3)]);
      return { text, options, correctIndex: options.indexOf(correct) };
    };
    const byLevel: Q[] = mainInds.map((x) => mk(`ข้อใดอธิบายพฤติกรรม "${c.name}" ระดับ ${scaleLabel(x.score)} ได้ถูกต้อง`, clip(x.levelDescription), mainInds.filter((y) => y !== x).map((y) => clip(y.levelDescription))));
    const reverse: Q[] = mainInds.map((x) => ({ text: `พฤติกรรมต่อไปนี้อยู่ในระดับใดของ "${c.name}": “${clip(x.levelDescription, 140)}”`, options: [4, 3, 2, 1].map(scaleLabel), correctIndex: 4 - x.score }));
    const bullets: Q[] = [0, 1].flatMap((bi) => mainInds.map((x) => ({ b: firstBullet(x.behaviors, bi), x })).filter((y) => y.b)
      .map(({ b, x }) => ({ text: `พฤติกรรม “${clip(b, 140)}” สะท้อนระดับคะแนนใดของ ${c.name}`, options: [4, 3, 2, 1].map(scaleLabel), correctIndex: 4 - x.score })));
    const defQ = mk(`ข้อใดคือความหมายของ "${c.name}"`, clip(c.parsed.definition, 150), shuffle(others).map((o) => clip(o.parsed.definition, 150)));
    const nameQ = mk(`“${clip(c.parsed.definition, 150)}” คือความหมายของ Competency ใด`, c.name, shuffle(others).map((o) => o.name));
    const general: Q[] = [
      { text: "ระบบประเมินสมรรถนะของ 1Moby ใช้คะแนนแบบใด", options: ["1–4 ไม่มีทศนิยม", "1–5 มีทศนิยม .5", "0–100 คะแนน", "A–D เกรด"], correctIndex: 0 },
      { text: "Gap Analysis คำนวณจากสูตรใด", options: ["คะแนนหัวหน้า − ระดับคาดหวัง", "คะแนนตนเอง − คะแนนหัวหน้า", "ระดับคาดหวัง − คะแนนตนเอง", "ค่าเฉลี่ยคะแนนทั้งทีม"], correctIndex: 0 },
      { text: "หากคะแนนหัวหน้า = 2 และระดับคาดหวัง = 3 ผล Gap คืออะไร", options: ["−1 (Critical)", "0 (Competency Fit)", "+1 (Strength)", "−2"], correctIndex: 0 },
      { text: "คะแนน 3 ในระบบประเมินหมายถึงอะไร", options: ["Meets Expectations", "Exceeds Expectations", "Needs Improvement", "Unacceptable"], correctIndex: 0 },
      { text: "Gap = 0 หมายถึงอะไร", options: ["ความสามารถตรงตามมาตรฐานพอดี", "ต้องพัฒนาเร่งด่วน", "สูงกว่ามาตรฐาน", "ยังไม่ได้ประเมิน"], correctIndex: 0 },
      { text: "ผล Gap Analysis ถูกนำไปใช้ทำอะไร", options: ["สร้างแผนพัฒนารายบุคคล (IDP)", "คำนวณเงินเดือน", "จัดอันดับพนักงานทั้งบริษัท", "ใช้แทนผล KPI"], correctIndex: 0 },
    ].map((q) => ({ ...q, ...(() => { const o = shuffle(q.options); return { options: o, correctIndex: o.indexOf(q.options[q.correctIndex]) }; })() }));
    const bank = [...byLevel, ...reverse, ...bullets, defQ, nameQ, ...general];
    await db.insert(schema.questions).values(bank.map((q) => ({ courseId: course.id, kind: "TEST", ...q })));
    const quizSets: Q[][] = [[defQ, nameQ, ...general.slice(0, 3)], [...byLevel, reverse[0]], [...bullets.slice(0, 4), reverse[1] ?? reverse[0]]];
    for (const [li, l] of lessonRows.entries()) {
      await db.insert(schema.questions).values(quizSets[li].slice(0, 5).map((q) => ({ courseId: course.id, lessonId: l.id, kind: "QUIZ", ...q })));
    }
  }
  const coreCourses = compIds.filter((c) => c.group === "CORE").map((c) => courseByComp.get(c.id)!);
  const mgrCourses = compIds.filter((c) => c.group === "MANAGERIAL").map((c) => courseByComp.get(c.id)!);
  const seCourses = compIds.filter((c) => c.group === "FUNCTIONAL").map((c) => courseByComp.get(c.id)!);
  const paths = await db.insert(schema.learningPaths).values([
    { title: "1Moby Core DNA", description: "4 Core competencies every 1Moby employee needs", audience: "ALL" },
    { title: "Leadership Roadmap", description: "Roadmap for leaders: 5 courses + 1 IDP project (On-the-job assignment)", audience: "SENIOR,TEAM_LEAD,MANAGER,DIRECTOR,SPECIALIST_LEAD,EXPERTISE" },
    { title: "Software Engineering Excellence", description: "Functional competencies for Software Engineers", audience: "ALL" },
  ]).returning();
  await db.insert(schema.learningPathCourses).values([
    ...coreCourses.map((courseId, i) => ({ pathId: paths[0].id, courseId, order: i + 1 })),
    ...[...mgrCourses, coreCourses[3]].map((courseId, i) => ({ pathId: paths[1].id, courseId, order: i + 1 })),
    ...seCourses.map((courseId, i) => ({ pathId: paths[2].id, courseId, order: i + 1 })),
  ]);

  // ---------- assessment cycles ----------
  const [past] = await db.insert(schema.cycles).values({
    name: "Annual Assessment 2026", description: "Imported from Mock_Data__1Moby.xlsx (Self + Manager assessment)",
    startDate: d("2026-04-01"), endDate: d("2026-05-31"), selfDueDate: d("2026-05-05"), managerDueDate: d("2026-05-25"), status: "CLOSED",
  }).returning();
  const [current] = await db.insert(schema.cycles).values({
    name: "Year-end Assessment 2026", description: "H2 competency + KPI assessment",
    startDate: d("2026-11-16"), endDate: d("2027-01-15"), selfDueDate: d("2026-12-20"), managerDueDate: d("2027-01-10"), status: "ACTIVE",
  }).returning();

  const allUsers = await db.query.users.findMany();
  const compOrder = [...compIds.filter((c) => c.group === "CORE"), ...compIds.filter((c) => c.group === "MANAGERIAL"), ...compIds.filter((c) => c.group === "FUNCTIONAL")];
  const kpiDefaults = [
    { title: "Deliver committed sprint scope", target: "≥ 90% of committed story points per sprint", weight: 40 },
    { title: "Production quality", target: "≤ 2 P1/P2 incidents caused per quarter", weight: 30 },
    { title: "Code review turnaround", target: "Review PRs within 1 working day", weight: 30 },
  ];
  for (const r of wb.results) {
    const u = allUsers.find((x) => x.employeeCode === r.employeeCode);
    if (!u) continue;
    const [a] = await db.insert(schema.assessments).values({
      cycleId: past.id, employeeId: u.id, managerId: u.managerId, status: "COMPLETED", levelSnapshot: u.level,
      selfSubmittedAt: d("2026-05-03"), managerSubmittedAt: d("2026-05-22"),
    }).returning();
    const scoreRows = compOrder.map((c, idx) => {
      const exp = c.group === "CORE" ? r.coreExpected ?? 3 : c.group === "MANAGERIAL" ? r.managerialExpected[idx - 4] : 3;
      const self = r.self[idx], mgr = r.manager[idx];
      if (exp === null || exp === undefined || (self === null && mgr === null)) return null;
      return { assessmentId: a.id, competencyId: c.id, expected: exp, selfScore: self, managerScore: mgr, gap: mgr !== null ? mgr - exp : null };
    }).filter(Boolean) as (typeof schema.assessmentScores.$inferInsert)[];
    await db.insert(schema.assessmentScores).values(scoreRows);
    const compAvg = scoreRows.reduce((s, x) => s + (x.managerScore ?? 0), 0) / scoreRows.length;
    const kpis = kpiDefaults.map((k) => {
      const m = Math.max(1, Math.min(4, Math.round(compAvg + (rand() - 0.5))));
      return { assessmentId: a.id, ...k, actual: m >= 3 ? "Met target" : "Below target", selfScore: Math.min(4, m + (rand() > 0.6 ? 1 : 0)), managerScore: m };
    });
    await db.insert(schema.kpiItems).values(kpis);
    const w = (await db.query.weightSettings.findFirst({ where: eq(schema.weightSettings.level, u.level) }))!;
    const groupOf = (id: string) => compIds.find((c) => c.id === id)!.group;
    const res = computeScores(scoreRows.map((s) => ({ group: groupOf(s.competencyId), score: s.managerScore ?? null })), kpis.map((k) => ({ weight: k.weight, score: k.managerScore })), w);
    await db.update(schema.assessments).set({ competencyScore: res.competency, kpiScore: res.kpi, finalScore: res.final, managerComment: "Imported result" }).where(eq(schema.assessments.id, a.id));
  }
  // Current cycle: everyone except admin is assigned
  const { ensureAssessment } = await import("@/lib/services/assessment");
  for (const u of allUsers.filter((x) => x.role !== "ADMIN")) await ensureAssessment(current.id, u.id);

  // ---------- AI recommended IDPs from the imported gaps ----------
  for (const u of allUsers.filter((x) => x.role !== "ADMIN")) await generateIdpFromGaps(u.id, null, { months: 6, notifyUser: false });

  // ---------- sample engagement history (so dashboards are not empty) ----------
  const learners = allUsers.filter((x) => x.role !== "ADMIN");
  const allCourses = await db.query.courses.findMany({ with: { lessons: true } });
  for (const [i, u] of learners.entries()) {
    const picks = shuffle(allCourses).slice(0, 1 + (i % 3));
    for (const [k, c] of picks.entries()) {
      const finished = k === 0 && i % 2 === 0;
      const lessonsDone = finished ? c.lessons.length : Math.floor(rand() * c.lessons.length);
      const [e] = await db.insert(schema.enrollments).values({
        userId: u.id, courseId: c.id, source: k === 0 ? "RECOMMENDED" : "SELF", status: finished ? "COMPLETED" : lessonsDone ? "IN_PROGRESS" : "ENROLLED",
        progress: finished ? 100 : Math.round((lessonsDone / c.lessons.length) * 80), pretestScore: 40 + Math.floor(rand() * 40),
        posttestAttempts: finished ? 1 : 0, posttestBest: finished ? 80 + Math.floor(rand() * 20) : null,
        startedAt: d("2026-10-01"), completedAt: finished ? d("2026-11-0" + (1 + (i % 9))) : null, dueDate: d("2027-01-31"),
      }).onConflictDoNothing().returning();
      if (!e) continue;
      for (const l of c.lessons.slice(0, lessonsDone)) {
        const qs = 3 + Math.floor(rand() * 3);
        await db.insert(schema.lessonProgress).values({ enrollmentId: e.id, lessonId: l.id, completedAt: d("2026-10-15"), quizScore: qs, quizPoints: qs * 6 });
        await db.insert(schema.pointTransactions).values({ userId: u.id, amount: qs * 6, reason: "Lesson quiz", sourceType: "QUIZ", sourceId: l.id, createdAt: d("2026-10-15"), expiresAt: d("2027-10-15") });
      }
      if (finished) {
        await db.insert(schema.certificates).values({ code: `1M-2026-${c.code}-${u.employeeCode}`, userId: u.id, courseId: c.id, issuedAt: d("2026-11-05") });
        await db.insert(schema.pointTransactions).values([
          { userId: u.id, amount: 30, reason: "Post-test passed (attempt 1)", sourceType: "POSTTEST", sourceId: c.id, createdAt: d("2026-11-05"), expiresAt: d("2027-11-05") },
          { userId: u.id, amount: 100, reason: `Course completed: ${c.title}`, sourceType: "COURSE", sourceId: c.id, createdAt: d("2026-11-05"), expiresAt: d("2027-11-05") },
        ]);
        await db.insert(schema.userBadges).values({ userId: u.id, badgeId: badgeRows.find((b) => b.code === "FIRST_COURSE")!.id }).onConflictDoNothing();
      }
    }
    await db.insert(schema.userBadges).values([
      { userId: u.id, badgeId: badgeRows.find((b) => b.code === "SELF_STARTER")!.id, awardedAt: d("2026-05-03") },
      { userId: u.id, badgeId: badgeRows.find((b) => b.code === "ASSESSED")!.id, awardedAt: d("2026-05-22") },
    ]).onConflictDoNothing();
    const bonus = 150 + Math.floor(rand() * 900);
    await db.insert(schema.pointTransactions).values({ userId: u.id, amount: bonus, reason: "Missions & activities (Q3 2026)", sourceType: "MISSION", createdAt: d("2026-09-30"), expiresAt: d("2027-09-30") });
  }
  // keep IDP activities in sync with the sample enrollments
  const { syncIdpActivities } = await import("@/lib/services/lms");
  const ens = await db.query.enrollments.findMany();
  for (const e of ens) await syncIdpActivities(e.userId, e.courseId);

  const rewardRows = await db.query.rewards.findMany();
  for (const [i, u] of learners.slice(0, 6).entries()) {
    const r = rewardRows[i % 2];
    const status = (["PENDING", "APPROVED", "READY", "PICKED_UP", "PENDING", "REJECTED"] as const)[i];
    await db.insert(schema.redemptions).values({ userId: u.id, rewardId: r.id, points: r.pointsCost, status, createdAt: d("2026-11-2" + i), pickedUpAt: status === "PICKED_UP" ? d("2026-11-28") : null });
    if (status !== "REJECTED") await db.insert(schema.pointTransactions).values({ userId: u.id, amount: -r.pointsCost, reason: `Redeem: ${r.name}`, sourceType: "REDEEM", createdAt: d("2026-11-2" + i) });
  }
  for (const u of learners) {
    await db.insert(schema.notifications).values([
      { userId: u.id, type: "ASSESSMENT_ASSIGNED", title: `แบบประเมิน ${current.name} เปิดแล้ว`, body: "กรุณาทำแบบประเมินตนเองภายใน 20 ธ.ค. 2026", link: "/me/assessment", createdAt: d("2026-11-16") },
      { userId: u.id, type: "ASSESSMENT_COMPLETED", title: `ผลการประเมิน ${past.name} พร้อมแล้ว`, body: "ดูผล Gap Analysis และ IDP ที่ระบบแนะนำ", link: "/me/profile", readAt: d("2026-05-23"), createdAt: d("2026-05-22") },
    ]);
  }
  await db.insert(schema.activityLogs).values({ userId: admin.id, module: "SYSTEM", action: "SEED", detail: `Imported ${wb.employees.length} employees, ${wb.results.length} results` });
  await db.insert(schema.auditTrail).values({ actorId: admin.id, entity: "users", action: "IMPORT", after: { file: path.basename(file), employees: wb.employees.length } });

  console.log(`Seeded: ${wb.employees.length} employees (+1 admin), ${compIds.length} competencies, ${allCourses.length} courses, ${wb.results.length} results.`);
  console.log(`Login: admin@${domain} or emp<ID>@${domain} — password: ${process.env.SEED_PASSWORD || "1Moby@2026"}`);
  process.exit(0);
}

main().catch((e) => { console.error(e); process.exit(1); });
