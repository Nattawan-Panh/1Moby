"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { useLanguage } from "@/providers/LanguageProvider";

type Reward = {
  id: number;
  name: string;
  description: string;
  points: number;
  stock: number;
  icon: string;
  category: string;
  color: string;
  details: string[];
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
    description: "Enjoy a refreshing coffee with this voucher.",
    points: 50,
    stock: 20,
    icon: "☕",
    category: "Food & Beverage",
    color: "#fff3dc",
    details: [
      "Redeem this voucher for one coffee.",
      "Available while supplies last.",
      "Show your redemption record when collecting your reward.",
    ],
  },
  {
    id: 2,
    name: "Snack Box",
    description: "A delicious snack box to brighten your day.",
    points: 75,
    stock: 15,
    icon: "🍪",
    category: "Food & Beverage",
    color: "#fff0e7",
    details: [
      "Receive one snack box.",
      "Snack selection depends on availability.",
      "Collect your reward after successful redemption.",
    ],
  },
  {
    id: 3,
    name: "1Moby T-Shirt",
    description: "Show your 1Moby spirit with an exclusive T-shirt.",
    points: 150,
    stock: 10,
    icon: "👕",
    category: "Merchandise",
    color: "#e6f0ff",
    details: [
      "Receive one 1Moby T-shirt.",
      "Size availability may vary.",
      "Contact the reward administrator for pickup details.",
    ],
  },
  {
    id: 4,
    name: "Gift Card",
    description: "Exchange your hard-earned points for a gift card.",
    points: 200,
    stock: 5,
    icon: "🎁",
    category: "Gift",
    color: "#f1e8ff",
    details: [
      "Receive one gift card.",
      "Gift card availability is limited.",
      "Pickup information will appear in Pending Pickup.",
    ],
  },
];

function readRedemptions(): Redemption[] {
  try {
    const stored = JSON.parse(localStorage.getItem(REDEMPTIONS_KEY) || "[]");

    return Array.isArray(stored) ? stored : [];
  } catch {
    return [];
  }
}

function readTotalXP(): number {
  try {
    const claimed = JSON.parse(localStorage.getItem(CLAIMED_KEY) || "[]");

    if (!Array.isArray(claimed)) return 0;

    return claimed.reduce(
      (total: number, id: number) => total + (missionPoints[id] || 0),
      0,
    );
  } catch {
    return 0;
  }
}

