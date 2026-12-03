"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/providers/LanguageProvider";

type Reward = {
  id: number;
  name: string;
  description: string;
  points: number;
  icon: string;
  stock: number;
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
    name: "Coffee Voucher",
    description: "Enjoy a free cup of coffee.",
    points: 50,
    icon: "☕",
    stock: 20,
  },
  {
    id: 2,
    name: "Snack Box",
    description: "A delicious snack box.",
    points: 75,
    icon: "🍪",
    stock: 15,
  },
  {
    id: 3,
    name: "1Moby T-Shirt",
    description: "Exclusive 1Moby merchandise.",
    points: 150,
    icon: "👕",
    stock: 10,
  },
  {
    id: 4,
    name: "Gift Card",
    description: "A special gift card reward.",
    points: 200,
    icon: "🎁",
    stock: 5,
  },
];

export default function RewardsPage() {
  const { text } = useLanguage();
  const [totalXP, setTotalXP] = useState(0);
  const [redemptions, setRedemptions] = useState<Redemption[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [message, setMessage] = useState("");

  const rewardNames: Record<number, { th: string; en: string }> = {
    1: { th: "คูปองกาแฟ", en: "Coffee Voucher" },
    2: { th: "กล่องขนม", en: "Snack Box" },
    3: { th: "เสื้อยืด 1Moby", en: "1Moby T-Shirt" },
    4: { th: "บัตรของขวัญ", en: "Gift Card" },
  };
  const rewardDescriptions: Record<number, { th: string; en: string }> = {
    1: { th: "รับกาแฟฟรีหนึ่งแก้ว", en: "Enjoy a free cup of coffee." },
    2: { th: "กล่องขนมแสนอร่อย", en: "A delicious snack box." },
    3: { th: "สินค้าพิเศษจาก 1Moby", en: "Exclusive 1Moby merchandise." },
    4: { th: "บัตรของขวัญสุดพิเศษ", en: "A special gift card reward." },
  };

  useEffect(() => {
    try {
      const claimedRaw = localStorage.getItem(CLAIMED_KEY);
      const parsedClaimed: unknown = claimedRaw ? JSON.parse(claimedRaw) : [];

      const claimedIds = Array.isArray(parsedClaimed)
        ? [...new Set(parsedClaimed)].filter(
            (id): id is number => typeof id === "number" && id in missionPoints,
          )
        : [];

      const earned = claimedIds.reduce((sum, id) => sum + missionPoints[id], 0);

      setTotalXP(earned);

      const savedRedemptions = localStorage.getItem(REDEMPTIONS_KEY);
      const parsedRedemptions: unknown = savedRedemptions
        ? JSON.parse(savedRedemptions)
        : [];

      if (Array.isArray(parsedRedemptions)) {
        setRedemptions(
          parsedRedemptions.filter(
            (item): item is Redemption =>
              typeof item === "object" &&
              item !== null &&
              typeof item.id === "string" &&
              typeof item.rewardId === "number" &&
              typeof item.rewardName === "string" &&
              typeof item.points === "number" &&
              Number.isFinite(item.points) &&
              item.points >= 0 &&
              typeof item.date === "string" &&
              (item.status === "Pending Pickup" || item.status === "Picked Up"),
          ),
        );
      }
    } catch (error) {
      console.error("Unable to load rewards:", error);
    } finally {
      setLoaded(true);
    }
  }, []);

  const spentPoints = redemptions.reduce((sum, item) => sum + item.points, 0);

  const availablePoints = Math.max(0, totalXP - spentPoints);

  const redeemReward = (reward: Reward) => {
    setMessage("");

    if (availablePoints < reward.points) {
      setMessage(text({ th: "คะแนนของคุณไม่เพียงพอ", en: "You do not have enough points." }));
      return;
    }

    const redeemedCount = redemptions.filter(
      (item) => item.rewardId === reward.id,
    ).length;

    if (redeemedCount >= reward.stock) {
      setMessage(text({ th: "รางวัลนี้หมดแล้ว", en: "This reward is out of stock." }));
      return;
    }

    const confirmed = window.confirm(
      text({ th: `ต้องการแลก ${rewardNames[reward.id].th} ด้วย ${reward.points} XP หรือไม่?`, en: `Redeem ${reward.name} for ${reward.points} XP?` }),
    );

    if (!confirmed) return;

    const newRedemption: Redemption = {
      id: crypto.randomUUID(),
      rewardId: reward.id,
      rewardName: reward.name,
      points: reward.points,
      date: new Date().toISOString(),
      status: "Pending Pickup",
    };

    const updated = [newRedemption, ...redemptions];

    setRedemptions(updated);
    localStorage.setItem(REDEMPTIONS_KEY, JSON.stringify(updated));
    setMessage(text({ th: `แลก ${rewardNames[reward.id].th} สำเร็จ!`, en: `Successfully redeemed ${reward.name}!` }));
  };

  if (!loaded) {
    return <p>{text({ th: "กำลังโหลดรางวัล...", en: "Loading rewards..." })}</p>;
  }

  return (
    <div className="rewards-page">
      <header className="page-header">
        <div>
          <h1>{text({ th: "ของรางวัล", en: "Rewards" })}</h1>
          <p>{text({ th: "แลกคะแนนสะสมของคุณเป็นของรางวัลที่น่าสนใจ", en: "Redeem your earned points for exciting rewards." })}</p>
        </div>

        <div className="header-links">
          <Link href="/employee/rewards/pending-pickup">{text({ th: "รอรับของ →", en: "Pending Pickup →" })}</Link>
          <Link href="/employee/rewards/reward-history">{text({ th: "ประวัติการแลกรางวัล →", en: "Reward History →" })}</Link>
        </div>
      </header>

      <section className="points-summary">
        <div>
          <span>{text({ th: "คะแนนที่ใช้ได้", en: "Available Points" })}</span>
          <strong>{availablePoints} XP</strong>
        </div>

        <div>
          <span>{text({ th: "XP ที่ได้รับทั้งหมด", en: "Total XP Earned" })}</span>
          <strong>{totalXP} XP</strong>
        </div>

        <div>
          <span>{text({ th: "คะแนนที่ใช้ไป", en: "Points Spent" })}</span>
          <strong>{spentPoints} XP</strong>
        </div>

        <div>
          <span>{text({ th: "รอรับของ", en: "Pending Pickup" })}</span>
          <strong>
            {
              redemptions.filter((item) => item.status === "Pending Pickup")
                .length
            }
          </strong>
        </div>
      </section>

      {message && (
        <div className="message" role="status">
          {message}
        </div>
      )}

      <section className="rewards-section">
        <div className="section-heading">
          <h2>{text({ th: "รายการของรางวัล", en: "Reward Catalog" })}</h2>
          <span>{text({ th: `มีของรางวัล ${rewards.length} รายการ`, en: `${rewards.length} rewards available` })}</span>
        </div>

        <div className="rewards-grid">
          {rewards.map((reward) => {
            const redeemedCount = redemptions.filter(
              (item) => item.rewardId === reward.id,
            ).length;

            const remainingStock = Math.max(0, reward.stock - redeemedCount);

            const canAfford = availablePoints >= reward.points;
            const inStock = remainingStock > 0;

            return (
              <article className="reward-card" key={reward.id}>
                <div className="reward-icon">{reward.icon}</div>

                <h3>{text(rewardNames[reward.id])}</h3>
                <p>{text(rewardDescriptions[reward.id])}</p>

                <div className="reward-details">
                  <strong>⭐ {reward.points} XP</strong>
                  <span>{text({ th: `เหลือ ${remainingStock} ชิ้น`, en: `${remainingStock} left` })}</span>
                </div>

                <Link
                  href={`/employee/rewards/reward-detail?rewardId=${reward.id}`}
                  className="reward-detail-button"
                >
                  {text({ th: "ดูรายละเอียด →", en: "View Details →" })}
                </Link>
              </article>
            );
          })}
        </div>
      </section>

      <style jsx>{`
        .rewards-page {
          width: 100%;
          min-width: 0;
          padding: 8px 0 40px;
        }

        .page-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 20px;
          margin-bottom: 26px;
        }

        .page-header h1 {
          font-size: 28px;
          margin: 0 0 8px;
        }

        .page-header p {
          color: var(--muted);
          margin: 0;
          font-size: 14px;
        }

        .header-links {
          display: flex;
          gap: 18px;
          flex-wrap: wrap;
        }

        .points-summary {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 16px;
          margin-bottom: 26px;
        }

        .points-summary > div,
        .reward-card {
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: 12px;
        }

        .points-summary > div {
          padding: 22px;
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .points-summary span {
          color: var(--muted);
          font-size: 13px;
        }

        .points-summary strong {
          font-size: 25px;
        }

        .message {
          padding: 14px 18px;
          background: rgba(16, 185, 129, 0.1);
          color: #059669;
          border-radius: 8px;
          margin-bottom: 20px;
        }

        .section-heading {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 16px;
          margin-bottom: 18px;
        }

        .section-heading h2 {
          margin: 0;
          font-size: 20px;
        }

        .section-heading span {
          color: var(--muted);
          font-size: 13px;
        }

        .rewards-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 18px;
        }

        .reward-card {
          padding: 24px;
          display: flex;
          flex-direction: column;
          min-width: 0;
        }

        .reward-icon {
          width: 76px;
          height: 76px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 16px;
          background: rgba(0, 107, 255, 0.1);
          font-size: 38px;
          margin-bottom: 20px;
        }

        .reward-card h3 {
          margin: 0 0 10px;
          font-size: 18px;
        }

        .reward-card p {
          color: var(--muted);
          font-size: 14px;
          line-height: 1.6;
          flex: 1;
        }

        .reward-details {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 12px;
          margin: 22px 0;
        }

        .reward-details strong {
          color: #f59e0b;
        }

        .reward-details span {
          color: var(--muted);
          font-size: 13px;
        }

        .reward-card button {
          width: 100%;
          border: none;
          background: var(--primary);
          color: white;
          padding: 12px;
          border-radius: 8px;
          font-weight: 600;
          cursor: pointer;
        }

        .reward-card button:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }

        @media (max-width: 1100px) {
          .points-summary {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .rewards-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (max-width: 650px) {
          .page-header {
            flex-direction: column;
            align-items: stretch;
          }

          .points-summary,
          .rewards-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      <style jsx global>{`
        .rewards-page .header-links a {
          color: var(--primary);
          text-decoration: none;
          font-size: 14px;
          font-weight: 600;
        }
        .rewards-page .reward-detail-button {
          display: block;
          width: 100%;
          padding: 12px;
          border-radius: 8px;
          background: var(--primary);
          color: white;
          text-align: center;
          text-decoration: none;
          font-weight: 600;
        }

        .rewards-page .reward-detail-button:hover {
          opacity: 0.9;
        }
      `}</style>
    </div>
  );
}
