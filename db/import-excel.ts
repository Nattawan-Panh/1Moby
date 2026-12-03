/**
 * Parses the 1Moby mock data workbook (Mock_Data__1Moby.xlsx).
 * Used by the seed script and by Admin → Import Users.
 */
import ExcelJS from "exceljs";
import type { JobLevel } from "./schema";
import { parseLevel } from "@/lib/constants";

export type ParsedEmployee = {
  employeeCode: string; prefix: string | null; firstName: string; lastName: string; nickname: string | null;
  position: string; level: JobLevel; department: string; division: string | null; businessUnit: string | null;
  email: string | null; reportTo: string | null; remark: string | null;
};
export type ParsedIndicator = { subCompetency: string | null; score: number; levelDescription: string; behaviors: string; example: string | null };
export type ParsedCompetency = { name: string; definition: string; indicators: ParsedIndicator[] };
export type ParsedResult = {
  employeeCode: string;
  coreExpected: number | null;
  self: (number | null)[]; // 13: core4, mgr4, fc5
  managerialExpected: (number | null)[]; // 4
  manager: (number | null)[]; // 13
};

export function cellText(v: ExcelJS.CellValue): string {
  if (v === null || v === undefined) return "";
  if (typeof v === "object") {
    if ("richText" in v) return v.richText.map((r) => r.text).join("");
    if ("result" in v) return cellText(v.result as ExcelJS.CellValue);
    if ("text" in v) return String(v.text);
    if (v instanceof Date) return v.toISOString();
  }
  return String(v);
}
const num = (v: ExcelJS.CellValue) => {
  const t = cellText(v).trim();
  if (!t || /n\s*\(?a\)?/i.test(t)) return null;
  const n = Number(t);
  return Number.isFinite(n) ? Math.round(n) : null;
};
export const normalizeText = (s: string) =>
  s.replace(/[‚,]/g, " ").replace(/\s+/g, " ").replace(/Data Insigh /, "Data Insight ").trim();

function rows(ws: ExcelJS.Worksheet) {
  const out: ExcelJS.CellValue[][] = [];
  ws.eachRow({ includeEmpty: false }, (row) => {
    const arr: ExcelJS.CellValue[] = [];
    row.eachCell({ includeEmpty: true }, (cell, col) => { arr[col - 1] = cell.value; });
    out.push(arr);
  });
  return out;
}

/** Flexible header-based employee parser (works for the mock sheet and for HR exports / Google Sheet CSV). */
export function parseEmployeeRows(table: string[][]): ParsedEmployee[] {
  const headerIdx = table.findIndex((r) => r.some((c) => /employee[\s_]*id|รหัสพนักงาน/i.test(c)));
  if (headerIdx < 0) throw new Error("Header row with 'Employee ID' not found");
  const header = table[headerIdx].map((h) => h.trim().toLowerCase());
  const col = (...names: (string | RegExp)[]) =>
    header.findIndex((h) => names.some((n) => (typeof n === "string" ? h === n.toLowerCase() : n.test(h))));
  const c = {
    code: col(/employee[\s_]*id/, "รหัสพนักงาน"), prefix: col("คำนำหน้า", "prefix", "title"),
    first: col("ชื่อ", "first name", "firstname"), last: col("นามสกุล", "last name", "lastname"),
    nick: col("ชื่อเล่น", "nickname"), position: col("position", "ตำแหน่ง"), level: col("role", "level"),
    bu: col("business unit"), dept: col("department"), div: col("division"), email: col("email", "e-mail"),
    report: col("report to", "reportto", "manager id"), remark: col("remark"),
  };
  const out: ParsedEmployee[] = [];
  for (const r of table.slice(headerIdx + 1)) {
    const code = (r[c.code] ?? "").trim().replace(/\.0$/, "");
    if (!code) continue;
    if (!/^\d{3,4}$/.test(code)) throw new Error(`Employee ID "${code}" must be 3–4 digits`);
    const get = (i: number) => (i >= 0 ? (r[i] ?? "").trim() || null : null);
    out.push({
      employeeCode: code, prefix: get(c.prefix), firstName: get(c.first) ?? code, lastName: get(c.last) ?? "",
      nickname: get(c.nick), position: get(c.position) ?? "-", level: parseLevel(get(c.level) ?? "Executive"),
      department: normalizeText(get(c.dept) ?? "-"), division: get(c.div) ? normalizeText(get(c.div)!) : null,
      businessUnit: get(c.bu), email: get(c.email)?.toLowerCase() ?? null, reportTo: get(c.report), remark: get(c.remark),
    });
  }
  return out;
}