export default function RewardDetailPage() {
  const searchParams = useSearchParams();
  const { text } = useLanguage();

  const rewardId = Number(searchParams.get("rewardId") || 1);

  const reward = rewards.find((item) => item.id === rewardId);


  const localizedName = (item: Reward) => text({
    th: ({1: "คูปองกาแฟ", 2: "กล่องขนม", 3: "เสื้อยืด 1Moby", 4: "บัตรของขวัญ"} as Record<number, string>)[item.id] ?? item.name,
    en: item.name,
  });
  const localizedDescription = (item: Reward) => text({
    th: ({1: "เพลิดเพลินกับกาแฟสดชื่นด้วยคูปองนี้", 2: "กล่องขนมแสนอร่อยเพื่อเติมความสดใสให้วันของคุณ", 3: "แสดงความเป็นชาว 1Moby ด้วยเสื้อยืดรุ่นพิเศษ", 4: "แลกคะแนนที่สะสมมาเป็นบัตรของขวัญ"} as Record<number, string>)[item.id] ?? item.description,
    en: item.description,
  });
  const localizedCategory = (category: string) => text({
    th: ({"Food & Beverage": "อาหารและเครื่องดื่ม", Merchandise: "สินค้าที่ระลึก", Gift: "ของขวัญ"} as Record<string, string>)[category] ?? category,
    en: category,
  });
  const localizedDetail = (item: Reward, index: number) => text({
    th: ({
      1: ["แลกคูปองนี้เพื่อรับกาแฟ 1 แก้ว", "มีให้แลกจนกว่าสินค้าจะหมด", "แสดงประวัติการแลกรางวัลเมื่อมารับของ"],
      2: ["รับกล่องขนม 1 กล่อง", "รายการขนมขึ้นอยู่กับสินค้าที่มี", "รับของรางวัลหลังแลกสำเร็จ"],
      3: ["รับเสื้อยืด 1Moby 1 ตัว", "ขนาดเสื้อที่มีอาจแตกต่างกัน", "ติดต่อผู้ดูแลของรางวัลเพื่อสอบถามรายละเอียดการรับ"],
      4: ["รับบัตรของขวัญ 1 ใบ", "บัตรของขวัญมีจำนวนจำกัด", "ข้อมูลการรับจะแสดงในหน้ารอรับของรางวัล"],
    } as Record<number, string[]>)[item.id]?.[index] ?? item.details[index],
    en: item.details[index],
  });

  const [totalXP, setTotalXP] = useState(0);
  const [redemptions, setRedemptions] = useState<Redemption[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setTotalXP(readTotalXP());
    setRedemptions(readRedemptions());
    setLoaded(true);
  }, []);

  if (!reward) {
    return (
      <main className="reward-detail-page">
        <div className="card empty-state">
          <h2>{text({ th: "ไม่พบของรางวัล", en: "Reward Not Found" })}</h2>
          <p>{text({ th: "ไม่พบของรางวัลที่ต้องการ", en: "The requested reward could not be found." })}</p>

          <Link href="/employee/rewards" className="primary-button">
            {text({ th: "กลับไปหน้าของรางวัล", en: "Back to Rewards" })}
          </Link>
        </div>

        <style jsx>{`
          .reward-detail-page {
            padding: 32px;
          }

          .card {
            background: var(--surface, white);
            border: 1px solid var(--border, #e2e8f0);
            border-radius: 16px;
            padding: 32px;
          }

          .empty-state {
            text-align: center;
          }
        `}</style>
      </main>
    );
  }

  const spentPoints = redemptions.reduce(
    (total, item) => total + item.points,
    0,
  );

  const availablePoints = Math.max(0, totalXP - spentPoints);

  const redeemedCount = redemptions.filter(
    (item) => item.rewardId === reward.id,
  ).length;

  const remainingStock = Math.max(0, reward.stock - redeemedCount);

  const enoughPoints = availablePoints >= reward.points;
  const inStock = remainingStock > 0;
  const canRedeem = enoughPoints && inStock;

  function handleRedeem() {
    if (!reward || !loaded || !canRedeem) return;

    // อ่านข้อมูลล่าสุดอีกครั้งก่อนแลกรางวัล
    const latestXP = readTotalXP();
    const latestRedemptions = readRedemptions();

    const latestSpent = latestRedemptions.reduce(
      (total, item) => total + item.points,
      0,
    );

    const latestAvailable = Math.max(0, latestXP - latestSpent);

    const latestRedeemedCount = latestRedemptions.filter(
      (item) => item.rewardId === reward.id,
    ).length;

    if (latestAvailable < reward.points) {
      alert(text({ th: "คุณมีคะแนนไม่เพียงพอ", en: "You do not have enough points." }));
      setTotalXP(latestXP);
      setRedemptions(latestRedemptions);
      return;
    }

    if (latestRedeemedCount >= reward.stock) {
      alert(text({ th: "ของรางวัลนี้หมดแล้ว", en: "This reward is out of stock." }));
      setRedemptions(latestRedemptions);
      return;
    }

    const confirmed = window.confirm(
      text({ th: `ต้องการแลก ${localizedName(reward)} ด้วย ${reward.points} XP หรือไม่?`, en: `Redeem ${reward.name} for ${reward.points} XP?` }),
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

    const updated = [...latestRedemptions, newRedemption];

    localStorage.setItem(REDEMPTIONS_KEY, JSON.stringify(updated));

    setRedemptions(updated);
    setTotalXP(latestXP);

    // ส่งไปหน้ารับรางวัลที่รอดำเนินการ
    window.location.href = "/employee/rewards/pending-pickup";
  }

  return (
    <main className="reward-detail-page">
      <div className="breadcrumb">
        <Link href="/employee/rewards">{text({ th: "ของรางวัล", en: "Rewards" })}</Link>
        <span>/</span>
        <span>{text({ th: "รายละเอียดของรางวัล", en: "Reward Detail" })}</span>
      </div>

      <div className="page-heading">
        <div>
          <h1>{text({ th: "รายละเอียดของรางวัล", en: "Reward Detail" })}</h1>
          <p>{text({ th: "ดูข้อมูลของรางวัลและใช้คะแนนแลกรางวัล", en: "View reward information and redeem using your points." })}</p>
        </div>

        <Link href="/employee/rewards" className="back-link">
          ← {text({ th: "กลับไปหน้าของรางวัล", en: "Back to Rewards" })}
        </Link>
      </div>

      <div className="detail-grid">
        <section className="card reward-card">
          <div
            className="reward-icon"
            style={{ backgroundColor: reward.color }}
          >
            {reward.icon}
          </div>

          <span className="category">{localizedCategory(reward.category)}</span>

          <h2>{localizedName(reward)}</h2>

          <p className="description">{localizedDescription(reward)}</p>

          <div className="divider" />

          <div className="info-row">
            <span>{text({ th: "คะแนนที่ต้องใช้", en: "Points Required" })}</span>
            <strong className="points">⭐ {reward.points} XP</strong>
          </div>

          <div className="info-row">
            <span>{text({ th: "จำนวนคงเหลือ", en: "Available Stock" })}</span>
            <strong className={remainingStock > 0 ? "stock-ok" : "stock-empty"}>
              {remainingStock} {text({ th: "ชิ้น", en: "remaining" })}
            </strong>
          </div>

          <div className="info-row">
            <span>{text({ th: "สถานะของรางวัล", en: "Reward Status" })}</span>
            <strong className={remainingStock > 0 ? "stock-ok" : "stock-empty"}>
              {remainingStock > 0 ? text({ th: "พร้อมแลก", en: "Available" }) : text({ th: "สินค้าหมด", en: "Out of Stock" })}
            </strong>
          </div>
        </section>

        <section className="card information-card">
          <h2>{text({ th: "เกี่ยวกับของรางวัลนี้", en: "About This Reward" })}</h2>

          <p>{localizedDescription(reward)}</p>

          <div className="divider" />

          <h3>{text({ th: "ข้อมูลของรางวัล", en: "Reward Information" })}</h3>

          <ul>
            {reward.details.map((detail, index) => (
              <li key={index}>{localizedDetail(reward, index)}</li>
            ))}
          </ul>

          <div className="divider" />

          <h3>{text({ th: "คะแนนของคุณ", en: "Your Points" })}</h3>

          <div className="points-summary">
            <div>
              <span>{text({ th: "XP ที่ได้รับทั้งหมด", en: "Total XP Earned" })}</span>
              <strong>{loaded ? totalXP : "—"} XP</strong>
            </div>

            <div>
              <span>{text({ th: "คะแนนที่ใช้ไป", en: "Points Spent" })}</span>
              <strong>{loaded ? spentPoints : "—"} XP</strong>
            </div>

            <div className="available-row">
              <span>{text({ th: "คะแนนที่ใช้ได้", en: "Available Points" })}</span>
              <strong>{loaded ? availablePoints : "—"} XP</strong>
            </div>
          </div>

          {!inStock && (
            <div className="notice error">
              {text({ th: "ของรางวัลนี้หมดชั่วคราว", en: "This reward is currently out of stock." })}
            </div>
          )}

          {inStock && !enoughPoints && loaded && (
            <div className="notice warning">
              {text({ th: `คุณต้องมีอีก ${reward.points - availablePoints} XP เพื่อแลกของรางวัลนี้`, en: `You need ${reward.points - availablePoints} more XP to redeem this reward.` })}
            </div>
          )}

          {canRedeem && loaded && (
            <div className="notice success">
              {text({ th: "คุณมีคะแนนเพียงพอสำหรับแลกของรางวัลนี้!", en: "You have enough points to redeem this reward!" })}
            </div>
          )}

          <button
            type="button"
            className="redeem-button"
            disabled={!loaded || !canRedeem}
            onClick={() => {
              window.location.href = `/employee/rewards/redeem-confirmation?rewardId=${reward.id}`;
            }}
          >
            {!inStock
              ? text({ th: "สินค้าหมด", en: "Out of Stock" })
              : !enoughPoints
                ? text({ th: "คะแนนไม่เพียงพอ", en: "Not Enough Points" })
                : text({ th: `แลกด้วย ${reward.points} XP`, en: `Redeem for ${reward.points} XP` })}
          </button>

          <div className="footer-links">
            <Link href="/employee/rewards/pending-pickup">
              {text({ th: "รอรับของรางวัล", en: "Pending Pickup" })} →
            </Link>

            <Link href="/employee/rewards/reward-history">
              {text({ th: "ประวัติการแลกรางวัล", en: "Reward History" })} →
            </Link>
          </div>
        </section>
      </div>

      <style jsx>{`
        .reward-detail-page {
          padding: 28px 32px;
          color: var(--text, #172033);
        }

        .breadcrumb {
          display: flex;
          align-items: center;
          gap: 12px;
          color: var(--muted, #718096);
          font-size: 14px;
          margin-bottom: 24px;
        }

        .page-heading {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 20px;
          margin-bottom: 28px;
        }

        h1 {
          margin: 0 0 10px;
          font-size: 30px;
          font-weight: 800;
        }

        .page-heading p {
          margin: 0;
          color: var(--muted, #718096);
        }

        .detail-grid {
          display: grid;
          grid-template-columns: 1fr 1.3fr;
          gap: 24px;
          align-items: start;
        }

        .card {
          background: var(--surface, #ffffff);
          border: 1px solid var(--border, #e2e8f0);
          border-radius: 16px;
          padding: 32px;
        }

        .reward-card {
          text-align: center;
        }

        .reward-icon {
          width: 130px;
          height: 130px;
          border-radius: 24px;
          display: flex;
          justify-content: center;
          align-items: center;
          font-size: 68px;
          margin: 0 auto 24px;
        }

        .category {
          display: inline-block;
          background: #eaf2ff;
          color: #0066ff;
          padding: 7px 14px;
          border-radius: 8px;
          font-size: 13px;
          font-weight: 600;
        }

        .reward-card h2 {
          font-size: 26px;
          margin: 20px 0 12px;
        }

        .description {
          color: var(--muted, #718096);
          line-height: 1.7;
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
          margin-top: 20px;
          text-align: left;
        }

        .info-row span {
          color: var(--muted, #718096);
        }

        .points {
          color: #f59e0b;
        }

        .stock-ok {
          color: #059669;
        }

        .stock-empty {
          color: #ef4444;
        }

        .information-card h2 {
          margin: 0 0 18px;
          font-size: 22px;
        }

        .information-card h3 {
          margin: 0 0 18px;
          font-size: 19px;
        }

        .information-card p {
          color: var(--muted, #718096);
          line-height: 1.8;
        }

        ul {
          padding-left: 22px;
          color: var(--muted, #718096);
          line-height: 2;
        }

        .points-summary {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .points-summary > div {
          display: flex;
          justify-content: space-between;
          gap: 12px;
        }

        .points-summary span {
          color: var(--muted, #718096);
        }

        .available-row {
          background: #eff6ff;
          padding: 18px;
          border-radius: 10px;
          color: #005bea;
        }

        .available-row span {
          color: #005bea;
        }

        .notice {
          padding: 14px 16px;
          border-radius: 10px;
          margin-top: 24px;
          font-size: 14px;
        }

        .success {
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

        .redeem-button {
          display: block;
          width: 100%;
          border: 0;
          border-radius: 10px;
          background: #0066ff;
          color: white;
          font-size: 16px;
          font-weight: 700;
          padding: 16px;
          cursor: pointer;
          margin-top: 20px;
        }

        .redeem-button:hover:not(:disabled) {
          background: #0052cc;
        }

        .redeem-button:disabled {
          background: #cbd5e1;
          cursor: not-allowed;
        }

        .footer-links {
          display: flex;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 12px;
          margin-top: 24px;
        }

        @media (max-width: 900px) {
          .detail-grid {
            grid-template-columns: 1fr;
          }

          .page-heading {
            flex-direction: column;
          }
        }

        @media (max-width: 600px) {
          .reward-detail-page {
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
        .reward-detail-page a {
          color: #0066ff;
          text-decoration: none;
        }

        .reward-detail-page a:hover {
          text-decoration: underline;
        }
      `}</style>
    </main>
  );
}
