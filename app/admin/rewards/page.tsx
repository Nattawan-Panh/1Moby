import { desc } from "drizzle-orm";
import { Plus } from "lucide-react";
import { db, schema } from "@/db";
import { getLang, requireRole } from "@/lib/session";
import { tr } from "@/lib/i18n";
import { saveReward, updateRedemption } from "../actions";
import { Card, Tabs, Kpi, Badge, StatusBadge, fullName, fmtDate, Empty } from "@/components/ui";
import { Modal, Submit } from "@/components/client";
import { REWARD_TIERS } from "@/lib/constants";

export default async function AdminRewards({ searchParams }: { searchParams: Promise<{ tab?: string }> }) {
  await requireRole("ADMIN");
  const lang = await getLang();
  const t = tr(lang);
  const { tab = "approval" } = await searchParams;
  const rewards = await db.query.rewards.findMany({ orderBy: (r, { asc }) => [asc(r.pointsCost)] });
  const reds = await db.query.redemptions.findMany({ with: { user: true, reward: true }, orderBy: [desc(schema.redemptions.createdAt)] });
  const list = tab === "approval" ? reds.filter((r) => r.status === "PENDING") : tab === "pickup" ? reds.filter((r) => ["APPROVED", "READY"].includes(r.status)) : reds;
  type R = (typeof rewards)[number];
  const form = (r?: R) => (
    <form action={saveReward} className="form">{r && <input type="hidden" name="id" value={r.id} />}
      <div className="grid g2"><div className="field"><label>Name (EN)</label><input className="input" name="name" required defaultValue={r?.name} /></div><div className="field"><label>ชื่อ (TH)</label><input className="input" name="nameTh" defaultValue={r?.nameTh ?? ""} /></div></div>
      <div className="field"><label>Description</label><input className="input" name="description" required defaultValue={r?.description} /></div>
      <div className="grid g4"><div className="field"><label>Tier</label><select className="select" name="tier" defaultValue={r?.tier ?? "BRONZE"}>{REWARD_TIERS.map((x) => <option key={x.code}>{x.code}</option>)}</select></div>
        <div className="field"><label>{t("แต้ม", "Points")}</label><input className="input" type="number" name="pointsCost" defaultValue={r?.pointsCost ?? 300} /></div>
        <div className="field"><label>Stock</label><input className="input" type="number" name="stock" defaultValue={r?.stock ?? 10} /></div>
        <div className="field"><label>Color</label><input className="input" type="color" name="color" defaultValue={r?.color ?? "#FC4C02"} style={{ height: 40 }} /></div></div>
      <label className="check"><input type="checkbox" name="active" defaultChecked={r?.active ?? true} /> Active</label><Submit>{t("บันทึก", "Save")}</Submit>
    </form>
  );
  const action = (id: string, status: string, label: string, cls: string) => (
    <form action={updateRedemption}><input type="hidden" name="id" value={id} /><input type="hidden" name="status" value={status} /><input type="hidden" name="return" value={`/admin/rewards?tab=${tab}`} /><Submit className={`btn btn-sm ${cls}`}>{label}</Submit></form>
  );
  return (
    <>
      <div className="grid g4">
        <Kpi label={t("รออนุมัติ", "Pending approval")} value={reds.filter((r) => r.status === "PENDING").length} tone="yellow" />
        <Kpi label={t("รอรับของ", "Pending pickup")} value={reds.filter((r) => ["APPROVED", "READY"].includes(r.status)).length} tone="purple" />
        <Kpi label={t("รับของแล้ว", "Picked up")} value={reds.filter((r) => r.status === "PICKED_UP").length} tone="green" />
        <Kpi label={t("ของใกล้หมด (≤3)", "Low stock (≤3)")} value={rewards.filter((r) => r.stock <= 3 && r.active).length} tone="red" />
      </div>
      <Card>
        <Tabs active={tab} items={[{ key: "approval", label: t("อนุมัติการแลก", "Reward Approval"), href: "/admin/rewards", count: reds.filter((r) => r.status === "PENDING").length }, { key: "pickup", label: t("จัดการการรับของ", "Pickup Management"), href: "/admin/rewards?tab=pickup" }, { key: "history", label: t("ประวัติการแลก", "Redemption History"), href: "/admin/rewards?tab=history" }, { key: "catalog", label: t("แคตตาล็อกรางวัล", "Reward Catalog"), href: "/admin/rewards?tab=catalog" }]} />
        <div className="mt12">
          {tab === "catalog" ? <>
            <div className="row end"><Modal trigger={<><Plus /> {t("เพิ่มรางวัล", "Add reward")}</>} title={t("รางวัล", "Reward")} wide>{form()}</Modal></div>
            <table className="t mt12"><thead><tr><th /><th>{t("รางวัล", "Reward")}</th><th>Tier</th><th className="center">{t("แต้ม", "Points")}</th><th className="center">Stock</th><th>Status</th><th /></tr></thead>
              <tbody>{rewards.map((r) => <tr key={r.id}><td><span className="avatar sm" style={{ background: r.color }}>🎁</span></td><td><b>{r.name}</b><div className="xs muted">{r.description}</div></td><td><Badge tone="yellow">{r.tier}</Badge></td><td className="center">{r.pointsCost.toLocaleString()}</td>
                <td className="center"><b style={{ color: r.stock <= 3 ? "var(--red)" : undefined }}>{r.stock}</b></td><td><Badge tone={r.active ? "green" : "gray"}>{r.active ? "Active" : "Off"}</Badge></td><td><Modal trigger={t("แก้ไข", "Edit")} triggerClass="btn btn-outline btn-sm" title={r.name} wide>{form(r)}</Modal></td></tr>)}</tbody></table>
          </> : list.length ? (
            <table className="t"><thead><tr><th>{t("พนักงาน", "Employee")}</th><th>{t("รางวัล", "Reward")}</th><th className="center">{t("แต้ม", "Points")}</th><th>{t("วันที่ขอ", "Requested")}</th><th>Status</th><th>{t("ดำเนินการ", "Action")}</th></tr></thead>
              <tbody>{list.map((r) => (
                <tr key={r.id}><td><b className="small">{fullName(r.user)}</b><div className="xs muted">{r.user.department}</div></td><td><b className="small">{r.reward.name}</b>{r.note && <div className="xs muted">“{r.note}”</div>}</td><td className="center">{r.points}</td><td className="small">{fmtDate(r.createdAt, lang)}</td>
                  <td><StatusBadge status={r.status} lang={lang} /></td>
                  <td><div className="row" style={{ gap: 4 }}>
                    {r.status === "PENDING" && <>{action(r.id, "APPROVED", t("อนุมัติ", "Approve"), "btn-success")}{action(r.id, "REJECTED", t("ปฏิเสธ", "Reject"), "btn-danger")}</>}
                    {r.status === "APPROVED" && action(r.id, "READY", t("พร้อมให้รับ", "Mark ready"), "btn-primary")}
                    {r.status === "READY" && action(r.id, "PICKED_UP", t("รับของแล้ว", "Picked up"), "btn-success")}
                  </div></td></tr>
              ))}</tbody></table>
          ) : <Empty title={t("ไม่มีรายการ", "Nothing here")} />}
        </div>
      </Card>
    </>
  );
}
