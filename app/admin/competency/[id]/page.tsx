import { notFound } from "next/navigation";
import { eq } from "drizzle-orm";
import { db, schema } from "@/db";
import { getLang, requireRole } from "@/lib/session";
import { tr } from "@/lib/i18n";
import { saveCompetency, saveIndicators } from "../../actions";
import { Card, PageHead } from "@/components/ui";
import { Submit } from "@/components/client";

export default async function EditCompetency({ params }: { params: Promise<{ id: string }> }) {
  await requireRole("ADMIN");
  const lang = await getLang();
  const t = tr(lang);
  const { id } = await params;
  const isNew = id === "new";
  const c = isNew ? undefined : await db.query.competencies.findFirst({ where: eq(schema.competencies.id, id), with: { indicators: true } });
  if (!isNew && !c) notFound();
  const tracks = await db.query.functionalTracks.findMany();
  const inds = [...(c?.indicators ?? [])].sort((a, b) => (a.subCompetency ?? "").localeCompare(b.subCompetency ?? "") || b.score - a.score);
  return (
    <>
      <PageHead crumbs={[{ label: "Competency", href: "/admin/competency" }, { label: c?.nameEn ?? t("ใหม่", "New") }]} title={c?.nameEn ?? t("เพิ่ม Competency", "Add Competency")} />
      <Card title={t("ข้อมูล Competency", "Competency details")}>
        <form action={saveCompetency} className="form">
          {c && <input type="hidden" name="id" value={c.id} />}
          <div className="grid g4">
            <div className="field"><label>Code</label><input className="input" name="code" required defaultValue={c?.code} /></div>
            <div className="field"><label>{t("กลุ่ม", "Group")}</label><select className="select" name="group" defaultValue={c?.group ?? "CORE"}><option>CORE</option><option>MANAGERIAL</option><option>FUNCTIONAL</option></select></div>
            <div className="field"><label>Functional track</label><select className="select" name="trackId" defaultValue={c?.trackId ?? ""}><option value="">—</option>{tracks.map((x) => <option key={x.id} value={x.id}>{x.name}</option>)}</select></div>
            <div className="field"><label>{t("ลำดับ", "Order")}</label><input className="input" type="number" name="order" defaultValue={c?.order ?? 0} /></div>
            <div className="field"><label>Name (EN)</label><input className="input" name="nameEn" required defaultValue={c?.nameEn} /></div>
            <div className="field"><label>ชื่อ (TH)</label><input className="input" name="nameTh" defaultValue={c?.nameTh} /></div>
          </div>
          <div className="field"><label>{t("นิยาม", "Definition")}</label><textarea className="textarea" name="definition" required defaultValue={c?.definition} /></div>
          <label className="check"><input type="checkbox" name="active" defaultChecked={c?.active ?? true} /> Active</label>
          <div className="row end"><Submit>{t("บันทึก", "Save")}</Submit></div>
        </form>
      </Card>
      {c && (
        <Card title={t("พฤติกรรมชี้วัด (Behavioral Indicators)", "Behavioral Indicators")} sub={t("แต่ละระดับคะแนน 1–4 (แยกตาม Sub-competency ได้)", "One row per score 1–4 (optionally per sub-competency)")}>
          <form action={saveIndicators} className="stack">
            <input type="hidden" name="competencyId" value={c.id} />
            {inds.map((b) => (
              <div key={b.id} className="list-item" style={{ alignItems: "flex-start", flexDirection: "column" }}>
                <input type="hidden" name="bid" value={b.id} />
                <div className="row" style={{ width: "100%" }}><b style={{ fontSize: 18, color: "var(--primary)", width: 24 }}>{b.score}</b><input className="input sm" name={`sub_${b.id}`} defaultValue={b.subCompetency ?? ""} placeholder="Sub-competency" style={{ flex: 1 }} /><label className="check xs"><input type="checkbox" name={`del_${b.id}`} value="1" /> {t("ลบ", "Delete")}</label></div>
                <div className="grid g2" style={{ width: "100%" }}><textarea className="textarea" name={`desc_${b.id}`} defaultValue={b.levelDescription} rows={3} /><textarea className="textarea" name={`beh_${b.id}`} defaultValue={b.behaviors} rows={3} /></div>
              </div>
            ))}
            <div className="list-item" style={{ flexDirection: "column", alignItems: "stretch" }}>
              <b className="small">{t("เพิ่ม BI ใหม่", "Add indicator")}</b>
              <div className="row"><select name="newScore" className="select sm">{[4, 3, 2, 1].map((n) => <option key={n}>{n}</option>)}</select><input className="input sm" name="newSub" placeholder="Sub-competency" style={{ flex: 1 }} /></div>
              <div className="grid g2"><textarea className="textarea" name="newDesc" placeholder={t("คำอธิบายระดับ", "Level description")} rows={2} /><textarea className="textarea" name="newBeh" placeholder={t("พฤติกรรม / ตัวอย่าง", "Behaviors / examples")} rows={2} /></div>
            </div>
            <div className="row end"><Submit>{t("บันทึก BI", "Save indicators")}</Submit></div>
          </form>
        </Card>
      )}
    </>
  );
}
