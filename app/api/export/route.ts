import ExcelJS from "exceljs";
import { desc, eq } from "drizzle-orm";
import { db, schema } from "@/db";
import { currentUser } from "@/lib/session";
import { gapLabel, levelLabel } from "@/lib/constants";
import { logActivity } from "@/lib/services/log";

type Sheet = { name: string; columns: { header: string; key: string; width?: number }[]; rows: Record<string, unknown>[] };

async function build(type: string, cycleId?: string): Promise<Sheet[]> {
  const users = await db.query.users.findMany({ with: { manager: true } });
  const name = (id: string | null) => { const u = users.find((x) => x.id === id); return u ? `${u.firstName} ${u.lastName}` : ""; };
  const code = (id: string | null) => users.find((x) => x.id === id)?.employeeCode ?? "";
  if (type === "users") return [{
    name: "Employees", columns: [
      { header: "Employee_ID", key: "code", width: 12 }, { header: "Prefix", key: "prefix" }, { header: "First name", key: "first", width: 16 }, { header: "Last name", key: "last", width: 16 },
      { header: "Nickname", key: "nick" }, { header: "Email", key: "email", width: 26 }, { header: "Position", key: "position", width: 28 }, { header: "Level", key: "level" }, { header: "Role", key: "role" },
      { header: "Business Unit", key: "bu", width: 20 }, { header: "Department", key: "dept", width: 20 }, { header: "Division", key: "div", width: 30 }, { header: "Report to", key: "report" }, { header: "Active", key: "active" },
    ],
    rows: users.map((u) => ({ code: u.employeeCode, prefix: u.prefix, first: u.firstName, last: u.lastName, nick: u.nickname, email: u.email, position: u.position, level: levelLabel(u.level), role: u.role, bu: u.businessUnit, dept: u.department, div: u.division, report: u.manager?.employeeCode ?? "", active: u.active ? "Y" : "N" })),
  }];
  if (type === "assessment" || type === "gap") {
    const cycle = cycleId ? await db.query.cycles.findFirst({ where: eq(schema.cycles.id, cycleId) }) : await db.query.cycles.findFirst({ orderBy: [desc(schema.cycles.startDate)], where: eq(schema.cycles.status, "CLOSED") });
    const list = cycle ? await db.query.assessments.findMany({ where: eq(schema.assessments.cycleId, cycle.id), with: { scores: { with: { competency: true } }, kpis: true } }) : [];
    const comps = await db.query.competencies.findMany({ orderBy: (c, { asc }) => [asc(c.order)] });
    if (type === "assessment") return [{
      name: "Assessment", columns: [
        { header: "Employee_ID", key: "code" }, { header: "Name", key: "name", width: 24 }, { header: "Level", key: "level" }, { header: "Status", key: "status", width: 18 },
        ...comps.flatMap((c) => [{ header: `${c.nameEn} (Self)`, key: `s_${c.id}` }, { header: `${c.nameEn} (Mgr)`, key: `m_${c.id}` }]),
        { header: "Competency score", key: "comp" }, { header: "KPI score", key: "kpi" }, { header: "Final score", key: "final" },
      ],
      rows: list.map((a) => ({
        code: code(a.employeeId), name: name(a.employeeId), level: levelLabel(a.levelSnapshot), status: a.status, comp: a.competencyScore, kpi: a.kpiScore, final: a.finalScore,
        ...Object.fromEntries(a.scores.flatMap((s) => [[`s_${s.competencyId}`, s.selfScore], [`m_${s.competencyId}`, s.managerScore]])),
      })),
    }];
    return [{
      name: "Gap Analysis", columns: [
        { header: "Employee_ID", key: "code" }, { header: "Name", key: "name", width: 24 }, { header: "Department", key: "dept", width: 20 }, { header: "Division", key: "div", width: 30 }, { header: "Competency", key: "comp", width: 30 },
        { header: "Group", key: "group" }, { header: "Self", key: "self" }, { header: "Manager", key: "mgr" }, { header: "Expected", key: "exp" }, { header: "Gap (Mgr − Exp)", key: "gap" }, { header: "Development", key: "label", width: 16 },
      ],
      rows: list.flatMap((a) => a.scores.map((s) => {
        const u = users.find((x) => x.id === a.employeeId);
        return { code: u?.employeeCode, name: name(a.employeeId), dept: u?.department, div: u?.division, comp: s.competency.nameEn, group: s.competency.group, self: s.selfScore, mgr: s.managerScore, exp: s.expected, gap: s.gap, label: gapLabel(s.gap) ?? "N/A" };
      })),
    }];
  }
  if (type === "learning") {
    const ens = await db.query.enrollments.findMany({ with: { course: true } });
    return [{ name: "Learning", columns: [
      { header: "Employee_ID", key: "code" }, { header: "Name", key: "name", width: 24 }, { header: "Course", key: "course", width: 34 }, { header: "Source", key: "source" }, { header: "Status", key: "status" },
      { header: "Progress %", key: "progress" }, { header: "Pre-test %", key: "pre" }, { header: "Post-test best %", key: "post" }, { header: "Attempts", key: "att" }, { header: "Completed at", key: "done", width: 20 },
    ], rows: ens.map((e) => ({ code: code(e.userId), name: name(e.userId), course: e.course.title, source: e.source, status: e.status, progress: e.progress, pre: e.pretestScore, post: e.posttestBest, att: e.posttestAttempts, done: e.completedAt })) }];
  }
  if (type === "idp") {
    const idps = await db.query.idps.findMany({ with: { goals: { with: { activities: true, competency: true } } } });
    return [{ name: "IDP", columns: [
      { header: "Employee_ID", key: "code" }, { header: "Name", key: "name", width: 24 }, { header: "IDP", key: "idp", width: 28 }, { header: "Goal", key: "goal", width: 44 }, { header: "Competency", key: "comp", width: 26 },
      { header: "Current", key: "cur" }, { header: "Target", key: "tgt" }, { header: "Due", key: "due", width: 14 }, { header: "Status", key: "status" }, { header: "Progress %", key: "progress" },
    ], rows: idps.flatMap((i) => i.goals.map((g) => ({ code: code(i.userId), name: name(i.userId), idp: i.title, goal: g.title, comp: g.competency?.nameEn, cur: g.currentLevel, tgt: g.targetLevel, due: g.dueDate, status: g.status,
      progress: g.activities.length ? Math.round(g.activities.reduce((a, x) => a + x.progress, 0) / g.activities.length) : 0 }))) }];
  }
  if (type === "points") {
    const tx = await db.query.pointTransactions.findMany({ orderBy: [desc(schema.pointTransactions.createdAt)] });
    const red = await db.query.redemptions.findMany({ with: { reward: true } });
    return [
      { name: "Point transactions", columns: [{ header: "Date", key: "d", width: 20 }, { header: "Employee_ID", key: "code" }, { header: "Name", key: "name", width: 24 }, { header: "Amount", key: "amt" }, { header: "Type", key: "type" }, { header: "Reason", key: "reason", width: 40 }, { header: "Expires", key: "exp", width: 20 }],
        rows: tx.map((x) => ({ d: x.createdAt, code: code(x.userId), name: name(x.userId), amt: x.amount, type: x.sourceType, reason: x.reason, exp: x.expiresAt })) },
      { name: "Redemptions", columns: [{ header: "Date", key: "d", width: 20 }, { header: "Employee_ID", key: "code" }, { header: "Name", key: "name", width: 24 }, { header: "Reward", key: "reward", width: 30 }, { header: "Points", key: "pts" }, { header: "Status", key: "status" }],
        rows: red.map((r) => ({ d: r.createdAt, code: code(r.userId), name: name(r.userId), reward: r.reward.name, pts: r.points, status: r.status })) },
    ];
  }
  throw new Error("Unknown export type");
}

