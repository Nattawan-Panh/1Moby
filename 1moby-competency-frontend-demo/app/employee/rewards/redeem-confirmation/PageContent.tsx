"use client";

import Link from "next/link";
import { useSearchParams, useRouter } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { useLanguage } from "@/providers/LanguageProvider";

type Localized = { th: string; en: string };

type Reward = {
  id: number;
  name: Localized;
  description: Localized;
  points: number;
  stock: number;
  icon: string;
  color: string;
};

type Redemption = {
  id: string;
  rewardId: number;
  rewardName: string;
  points: number;
  date: string;
  status: "Pending Pickup" | "Picked Up";
};

const CLAIMED_KEY = "1moby-employee-claimed-missions";
const REDEMPTIONS_KEY = "1moby-employee-redemptions";

const missionPoints: Record<number, number> = {
  1: 25,
  2: 50,
  3: 100,
  4: 75,
};

const rewards: Reward[] = [
  {
    id: 1,
    name: { th: "คูปองกาแฟ", en: "Coffee Voucher" },
    description: { th: "ใช้คูปองนี้แลกรับกาแฟแสนสดชื่น", en: "Enjoy a refreshing coffee with this voucher." },
    points: 50,
    stock: 20,
    icon: "☕",
    color: "#fff3dc",
  },
  {
    id: 2,
    name: { th: "กล่องขนม", en: "Snack Box" },
    description: { th: "กล่องขนมแสนอร่อยเพื่อเติมความสดใสให้วันของคุณ", en: "A delicious snack box to brighten your day." },
    points: 75,
    stock: 15,
    icon: "🍪",
    color: "#fff0e7",
  },
  {
    id: 3,
    name: { th: "เสื้อยืด 1Moby", en: "1Moby T-Shirt" },
    description: { th: "แสดงความเป็นชาว 1Moby ด้วยเสื้อยืดรุ่นพิเศษ", en: "Show your 1Moby spirit with an exclusive T-shirt." },
    points: 150,
    stock: 10,
    icon: "👕",
    color: "#e6f0ff",
  },
  {
    id: 4,
    name: { th: "บัตรของขวัญ", en: "Gift Card" },
    description: { th: "นำคะแนนที่สะสมมาแลกเป็นบัตรของขวัญ", en: "Exchange your hard-earned points for a gift card." },
    points: 200,
    stock: 5,
    icon: "🎁",
    color: "#f1e8ff",
  },
];

function getTotalXP(): number {
  try {
    const claimed = JSON.parse(
      localStorage.getItem(CLAIMED_KEY) || "[]"
    );

    if (!Array.isArray(claimed)) return 0;

    const uniqueIds = [...new Set(claimed)];

    return uniqueIds.reduce(
      (total: number, id) =>
        total + (missionPoints[Number(id)] || 0),
      0
    );
  } catch {
    return 0;
  }
}

function getRedemptions(): Redemption[] {
  try {
    const stored = JSON.parse(
      localStorage.getItem(REDEMPTIONS_KEY) || "[]"
    );

    return Array.isArray(stored) ? stored : [];
  } catch {
    return [];
  }
}

