"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/providers/LanguageProvider";

type Redemption = {
  id: string;
  rewardId: number;
  rewardName: string;
  points: number;
  date: string;
  status: "Pending Pickup" | "Picked Up";
};

const STORAGE_KEY = "1moby-employee-redemptions";

const rewardIcons: Record<number, string> = {
  1: "☕",
  2: "🍪",
  3: "👕",
  4: "🎁",
};

export default function PendingPickupPage() {
  const { text, language } = useLanguage();
  const [redemptions, setRedemptions] = useState<Redemption[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const loadRedemptions = () => {
      try {
        const saved = localStorage.getItem(STORAGE_KEY);

        if (!saved) {
          setRedemptions([]);
          return;
        }

        const parsed: unknown = JSON.parse(saved);

        if (!Array.isArray(parsed)) {
          setRedemptions([]);
          return;
        }

        const validRedemptions: Redemption[] = parsed.filter(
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
            (item.status === "Pending Pickup" ||
              item.status === "Picked Up")
        );

        setRedemptions(validRedemptions);
      } catch (error) {
        console.error("Unable to load redemptions:", error);
        setRedemptions([]);
      } finally {
        setLoaded(true);
      }
    };

    loadRedemptions();

    window.addEventListener("focus", loadRedemptions);
    window.addEventListener("storage", loadRedemptions);

    return () => {
      window.removeEventListener("focus", loadRedemptions);
      window.removeEventListener("storage", loadRedemptions);
    };
  }, []);

  const pendingRewards = redemptions
    .filter((item) => item.status === "Pending Pickup")
    .sort(
      (a, b) =>
        new Date(b.date).getTime() - new Date(a.date).getTime()
    );

  const totalPendingPoints = pendingRewards.reduce(
    (sum, item) => sum + item.points,
    0
  );

  const rewardNames: Record<number, { th: string; en: string }> = {
    1: { th: "คูปองกาแฟ", en: "Coffee Voucher" },
    2: { th: "กล่องขนม", en: "Snack Box" },
    3: { th: "เสื้อยืด 1Moby", en: "1Moby T-Shirt" },
    4: { th: "บัตรของขวัญ", en: "Gift Card" },
  };

  const formatDate = (date: string) => {
    const parsed = new Date(date);

    if (Number.isNaN(parsed.getTime())) {
      return text({ th: "ไม่ทราบวันที่", en: "Unknown date" });
    }

    return parsed.toLocaleDateString(language === "th" ? "th-TH" : "en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const getReferenceCode = (id: string) => {
    return `RWD-${id.replace(/-/g, "").slice(0, 8).toUpperCase()}`;
  };

  if (!loaded) {
    return <p>{text({ th: "กำลังโหลดรายการรอรับของรางวัล...", en: "Loading pending rewards..." })}</p>;
  }

  return (
    <div className="pending-page">
      {/* Header */}
      <header className="page-header">
        <div>
          <h1>{text({ th: "รอรับของรางวัล", en: "Pending Pickup" })}</h1>
          <p>
            {text({ th: "ดูของรางวัลที่แลกแล้วและกำลังรอรับ", en: "View your redeemed rewards that are waiting for pickup." })}
          </p>
        </div>

        <Link href="/employee/rewards" className="back-link">
          ← {text({ th: "กลับไปหน้าของรางวัล", en: "Back to Rewards" })}
        </Link>
      </header>

      {/* Summary */}
      <section className="summary-grid">
        <div className="summary-card">
          <span>{text({ th: "ของรางวัลที่รอรับ", en: "Pending Rewards" })}</span>
          <strong>{pendingRewards.length}</strong>
          <small>{text({ th: "กำลังรอรับของรางวัล", en: "Waiting for pickup" })}</small>
        </div>

        <div className="summary-card">
          <span>{text({ th: "คะแนนที่ใช้", en: "Points Used" })}</span>
          <strong>{totalPendingPoints} XP</strong>
          <small>{text({ th: "คะแนนที่ใช้แลกของรางวัลที่รอรับ", en: "Spent on pending rewards" })}</small>
        </div>

        <div className="summary-card">
          <span>{text({ th: "รับแล้ว", en: "Picked Up" })}</span>
          <strong>
            {
              redemptions.filter(
                (item) => item.status === "Picked Up"
              ).length
            }
          </strong>
          <small>{text({ th: "รับของรางวัลเรียบร้อยแล้ว", en: "Successfully collected" })}</small>
        </div>
      </section>

      {/* Pending List */}
      <section className="pending-section">
        <div className="section-heading">
          <h2>{text({ th: "รายการของรางวัลที่รอรับ", en: "Rewards Waiting for Pickup" })}</h2>
          <span>{pendingRewards.length} {text({ th: "รายการ", en: "items" })}</span>
        </div>

        {pendingRewards.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📦</div>

            <h3>{text({ th: "ไม่มีของรางวัลที่รอรับ", en: "No pending rewards" })}</h3>

            <p>
              {text({ th: "คุณยังไม่มีของรางวัลที่รอรับ", en: "You do not have any rewards waiting for pickup." })}
            </p>

            <Link
              href="/employee/rewards"
              className="action-link"
            >
              {text({ th: "เลือกดูของรางวัล →", en: "Explore Rewards →" })}
            </Link>
          </div>
        ) : (
          <div className="pending-list">
            {pendingRewards.map((reward) => (
              <article className="pending-card" key={reward.id}>
                <div className="reward-icon">
                  {rewardIcons[reward.rewardId] ?? "🎁"}
                </div>

                <div className="reward-content">
                  <div className="reward-heading">
                    <h3>{rewardNames[reward.rewardId] ? text(rewardNames[reward.rewardId]) : reward.rewardName}</h3>

                    <span className="status-badge">
                      ⏳ {text({ th: "รอรับของรางวัล", en: "Pending Pickup" })}
                    </span>
                  </div>

                  <div className="reward-meta">
                    <div>
                      <span>{text({ th: "รหัสอ้างอิง", en: "Reference Code" })}</span>
                      <strong>
                        {getReferenceCode(reward.id)}
                      </strong>
                    </div>

                    <div>
                      <span>{text({ th: "วันที่แลก", en: "Redeemed Date" })}</span>
                      <strong>{formatDate(reward.date)}</strong>
                    </div>

                    <div>
                      <span>{text({ th: "คะแนนที่ใช้", en: "Points Used" })}</span>
                      <strong>{reward.points} XP</strong>
                    </div>
                  </div>

                  <p className="pickup-note">
                    {text({ th: "โปรดเก็บรหัสอ้างอิงไว้ และติดต่อผู้ดูแลของรางวัลเพื่อนัดหมายการรับของ", en: "Please keep your reference code and contact the reward administrator to arrange pickup." })}
                  </p>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* Footer Links */}
      <div className="footer-actions">
        <Link href="/employee/rewards">
          {text({ th: "ดูของรางวัลเพิ่มเติม →", en: "Browse More Rewards →" })}
        </Link>

        <Link href="/employee/rewards/reward-history">
          {text({ th: "ดูประวัติการแลกรางวัล →", en: "View Reward History →" })}
        </Link>
      </div>

      <style jsx>{`
        .pending-page {
          width: 100%;
          min-width: 0;
          padding: 8px 0 40px;
        }

        .page-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 20px;
          margin-bottom: 28px;
        }

        .page-header h1 {
          font-size: 28px;
          margin: 0 0 8px;
        }

        .page-header p {
          color: var(--muted);
          font-size: 14px;
          margin: 0;
        }

        .summary-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 16px;
          margin-bottom: 30px;
        }

        .summary-card,
        .pending-card,
        .empty-state {
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: 12px;
        }

        .summary-card {
          padding: 22px;
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .summary-card span {
          font-size: 13px;
          color: var(--muted);
        }

        .summary-card strong {
          font-size: 26px;
          color: var(--text);
        }

        .summary-card small {
          font-size: 12px;
          color: var(--muted);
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

        .pending-list {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .pending-card {
          padding: 24px;
          display: flex;
          align-items: flex-start;
          gap: 22px;
        }

        .reward-icon {
          width: 76px;
          height: 76px;
          flex-shrink: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 16px;
          background: rgba(0, 107, 255, 0.1);
          font-size: 36px;
        }

        .reward-content {
          flex: 1;
          min-width: 0;
        }

        .reward-heading {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 12px;
          margin-bottom: 22px;
        }

        .reward-heading h3 {
          margin: 0;
          font-size: 18px;
        }

        .status-badge {
          background: rgba(245, 158, 11, 0.12);
          color: #d97706;
          padding: 7px 12px;
          border-radius: 20px;
          font-size: 12px;
          font-weight: 700;
          white-space: nowrap;
        }

        .reward-meta {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 18px;
        }

        .reward-meta > div {
          display: flex;
          flex-direction: column;
          gap: 7px;
        }

        .reward-meta span {
          color: var(--muted);
          font-size: 12px;
        }

        .reward-meta strong {
          font-size: 14px;
          overflow-wrap: anywhere;
        }

        .pickup-note {
          color: var(--muted);
          font-size: 13px;
          line-height: 1.6;
          margin: 22px 0 0;
          padding-top: 16px;
          border-top: 1px solid var(--border);
        }

        .empty-state {
          padding: 50px 20px;
          text-align: center;
        }

        .empty-icon {
          font-size: 42px;
          margin-bottom: 16px;
        }

        .empty-state h3 {
          font-size: 18px;
          margin-bottom: 10px;
        }

        .empty-state p {
          color: var(--muted);
          font-size: 14px;
          margin-bottom: 20px;
        }

        .footer-actions {
          display: flex;
          justify-content: flex-end;
          gap: 22px;
          flex-wrap: wrap;
          margin-top: 24px;
        }

        @media (max-width: 800px) {
          .summary-grid {
            grid-template-columns: 1fr;
          }

          .reward-meta {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 650px) {
          .page-header {
            flex-direction: column;
            align-items: stretch;
          }

          .pending-card {
            flex-direction: column;
          }

          .reward-heading {
            flex-direction: column;
            align-items: flex-start;
          }
        }
      `}</style>

      <style jsx global>{`
        .pending-page .back-link,
        .pending-page .action-link,
        .pending-page .footer-actions a {
          color: var(--primary);
          text-decoration: none;
          font-size: 14px;
          font-weight: 600;
        }
      `}</style>
    </div>
  );
}