export async function GET(req: Request) {
  const user = await currentUser();
  if (!user || user.role !== "ADMIN") return new Response("Forbidden", { status: 403 });
  const url = new URL(req.url);
  const type = url.searchParams.get("type") ?? "users";
  let sheets: Sheet[];
  try { sheets = await build(type, url.searchParams.get("cycle") ?? undefined); } catch (e) { return new Response(String(e), { status: 400 }); }
  const wb = new ExcelJS.Workbook();
  wb.creator = "1Moby Competency System";
  for (const s of sheets) {
    const ws = wb.addWorksheet(s.name);
    ws.columns = s.columns.map((c) => ({ ...c, width: c.width ?? 14 }));
    ws.getRow(1).font = { bold: true, color: { argb: "FFFFFFFF" } };
    ws.getRow(1).fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FF006BFF" } };
    ws.views = [{ state: "frozen", ySplit: 1 }];
    s.rows.forEach((r) => ws.addRow(r));
  }
  const buf = await wb.xlsx.writeBuffer();
  await logActivity(user.id, "REPORT", "EXPORT", type);
  return new Response(buf as ArrayBuffer, {
    headers: {
      "Content-Type": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      "Content-Disposition": `attachment; filename="1moby-${type}-${new Date().toISOString().slice(0, 10)}.xlsx"`,
    },
  });
}