function RedeemConfirmationContent() {
  const router = useRouter();
  const { text } = useLanguage();
  const searchParams = useSearchParams();

  const rewardId = Number(searchParams.get("rewardId"));

  const reward = rewards.find((item) => item.id === rewardId);

  const [totalXP, setTotalXP] = useState(0);
  const [redemptions, setRedemptions] = useState<Redemption[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    setTotalXP(getTotalXP());
    setRedemptions(getRedemptions());
    setLoaded(true);
  }, []);

  if (!reward) {
    return (
      <main className="confirmation-page">
        <div className="confirmation-card">
          <h2>{text({ th: "ไม่พบของรางวัล", en: "Reward Not Found" })}</h2>
          <p>{text({ th: "ไม่พบของรางวัลที่เลือก", en: "The selected reward could not be found." })}</p>

          <Link href="/employee/rewards">
            {text({ th: "← กลับไปหน้าของรางวัล", en: "← Back to Rewards" })}
          </Link>
        </div>

        <style jsx>{`
          .confirmation-page {
            padding: 32px;
          }

          .confirmation-card {
            background: white;
            border: 1px solid #e2e8f0;
            border-radius: 16px;
            padding: 32px;
          }
        `}</style>
      </main>
    );
  }

  const spentPoints = redemptions.reduce(
    (total, item) => total + item.points,
    0
  );

  const availablePoints = Math.max(0, totalXP - spentPoints);

  const redeemedCount = redemptions.filter(
    (item) => item.rewardId === reward.id
  ).length;

  const remainingStock = Math.max(
    0,
    reward.stock - redeemedCount
  );

  const enoughPoints = availablePoints >= reward.points;
  const inStock = remainingStock > 0;
  const canRedeem = loaded && enoughPoints && inStock;

  const remainingAfterRedeem = Math.max(
    0,
    availablePoints - reward.points
  );

  function confirmRedemption() {
    if (!reward || !canRedeem || processing || success) return;

    setProcessing(true);

    // อ่านข้อมูลล่าสุดอีกครั้งก่อนหักคะแนน
    const latestXP = getTotalXP();
    const latestRedemptions = getRedemptions();

    const latestSpent = latestRedemptions.reduce(
      (total, item) => total + item.points,
      0
    );

    const latestAvailable = Math.max(
      0,
      latestXP - latestSpent
    );

    const latestRedeemedCount = latestRedemptions.filter(
      (item) => item.rewardId === reward.id
    ).length;

    if (latestAvailable < reward.points) {
      alert(text({ th: "คุณมีคะแนนไม่เพียงพอ", en: "You do not have enough points." }));

      setTotalXP(latestXP);
      setRedemptions(latestRedemptions);
      setProcessing(false);
      return;
    }

    if (latestRedeemedCount >= reward.stock) {
      alert(text({ th: "ของรางวัลนี้หมดแล้ว", en: "This reward is out of stock." }));

      setRedemptions(latestRedemptions);
      setProcessing(false);
      return;
    }

    const newRedemption: Redemption = {
      id: crypto.randomUUID(),
      rewardId: reward.id,
      rewardName: reward.name.en,
      points: reward.points,
      date: new Date().toISOString(),
      status: "Pending Pickup",
    };

    const updatedRedemptions = [
      ...latestRedemptions,
      newRedemption,
    ];

    localStorage.setItem(
      REDEMPTIONS_KEY,
      JSON.stringify(updatedRedemptions)
    );

    setRedemptions(updatedRedemptions);
    setTotalXP(latestXP);
    setSuccess(true);
    setProcessing(false);
  }

  return (
    <main className="confirmation-page">
      <div className="breadcrumb">
        <Link href="/employee/rewards">{text({ th: "ของรางวัล", en: "Rewards" })}</Link>
        <span>/</span>
        <Link
          href={`/employee/rewards/reward-detail?rewardId=${reward.id}`}
        >
          {text({ th: "รายละเอียดของรางวัล", en: "Reward Detail" })}
        </Link>
        <span>/</span>
        <span>{text({ th: "ยืนยันการแลกรางวัล", en: "Redeem Confirmation" })}</span>
      </div>

      <div className="page-heading">
        <div>
          <h1>{text({ th: "ยืนยันการแลกรางวัล", en: "Redeem Confirmation" })}</h1>
          <p>
            {text({ th: "ตรวจสอบรายละเอียดของรางวัลก่อนยืนยันการแลก", en: "Review your reward details before confirming redemption." })}
          </p>
        </div>

        <Link
          href={`/employee/rewards/reward-detail?rewardId=${reward.id}`}
        >
          {text({ th: "← กลับไปหน้ารายละเอียดของรางวัล", en: "← Back to Reward Detail" })}
        </Link>
      </div>

      {success ? (
        <section className="card success-card">
          <div className="success-icon">✓</div>

          <h2>{text({ th: "แลกรางวัลสำเร็จ!", en: "Redemption Successful!" })}</h2>

          <p>
            {text({ th: "คุณแลกรางวัลสำเร็จแล้ว:", en: "You have successfully redeemed" })}{" "}
            <strong>{text(reward.name)}</strong>.
          </p>

          <div
            className="reward-preview"
            style={{ background: reward.color }}
          >
            {reward.icon}
          </div>

          <h3>{text(reward.name)}</h3>

          <p className="success-message">
            {text({ th: "เพิ่มของรางวัลของคุณในรายการรอรับแล้ว", en: "Your reward has been added to Pending Pickup." })}
          </p>

          <div className="success-actions">
            <Link
              href="/employee/rewards/pending-pickup"
              className="primary-link"
            >
              {text({ th: "ดูรายการรอรับ →", en: "View Pending Pickup →" })}
            </Link>

            <Link
              href="/employee/rewards/reward-history"
              className="secondary-link"
            >
              {text({ th: "ดูประวัติการแลกรางวัล", en: "View Reward History" })}
            </Link>
          </div>
        </section>
      ) : (
        <div className="confirmation-grid">
          <section className="card reward-card">
            <div
              className="reward-preview"
              style={{ background: reward.color }}
            >
              {reward.icon}
            </div>

            <h2>{text(reward.name)}</h2>

            <p>{text(reward.description)}</p>

            <div className="divider" />

            <div className="info-row">
              <span>{text({ th: "คะแนนที่ต้องใช้", en: "Points Required" })}</span>
              <strong className="orange">
                ⭐ {reward.points} XP
              </strong>
            </div>

            <div className="info-row">
              <span>{text({ th: "จำนวนคงเหลือ", en: "Available Stock" })}</span>
              <strong className={inStock ? "green" : "red"}>
                {remainingStock} {text({ th: "ชิ้น", en: "remaining" })}
              </strong>
            </div>

            <div className="info-row">
              <span>{text({ th: "สถานะของรางวัล", en: "Reward Status" })}</span>
              <strong className={inStock ? "green" : "red"}>
                {inStock ? text({ th: "พร้อมแลก", en: "Available" }) : text({ th: "สินค้าหมด", en: "Out of Stock" })}
              </strong>
            </div>
          </section>

          <section className="card summary-card">
            <h2>{text({ th: "สรุปการแลกรางวัล", en: "Redemption Summary" })}</h2>

            <p>
              {text({ th: "โปรดยืนยันว่าคุณต้องการแลกของรางวัลนี้", en: "Please confirm that you want to redeem this reward." })}
            </p>

            <div className="divider" />

            <div className="info-row">
              <span>{text({ th: "XP ที่ได้รับทั้งหมด", en: "Total XP Earned" })}</span>
              <strong>{loaded ? totalXP : "—"} XP</strong>
            </div>

            <div className="info-row">
              <span>{text({ th: "คะแนนที่ใช้ไปแล้ว", en: "Points Already Spent" })}</span>
              <strong>{loaded ? spentPoints : "—"} XP</strong>
            </div>

            <div className="info-row">
              <span>{text({ th: "คะแนนที่ใช้ได้", en: "Available Points" })}</span>
              <strong className="blue">
                {loaded ? availablePoints : "—"} XP
              </strong>
            </div>

            <div className="info-row">
              <span>{text({ th: "คะแนนที่ใช้แลก", en: "Redemption Cost" })}</span>
              <strong className="red">
                -{reward.points} XP
              </strong>
            </div>

            <div className="divider" />

            <div className="remaining-box">
              <span>{text({ th: "คะแนนคงเหลือหลังแลก", en: "Points After Redemption" })}</span>

              <strong>
                {loaded ? remainingAfterRedeem : "—"} XP
              </strong>
            </div>

            {!inStock && (
              <div className="notice error">
                {text({ th: "ขณะนี้ของรางวัลนี้หมด", en: "This reward is currently out of stock." })}
              </div>
            )}

            {inStock && !enoughPoints && loaded && (
              <div className="notice warning">
                {text({ th: `คุณต้องสะสมเพิ่มอีก ${reward.points - availablePoints} XP เพื่อแลกรางวัลนี้`, en: `You need ${reward.points - availablePoints} more XP to redeem this reward.` })}
              </div>
            )}

            {canRedeem && (
              <div className="notice success-notice">
                {text({ th: "คุณมีคะแนนเพียงพอสำหรับแลกรางวัลนี้", en: "You have enough points to redeem this reward." })}
              </div>
            )}

            <button
              type="button"
              className="confirm-button"
              disabled={!canRedeem || processing}
              onClick={confirmRedemption}
            >
              {processing
                ? text({ th: "กำลังดำเนินการ...", en: "Processing..." })
                : !inStock
                ? text({ th: "สินค้าหมด", en: "Out of Stock" })
                : !enoughPoints
                ? text({ th: "คะแนนไม่เพียงพอ", en: "Not Enough Points" })
                : text({ th: `ยืนยันการแลก (${reward.points} XP)`, en: `Confirm Redemption (${reward.points} XP)` })}
            </button>

            <button
              type="button"
              className="cancel-button"
              onClick={() =>
                router.push(
                  `/employee/rewards/reward-detail?rewardId=${reward.id}`
                )
              }
            >
              {text({ th: "ยกเลิก", en: "Cancel" })}
            </button>

            <p className="help-text">
              {text({ th: "ระบบจะหักคะแนนหลังจากที่คุณยืนยันเท่านั้น จากนั้นของรางวัลจะปรากฏในรายการรอรับ", en: "Points will only be deducted after you confirm. Your reward will then appear in Pending Pickup." })}
            </p>
          </section>
        </div>
      )}

      <style jsx>{`
        .confirmation-page {
          padding: 28px 32px;
          color: var(--text, #172033);
        }

        .breadcrumb {
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
          margin-bottom: 24px;
          color: var(--muted, #718096);
          font-size: 14px;
        }

        .page-heading {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 20px;
          margin-bottom: 28px;
        }

        h1 {
          margin: 0 0 10px;
          font-size: 30px;
          font-weight: 800;
        }

        .page-heading p,
        .summary-card > p,
        .reward-card > p {
          color: var(--muted, #718096);
          line-height: 1.7;
        }

        .confirmation-grid {
          display: grid;
          grid-template-columns: 1fr 1.3fr;
          gap: 24px;
          align-items: start;
        }

        .card {
          background: var(--surface, #fff);
          border: 1px solid var(--border, #e2e8f0);
          border-radius: 16px;
          padding: 32px;
        }

        .reward-card {
          text-align: center;
        }

        .reward-preview {
          width: 130px;
          height: 130px;
          margin: 0 auto 24px;
          border-radius: 24px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 68px;
        }

        .reward-card h2 {
          font-size: 26px;
          margin-bottom: 12px;
        }

        .summary-card h2 {
          font-size: 22px;
          margin: 0 0 18px;
        }

        .divider {
          height: 1px;
          background: var(--border, #e2e8f0);
          margin: 28px 0;
        }

        .info-row {
          display: flex;
          justify-content: space-between;
          gap: 16px;
          margin-top: 22px;
          text-align: left;
        }

        .info-row span {
          color: var(--muted, #718096);
        }

        .orange {
          color: #f59e0b;
        }

        .green {
          color: #059669;
        }

        .red {
          color: #ef4444;
        }

        .blue {
          color: #0066ff;
        }

        .remaining-box {
          display: flex;
          justify-content: space-between;
          gap: 16px;
          align-items: center;
          background: #eff6ff;
          color: #005bea;
          padding: 20px;
          border-radius: 10px;
        }

        .remaining-box strong {
          font-size: 22px;
        }

        .notice {
          padding: 14px 16px;
          border-radius: 10px;
          margin-top: 24px;
          font-size: 14px;
        }

        .success-notice {
          background: #dcfce7;
          color: #15803d;
        }

        .warning {
          background: #fef3c7;
          color: #92400e;
        }

        .error {
          background: #fee2e2;
          color: #b91c1c;
        }

        .confirm-button {
          display: block;
          width: 100%;
          padding: 16px;
          margin-top: 24px;
          border: none;
          border-radius: 10px;
          background: #0066ff;
          color: white;
          font-size: 16px;
          font-weight: 700;
          cursor: pointer;
        }

        .confirm-button:hover:not(:disabled) {
          background: #0052cc;
        }

        .confirm-button:disabled {
          background: #cbd5e1;
          cursor: not-allowed;
        }

        .cancel-button {
          display: block;
          width: 100%;
          padding: 15px;
          margin-top: 12px;
          border: 1px solid #cbd5e1;
          border-radius: 10px;
          background: transparent;
          color: var(--text, #172033);
          font-size: 15px;
          font-weight: 600;
          cursor: pointer;
        }

        .cancel-button:hover {
          background: #f1f5f9;
        }

        .help-text {
          text-align: center;
          font-size: 13px;
          margin-top: 20px;
          line-height: 1.7;
        }

        .success-card {
          max-width: 650px;
          margin: 0 auto;
          text-align: center;
        }

        .success-icon {
          width: 80px;
          height: 80px;
          border-radius: 50%;
          background: #dcfce7;
          color: #059669;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 44px;
          font-weight: 800;
          margin: 0 auto 24px;
        }

        .success-card h2 {
          font-size: 28px;
          margin-bottom: 12px;
        }

        .success-card > p {
          color: var(--muted, #718096);
          line-height: 1.7;
        }

        .success-card .reward-preview {
          margin-top: 28px;
        }

        .success-card h3 {
          font-size: 22px;
        }

        .success-message {
          color: #059669 !important;
        }

        .success-actions {
          display: flex;
          flex-direction: column;
          gap: 12px;
          margin-top: 28px;
        }

        @media (max-width: 900px) {
          .confirmation-grid {
            grid-template-columns: 1fr;
          }

          .page-heading {
            flex-direction: column;
          }
        }

        @media (max-width: 600px) {
          .confirmation-page {
            padding: 18px;
          }

          .card {
            padding: 22px;
          }

          h1 {
            font-size: 25px;
          }
        }
      `}</style>

      <style jsx global>{`
        .confirmation-page a {
          color: #0066ff;
          text-decoration: none;
        }

        .confirmation-page a:hover {
          text-decoration: underline;
        }

        .confirmation-page .primary-link {
          display: block;
          padding: 15px;
          border-radius: 10px;
          background: #0066ff;
          color: white;
          font-weight: 700;
          text-align: center;
        }

        .confirmation-page .primary-link:hover {
          background: #0052cc;
          text-decoration: none;
        }

        .confirmation-page .secondary-link {
          display: block;
          padding: 15px;
          border: 1px solid #cbd5e1;
          border-radius: 10px;
          text-align: center;
          font-weight: 600;
        }
      `}</style>
    </main>
  );
}

function RedeemLoading() {
  const { text } = useLanguage();
  return <>{text({ th: "กำลังโหลดรายละเอียดการแลกรางวัล...", en: "Loading redemption details..." })}</>;
}

export default function RedeemConfirmationPage() {
  return (
    <Suspense
      fallback={
        <div style={{ padding: 32 }}>
          <RedeemLoading />
        </div>
      }
    >
      <RedeemConfirmationContent />
    </Suspense>
  );
}