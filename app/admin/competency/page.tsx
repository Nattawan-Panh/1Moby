import Link from "next/link";
import { eq } from "drizzle-orm";
import { Plus } from "lucide-react";
import { db, schema } from "@/db";
import { getLang, requireRole } from "@/lib/session";
import { tr } from "@/lib/i18n";
import { saveExpectedLevels, saveWeights } from "../actions";
import { Card, Tabs, GroupTag, Badge } from "@/components/ui";
import { Submit } from "@/components/client";
import { GROUPS, LEVELS, RATING_SCALE } from "@/lib/constants";

export default async function AdminCompetency({ searchParams }: { searchParams: Promise<{ tab?: string }> }) {
  await requireRole("ADMIN");
  const lang = await getLang();
  const t = tr(lang);
  const { tab = "framework" } = await searchParams;
  const comps = await db.query.competencies.findMany({ with: { indicators: true, expected: true, track: true }, orderBy: (c, { asc }) => [asc(c.order)] });
  const weights = await db.query.weightSettings.findMany();
  return (
    <>
      <Tabs active={tab} items={[
        { key: "framework", label: "Competency Framework", href: "/admin/competency" },
        { key: "expected", label: t("ระดับคาดหวัง (Expected Level)", "Expected Level"), href: "/admin/competency?tab=expected" },
        { key: "weights", label: t("น้ำหนักคะแนน (Weighting)", "Weighting"), href: "/admin/competency?tab=weights" },
        { key: "scale", label: "Rating Scale", href: "/admin/competency?tab=scale" },
      ]} />
      {tab === "framework" && (
        <>
          <div className="row end"><Link href="/admin/competency/new" className="btn btn-primary"><Plus /> {t("เพิ่ม Competency", "Add Competency")}</Link></div>
          {GROUPS.map((g) => (
            <Card key={g.code} title={<span className="row"><GroupTag group={g.code} /><b>{lang === "th" ? g.th : g.en}</b></span>} action={<span className="muted small">{comps.filter((c) => c.group === g.code).length} competencies</span>}>
              <table className="t"><thead><tr><th>Code</th><th>Competency</th><th>{t("นิยาม", "Definition")}</th><th className="center">BI</th><th>{t("ใช้กับระดับ", "Applies to")}</th><th>Status</th><th /></tr></thead>
                <tbody>{comps.filter((c) => c.group === g.code).map((c) => (
                  <tr key={c.id}><td className="small">{c.code}</td><td><b>{c.nameEn}</b><div className="xs muted">{c.nameTh}{c.track ? ` · ${c.track.name}` : ""}</div></td>
                    <td className="small muted" style={{ maxWidth: 420 }}>{c.definition.slice(0, 140)}{c.definition.length > 140 ? "…" : ""}</td><td className="center">{c.indicators.length}</td>
                    <td className="xs">{c.expected.length === LEVELS.length ? t("ทุกระดับ", "All levels") : c.expected.map((e) => LEVELS.find((l) => l.code === e.level)?.en).join(", ")}</td>
                    <td><Badge tone={c.active ? "green" : "gray"}>{c.active ? "Active" : "Inactive"}</Badge></td><td><Link href={`/admin/competency/${c.id}`} className="btn btn-outline btn-sm">{t("แก้ไข", "Edit")}</Link></td></tr>
                ))}</tbody></table>
            </Card>
          ))}
        </>
      )}
      {tab === "expected" && (
        <Card title={t("ระดับคาดหวังตามระดับงาน", "Expected level by job level")} sub={t("เว้นว่าง = ไม่ประเมินสมรรถนะนั้นในระดับนี้ (เช่น Executive ไม่ประเมิน Managerial) — การเปลี่ยนแปลงมีผลกับแบบประเมินที่สร้างใหม่", "Blank = not assessed at that level (e.g. Executive has no Managerial). Changes apply to newly created assessments.")}>
          <form action={saveExpectedLevels}>
            <div className="table-wrap"><table className="t"><thead><tr><th>Competency</th>{LEVELS.map((l) => <th key={l.code} className="center">{l.en}</th>)}</tr></thead>
              <tbody>{comps.filter((c) => c.active).map((c) => (
                <tr key={c.id}><td><GroupTag group={c.group} /> <b className="small">{c.nameEn}</b></td>
                  {LEVELS.map((l) => <td key={l.code} className="center"><select name={`e|${c.id}|${l.code}`} className="select sm" defaultValue={String(c.expected.find((e) => e.level === l.code)?.expected ?? "")}>
                    <option value="">–</option>{[1, 2, 3, 4].map((n) => <option key={n} value={n}>{n}</option>)}</select></td>)}</tr>
              ))}</tbody></table></div>
            <div className="row end mt12"><Submit>{t("บันทึกระดับคาดหวัง", "Save expected levels")}</Submit></div>
          </form>
        </Card>
      )}
      {tab === "weights" && (
        <Card title={t("น้ำหนักคะแนน (KPI + Competency)", "Score weighting (KPI + Competency)")} sub={t("คะแนนรวม = KPI × w + Competency × w · Competency = Core/Managerial/Functional ถ่วงน้ำหนัก (กลุ่มที่ไม่ได้ประเมินจะถูกตัดออกและเฉลี่ยใหม่)", "Final = KPI × w + Competency × w · Competency = weighted Core/Managerial/Functional (groups not assessed are excluded and re-normalized)")}>
          <form action={saveWeights}>
            <table className="t"><thead><tr><th>Level</th><th className="center">KPI %</th><th className="center">Competency %</th><th className="center">Core %</th><th className="center">Managerial %</th><th className="center">Functional %</th></tr></thead>
              <tbody>{LEVELS.map((l) => { const w = weights.find((x) => x.level === l.code); return (
                <tr key={l.code}><td><b>{l.en}</b><input type="hidden" name="level" value={l.code} /></td>
                  {[["kpi", w?.kpiWeight ?? 50], ["comp", w?.competencyWeight ?? 50], ["core", w?.coreWeight ?? 40], ["mgr", w?.managerialWeight ?? 30], ["func", w?.functionalWeight ?? 30]].map(([k, v]) => (
                    <td key={k as string} className="center"><input className="input sm" style={{ width: 80 }} type="number" min={0} max={100} name={`${k}_${l.code}`} defaultValue={v as number} /></td>))}</tr>
              ); })}</tbody></table>
            <div className="row end mt12"><Submit>{t("บันทึกน้ำหนัก", "Save weighting")}</Submit></div>
          </form>
        </Card>
      )}
      {tab === "scale" && (
        <Card title="Rating Scale 1–4" sub={t("ไม่มีทศนิยม (.5)", "No decimals (.5)")}>
          <table className="t"><tbody>{RATING_SCALE.map((r) => <tr key={r.score}><td><b style={{ fontSize: 20, color: "var(--primary)" }}>{r.score}</b></td><td><b>{r.en}</b></td><td>{r.th}</td></tr>)}</tbody></table>
          <div className="divider" />
          <b>Gap Analysis = Manager Score − Expected</b>
          <table className="t mt8"><tbody><tr><td><Badge tone="red">Critical</Badge></td><td>Gap ≤ −1</td><td>{t("ต่ำกว่ามาตรฐาน ต้องพัฒนา", "Below standard, must develop")}</td></tr><tr><td><Badge tone="yellow">Development</Badge></td><td>−0.9 … −0.1</td><td>{t("ควรพัฒนา", "Should develop")}</td></tr><tr><td><Badge tone="green">Competency Fit</Badge></td><td>0</td><td>{t("ตรงตามมาตรฐาน", "Meets standard")}</td></tr><tr><td><Badge tone="blue">Strength</Badge></td><td>&gt; 0</td><td>{t("สูงกว่ามาตรฐาน", "Above standard")}</td></tr></tbody></table>
        </Card>
      )}
    </>
  );
}
