import Link from "next/link";
import { desc, eq } from "drizzle-orm";
import { Gift, PlusCircle, ArrowRight, CheckCircle2, Star, Clock } from "lucide-react";
import { db, schema } from "@/db";
import { getLang, requireUser } from "@/lib/session";
import { tr } from "@/lib/i18n";
import { pointBalance, expiringSoon } from "@/lib/services/gamification";
import { cancelRedemption } from "../actions";
import { Card, Kpi, Tabs, StatusBadge, Bar, Empty, fmtDate, Badge } from "@/components/ui";
import { Submit } from "@/components/client";
import { REWARD_TIERS } from "@/lib/constants";

export default async function Rewards({ searchParams }: { searchParams: Promise<{ tab?: string; tier?: string }> }) {
  const user = await requireUser();
  const lang = await getLang();
  const t = tr(lang);
  const { tab = "catalog", tier = "" } = await searchParams;
  const balance = await pointBalance(user.id);
  const expiring = await expiringSoon(user.id, 60);
  const rewards = (await db.query.rewards.findMany({ where: eq(schema.rewards.active, true), orderBy: (r, { asc }) => [asc(r.pointsCost)] })).filter((r) => !tier || r.tier === tier);
  const reds = await db.query.redemptions.findMany({ where: eq(schema.redemptions.userId, user.id), with: { reward: true }, orderBy: [desc(schema.redemptions.createdAt)] });
  const lifetime = (await db.query.pointTransactions.findMany({ where: eq(schema.pointTransactions.userId, user.id) })).filter((x) => x.amount > 0 && x.sourceType !== "REFUND").reduce((a, x) => a + x.amount, 0);
  const curTier = [...REWARD_TIERS].reverse().find((x) => lifetime >= x.min) ?? null;
  const nextTier = REWARD_TIERS.find((x) => lifetime < x.min);
  const list = tab === "pickup" ? reds.filter((r) => r.status === "READY" || r.status === "APPROVED") : tab === "approval" ? reds.filter((r) => r.status === "PENDING") : reds;

  return (
    <>
      <div className="grid g5">
        <Kpi label={t("แต้มที่ใช้ได้", "Available Points")} value={balance.toLocaleString()} hint="pts" icon={<PlusCircle />} />
        <Kpi label={t("แลกแล้ว", "Rewards Redeemed")} value={reds.filter((r) => r.status === "PICKED_UP").length} hint={t("รายการ", "items")} icon={<Gift />} tone="green" />
        <Kpi label={t("รอรับของ", "Pending Pickup")} value={reds.filter((r) => r.status === "READY" || r.status === "APPROVED").length} hint={t("รายการ", "items")} icon={<ArrowRight />} tone="orange" />
        <Kpi label={t("รออนุมัติ", "Pending Approval")} value={reds.filter((r) => r.status === "PENDING").length} hint={t("รายการ", "items")} icon={<CheckCircle2 />} tone="purple" />
        <section className="card points-card"><div className="xs" style={{ opacity: 0.8, letterSpacing: ".06em" }}>{t("แต้มของคุณ", "YOUR POINT BALANCE")}</div><div className="big">{balance.toLocaleString()} P</div></section>
      </div>
      <div className="grid g-main">
        <Card>
          <Tabs active={tab} items={[
            { key: "catalog", label: t("แคตตาล็อกรางวัล", "Reward Catalog"), href: "/me/rewards" },
            { key: "pickup", label: t("รอรับของ", "Pending Pickup"), href: "/me/rewards?tab=pickup" },
            { key: "approval", label: t("รออนุมัติ", "Pending Approval"), href: "/me/rewards?tab=approval" },
            { key: "history", label: t("ประวัติการแลก", "Reward History"), href: "/me/rewards/history" },
          ]} />
          {tab === "catalog" ? (
            <>
              <div className="row wrap mt12">{[{ code: "", en: t("ทั้งหมด", "All") }, ...REWARD_TIERS].map((x) => <Link key={x.code} href={`/me/rewards${x.code ? `?tier=${x.code}` : ""}`} className={`btn btn-sm ${tier === x.code ? "btn-primary" : "btn-outline"}`}>{x.en}</Link>)}</div>
              <div className="grid g4 mt16">{rewards.map((r) => (
                <div key={r.id} className="card course-card" style={{ boxShadow: "none" }}>
                  <div className="course-cover" style={{ background: `linear-gradient(135deg, ${r.color}, #1d1f2a)`, height: 96 }}><span className="badge" style={{ background: "#fff", color: r.color, alignSelf: "flex-start" }}>{r.tier}</span><Gift size={28} style={{ alignSelf: "flex-end", opacity: 0.6 }} /></div>
                  <div className="course-body">
                    <div className="row between"><b className="small">{lang === "th" ? r.nameTh ?? r.name : r.name}</b><b style={{ color: "var(--primary)", whiteSpace: "nowrap" }}>{r.pointsCost.toLocaleString()} P</b></div>
                    <span className="xs muted">Stock: {r.stock}</span><p className="xs muted">{r.description}</p>
                    <Link href={`/me/rewards/${r.id}`} className={`btn btn-sm btn-block ${balance >= r.pointsCost && r.stock > 0 ? "btn-primary" : "btn-outline"}`} style={{ marginTop: "auto" }}>
                      {r.stock <= 0 ? t("หมด", "Out of stock") : balance >= r.pointsCost ? t("แลก", "Redeem") : t(`ขาด ${r.pointsCost - balance} P`, `Need ${r.pointsCost - balance} P`)}
                    </Link>
                  </div>
                </div>
              ))}</div>
            </>
          ) : list.length ? (
            <table className="t mt12"><thead><tr><th>{t("รางวัล", "Reward")}</th><th>{t("แต้ม", "Points")}</th><th>{t("วันที่ขอ", "Requested")}</th><th>{t("สถานะ", "Status")}</th><th /></tr></thead>
              <tbody>{list.map((r) => (
                <tr key={r.id}><td><b>{r.reward.name}</b>{r.note && <div className="xs muted">{r.note}</div>}</td><td>{r.points}</td><td>{fmtDate(r.createdAt, lang)}</td><td><StatusBadge status={r.status} lang={lang} /></td>
                  <td className="right">{r.status === "PENDING" && <form action={cancelRedemption}><input type="hidden" name="id" value={r.id} /><Submit className="btn btn-outline btn-sm" confirm={t("ยกเลิกคำขอและคืนแต้ม?", "Cancel and refund points?")}>{t("ยกเลิก", "Cancel")}</Submit></form>}
                    {r.status === "READY" && <span className="xs muted">{t("รับได้ที่ฝ่าย HR ชั้น 30", "Pick up at HR, 30th floor")}</span>}</td></tr>
              ))}</tbody></table>
          ) : <Empty title={t("ไม่มีรายการ", "Nothing here")} />}
        </Card>
        <div className="stack">
          <Card>
            <div className="row"><Star size={18} color="var(--yellow)" /><b>{curTier ? `${curTier.en} Tier` : "Starter"}</b></div>
            <div className="xs muted mt8">{lifetime.toLocaleString()} / {(nextTier?.min ?? lifetime).toLocaleString()} P {nextTier ? `${t("ถึง", "to")} ${nextTier.en}` : ""}</div>
            <div className="mt8"><Bar value={nextTier ? (lifetime / nextTier.min) * 100 : 100} tone="yellow" /></div>
          </Card>
          <section className="card" style={{ background: "var(--yellow-50)", borderColor: "#ffe2a8" }}>
            <b className="row"><Clock size={16} color="var(--orange)" /> {t("แต้มหมดอายุ", "Points Expiry")}</b>
            <p className="small mt8">{t(`มี ${expiring} แต้มจะหมดอายุภายใน 60 วัน`, `${expiring} points will expire within 60 days.`)}</p>
          </section>
          <Card title={t("กติกาการแลกรางวัล", "Redemption Rules")}>
            <ul className="small muted" style={{ margin: 0, paddingLeft: 18 }}>
              <li>{t("ทุกคำขอต้องได้รับอนุมัติจาก Admin", "All redemptions require Admin approval")}</li>
              <li>{t("เมื่ออนุมัติแล้วจะย้ายไป 'รอรับของ'", "Approved items move to Pending Pickup")}</li>
              <li>{t("ยกเลิกได้ก่อนอนุมัติ (คืนแต้ม)", "Cancel before approval for a refund")}</li>
              <li>{t("แต้มที่หมดอายุใช้แลกไม่ได้", "Expired points cannot be redeemed")}</li>
            </ul>
          </Card>
          <Card title={t("แลกล่าสุด", "Recently Redeemed")}>
            {reds.slice(0, 4).map((r) => <div key={r.id} className="row between small" style={{ marginBottom: 8 }}><div><b>{r.reward.name}</b><div><StatusBadge status={r.status} lang={lang} /></div></div><div className="right"><b style={{ color: "var(--primary)" }}>{r.points} P</b><div className="xs muted">{fmtDate(r.createdAt, lang)}</div></div></div>)}
            {!reds.length && <span className="muted small">–</span>}
          </Card>
        </div>
      </div>
    </>
  );
}