export async function parseWorkbook(buf: ArrayBuffer | Buffer) {
  const wb = new ExcelJS.Workbook();
  await wb.xlsx.load(buf as ArrayBuffer);
  const sheet = (re: RegExp) => wb.worksheets.find((w) => re.test(w.name));
  const toTable = (ws?: ExcelJS.Worksheet) => (ws ? rows(ws).map((r) => Array.from(r, (v) => cellText(v))) : []);

  const nameSheet = sheet(/namelist/i) ?? wb.worksheets[0];
  const employees = parseEmployeeRows(toTable(nameSheet));

  const parseFramework = (ws: ExcelJS.Worksheet | undefined, layout: "core" | "mgr" | "func"): ParsedCompetency[] => {
    if (!ws) return [];
    const t = rows(ws).slice(1);
    const comps: ParsedCompetency[] = [];
    let sub: string | null = null;
    for (const r of t) {
      const name = cellText(r[0]).replace(/\s+/g, " ").trim();
      if (name && !/^executive/i.test(name)) {
        comps.push({ name, definition: cellText(r[1]).trim(), indicators: [] });
        sub = null;
      }
      const cur = comps[comps.length - 1];
      if (!cur) continue;
      if (layout === "func") {
        const sc = parseInt(cellText(r[2]), 10);
        if (sc) cur.indicators.push({ subCompetency: null, score: sc, levelDescription: cellText(r[3]).trim(), behaviors: cellText(r[4]).trim(), example: cellText(r[5]).trim() || null });
      } else {
        if (cellText(r[2]).trim()) sub = cellText(r[2]).trim();
        const sc = parseInt(cellText(r[3]), 10);
        if (sc) cur.indicators.push({
          subCompetency: sub, score: sc, levelDescription: cellText(r[4]).trim(),
          behaviors: (layout === "core" ? cellText(r[6]) || cellText(r[5]) : cellText(r[5])).trim(),
          example: null,
        });
      }
    }
    return comps;
  };
  const core = parseFramework(sheet(/core/i), "core");
  const managerial = parseFramework(sheet(/^managerial/i), "mgr");
  const functional = parseFramework(sheet(/fu.?ctional/i), "func");

  // Managerial expected levels per job level (2nd table of "Map Level")
  const mapRows = rows(sheet(/map level/i)!);
  const levelCols: [number, JobLevel][] = [[2, "SENIOR"], [3, "TEAM_LEAD"], [4, "MANAGER"], [5, "DIRECTOR"], [6, "SPECIALIST"], [7, "SPECIALIST_LEAD"], [8, "EXPERTISE"]];
  const headerRows = mapRows.map((r, i) => (/^competency$/i.test(cellText(r[0]).trim()) ? i : -1)).filter((i) => i >= 0);
  const scoreTableStart = headerRows[headerRows.length - 1] ?? -1;
  const managerialExpected: Record<string, Partial<Record<JobLevel, number>>> = {};
  for (const r of mapRows.slice(scoreTableStart + 1, scoreTableStart + 5)) {
    const name = cellText(r[0]).trim();
    if (!name) continue;
    managerialExpected[name] = {};
    for (const [ci, lvl] of levelCols) {
      const v = num(r[ci]);
      if (v) managerialExpected[name][lvl] = v;
    }
  }
  const coreExpected: Record<string, number> = {};
  for (const r of mapRows.slice(1, 5)) if (cellText(r[0]).trim()) coreExpected[cellText(r[0]).trim()] = num(r[1]) ?? 3;

  // Results (Self / Manager / expected)
  const res = rows(sheet(/result/i)!);
  const results: ParsedResult[] = [];
  for (const r of res.slice(2)) {
    const code = cellText(r[1]).replace(/\.0$/, "").trim();
    if (!/^\d{3,4}$/.test(code)) continue;
    const range = (a: number, b: number) => Array.from({ length: b - a + 1 }, (_, i) => num(r[a + i]));
    results.push({
      employeeCode: code, coreExpected: num(r[10]), self: range(11, 23), managerialExpected: range(24, 27), manager: range(28, 40),
    });
  }
  return { employees, core, managerial, functional, managerialExpected, coreExpected, results };
}
