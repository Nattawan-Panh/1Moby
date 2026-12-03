import { notFound } from "next/navigation";
import { eq } from "drizzle-orm";
import { Gift } from "lucide-react";
import { db, schema } from "@/db";
import { getLang, requireUser } from "@/lib/session";
import { tr } from "@/lib/i18n";
import { pointBalance } from "@/lib/services/gamification";
import { redeemReward } from "../../actions";
import { Card, PageHead, Badge } from "@/components/ui";
import { Submit } from "@/components/client";

export default async function RewardDetail({ params }: { params: Promise<{ id: string }> }) {
  const user = await requireUser();
  const lang = await getLang();
  const t = tr(lang);
  const { id } = await params;
  const r = await db.query.rewards.findFirst({ where: eq(schema.rewards.id, id) });
  if (!r) notFound();
  const balance = await pointBalance(user.id);
  const ok = balance >= r.pointsCost && r.stock > 0 && r.active;
  return (
    <>
      <PageHead crumbs={[{ label: t("รางวัล", "Rewards"), href: "/me/rewards" }, { label: r.name }]} title={lang === "th" ? r.nameTh ?? r.name : r.name} />
      <div className="grid g2">
        <div className="card" style={{ background: `linear-gradient(135deg, ${r.color}, #1d1f2a)`, minHeight: 280, display: "grid", placeItems: "center", color: "#fff" }}><Gift size={90} style={{ opacity: 0.7 }} /></div>
        <Card title={t("ยืนยันการแลกรางวัล", "Redeem Confirmation")}>
          <div className="row"><Badge tone="yellow">{r.tier}</Badge><span className="muted small">Stock: {r.stock}</span></div>
          <p className="mt12">{r.description}</p>
          <div className="divider" />
          <dl className="kv">
            <dt>{t("แต้มที่ใช้", "Cost")}</dt><dd>{r.pointsCost.toLocaleString()} P</dd>
            <dt>{t("แต้มคงเหลือ", "Your balance")}</dt><dd>{balance.toLocaleString()} P</dd>
            <dt>{t("หลังแลก", "After redeem")}</dt><dd style={{ color: ok ? "var(--green)" : "var(--red)" }}>{(balance - r.pointsCost).toLocaleString()} P</dd>
          </dl>
          <form action={redeemReward} className="form mt16">
            <input type="hidden" name="rewardId" value={r.id} />
            <div className="field"><label>{t("หมายเหตุถึง HR (ไม่บังคับ)", "Note to HR (optional)")}</label><input className="input" name="note" placeholder={t("เช่น ไซซ์เสื้อ L", "e.g. hoodie size L")} /></div>
            <Submit className="btn btn-orange" disabled={!ok} confirm={t(`ยืนยันใช้ ${r.pointsCost} แต้ม?`, `Spend ${r.pointsCost} points?`)}>{ok ? t("ยืนยันแลกรางวัล", "Confirm redemption") : t("แต้มไม่พอหรือของหมด", "Not enough points or out of stock")}</Submit>
          </form>
        </Card>
      </div>
    </>
  );
}
