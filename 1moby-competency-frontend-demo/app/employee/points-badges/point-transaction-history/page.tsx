"use client";

import { useEffect, useMemo, useState } from "react";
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

type Transaction = {
  id: string;
  title: string;
  description: string;
  points: number;
  type: "Earned" | "Redeemed";
  date: string | null;
};

const CLAIMED_KEY = "1moby-employee-claimed-missions";
const REDEMPTIONS_KEY = "1moby-employee-redemptions";

const missions = [
  {
    id: 1,
    title: "Complete One Lesson",
    points: 25,
  },
  {
    id: 2,
    title: "Pass a Post-test",
    points: 50,
  },
  {
    id: 3,
    title: "Complete a Course",
    points: 100,
  },
  {
    id: 4,
    title: "Learning Explorer",
    points: 75,
  },
];

export default function PointTransactionHistoryPage() {
  const { text, language } = useLanguage();
  const [claimedMissions, setClaimedMissions] = useState<number[]>([]);
  const [redemptions, setRedemptions] = useState<Redemption[]>([]);
  const [filter, setFilter] = useState("All");
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    function loadData() {
      try {
        const storedMissions = JSON.parse(
          localStorage.getItem(CLAIMED_KEY) || "[]"
        );

        const storedRedemptions = JSON.parse(
          localStorage.getItem(REDEMPTIONS_KEY) || "[]"
        );

        setClaimedMissions(
          Array.isArray(storedMissions)
            ? storedMissions.filter(
                (id): id is number => typeof id === "number"
              )
            : []
        );

        setRedemptions(
          Array.isArray(storedRedemptions)
            ? storedRedemptions
            : []
        );
      } catch (error) {
        console.error("Failed to load point transactions:", error);
        setClaimedMissions([]);
        setRedemptions([]);
      }

      setLoaded(true);
    }

    loadData();

    window.addEventListener("storage", loadData);
    window.addEventListener("focus", loadData);

    return () => {
      window.removeEventListener("storage", loadData);
      window.removeEventListener("focus", loadData);
    };
  }, []);

  const totalEarned = missions
    .filter((mission) => claimedMissions.includes(mission.id))
    .reduce((total, mission) => total + mission.points, 0);

  const totalSpent = redemptions.reduce(
    (total, redemption) => total + Number(redemption.points || 0),
    0
  );

  const availablePoints = Math.max(0, totalEarned - totalSpent);

  const rewardNames: Record<number, { th: string; en: string }> = {
    1: { th: "คูปองกาแฟ", en: "Coffee Voucher" },
    2: { th: "กล่องขนม", en: "Snack Box" },
    3: { th: "เสื้อยืด 1Moby", en: "1Moby T-Shirt" },
    4: { th: "บัตรของขวัญ", en: "Gift Card" },
  };

  const transactions = useMemo<Transaction[]>(() => {
    const earnedTransactions: Transaction[] = missions
      .filter((mission) => claimedMissions.includes(mission.id))
      .map((mission) => ({
        id: `mission-${mission.id}`,
        title: text({ th: ({ 1: "เรียนจบหนึ่งบทเรียน", 2: "ผ่านแบบทดสอบหลังเรียน", 3: "เรียนจบหนึ่งหลักสูตร", 4: "นักสำรวจการเรียนรู้" } as Record<number, string>)[mission.id] ?? mission.title, en: mission.title }),
        description: text({ th: "คะแนนที่ได้รับจากการทำภารกิจสำเร็จ", en: "Points earned from completed mission" }),
        points: mission.points,
        type: "Earned",
        date: null,
      }));

    const redeemedTransactions: Transaction[] = redemptions.map(
      (redemption) => ({
        id: `redemption-${redemption.id}`,
        title: rewardNames[redemption.rewardId]
          ? text(rewardNames[redemption.rewardId])
          : redemption.rewardName,
        description: `${text({ th: "แลกรางวัล", en: "Reward redemption" })} • ${redemption.status === "Picked Up" ? text({ th: "รับแล้ว", en: "Picked Up" }) : text({ th: "รอรับรางวัล", en: "Pending Pickup" })}`,
        points: -Number(redemption.points || 0),
        type: "Redeemed",
        date: redemption.date,
      })
    );

    return [...redeemedTransactions, ...earnedTransactions].sort(
      (a, b) => {
        if (!a.date && !b.date) return 0;
        if (!a.date) return 1;
        if (!b.date) return -1;

        return (
          new Date(b.date).getTime() -
          new Date(a.date).getTime()
        );
      }
    );
  }, [claimedMissions, redemptions, language, text]);

  const filteredTransactions = transactions.filter((transaction) => {
    if (filter === "All") return true;
    return transaction.type === filter;
  });

  function formatDate(date: string | null) {
    if (!date) return text({ th: "ไม่ได้บันทึกวันที่", en: "Date not recorded" });

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return text({ th: "ไม่สามารถแสดงวันที่", en: "Date unavailable" });
    }

    return parsedDate.toLocaleDateString(language === "th" ? "th-TH" : "en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  }

  if (!loaded) {
    return (
      <div style={{ padding: 30 }}>
        {text({ th: "กำลังโหลดประวัติคะแนน...", en: "Loading point transactions..." })}
      </div>
    );
  }

  return (
    <div className="transaction-page">
      <div className="breadcrumb">
        <Link href="/employee/points-badges">
          {text({ th: "คะแนนและเหรียญรางวัล", en: "Points & Badges" })}
        </Link>
        <span>/</span>
        <span>{text({ th: "ประวัติการทำรายการคะแนน", en: "Point Transaction History" })}</span>
      </div>

      <div className="page-header">
        <div>
          <h1>{text({ th: "ประวัติการทำรายการคะแนน", en: "Point Transaction History" })}</h1>
          <p>
            {text({ th: "ติดตามคะแนนที่ได้รับ รางวัลที่แลก และ", en: "Track your earned points, redeemed rewards, and" })}
{text({ th: "ประวัติการทำรายการของคุณ", en: "transaction history." })}
          </p>
        </div>

        <Link
          href="/employee/points-badges"
          className="back-link"
        >
          {text({ th: "← กลับไปคะแนนและเหรียญรางวัล", en: "← Back to Points & Badges" })}
        </Link>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <span>{text({ th: "คะแนนคงเหลือ", en: "Available Points" })}</span>
          <strong>{availablePoints} XP</strong>
          <small>{text({ th: "คะแนนที่สามารถใช้แลกรางวัลได้", en: "Points available to redeem" })}</small>
        </div>

        <div className="stat-card">
          <span>{text({ th: "XP ที่ได้รับทั้งหมด", en: "Total XP Earned" })}</span>
          <strong>{totalEarned} XP</strong>
          <small>{text({ th: "จากภารกิจที่ทำสำเร็จ", en: "From completed missions" })}</small>
        </div>

        <div className="stat-card">
          <span>{text({ th: "คะแนนที่ใช้ไป", en: "Points Spent" })}</span>
          <strong>{totalSpent} XP</strong>
          <small>{text({ th: "ใช้สำหรับแลกรางวัล", en: "Used for reward redemption" })}</small>
        </div>

        <div className="stat-card">
          <span>{text({ th: "รายการทั้งหมด", en: "Total Transactions" })}</span>
          <strong>{transactions.length}</strong>
          <small>{text({ th: "ประวัติการรับและใช้คะแนน", en: "Earned and redeemed records" })}</small>
        </div>
      </div>

      <div className="history-card">
        <div className="history-header">
          <div>
            <h2>{text({ th: "ประวัติรายการ", en: "Transaction History" })}</h2>
            <p>
              {text({ th: "ดูรายการรับคะแนนและการแลกรางวัลทั้งหมดของคุณ", en: "View all your point activities and reward redemptions." })}
            </p>
          </div>

          <select
            value={filter}
            onChange={(event) => setFilter(event.target.value)}
          >
            <option value="All">{text({ th: "รายการทั้งหมด", en: "All Transactions" })}</option>
            <option value="Earned">{text({ th: "คะแนนที่ได้รับ", en: "Points Earned" })}</option>
            <option value="Redeemed">{text({ th: "คะแนนที่ใช้แลก", en: "Points Redeemed" })}</option>
          </select>
        </div>

        {filteredTransactions.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📋</div>
            <h3>{text({ th: "ไม่พบรายการ", en: "No transactions found" })}</h3>
            <p>
              {text({ th: "ประวัติคะแนนจะแสดงที่นี่เมื่อคุณ", en: "Your point transactions will appear here when" })}
              {text({ th: "ทำภารกิจสำเร็จหรือแลกรางวัล", en: "you complete missions or redeem rewards." })}
            </p>
          </div>
        ) : (
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>{text({ th: "รายการ", en: "Transaction" })}</th>
                  <th>{text({ th: "ประเภท", en: "Type" })}</th>
                  <th>{text({ th: "วันที่", en: "Date" })}</th>
                  <th>{text({ th: "คะแนน", en: "Points" })}</th>
                </tr>
              </thead>

              <tbody>
                {filteredTransactions.map((transaction) => (
                  <tr key={transaction.id}>
                    <td>
                      <div className="transaction-info">
                        <div
                          className={`transaction-icon ${
                            transaction.type === "Earned"
                              ? "earned-icon"
                              : "redeemed-icon"
                          }`}
                        >
                          {transaction.type === "Earned"
                            ? "⭐"
                            : "🎁"}
                        </div>

                        <div>
                          <strong>{transaction.title}</strong>
                          <small>{transaction.description}</small>
                        </div>
                      </div>
                    </td>

                    <td>
                      <span
                        className={`type-badge ${
                          transaction.type === "Earned"
                            ? "earned-badge"
                            : "redeemed-badge"
                        }`}
                      >
                        {transaction.type === "Earned" ? text({ th: "ได้รับ", en: "Earned" }) : text({ th: "ใช้แลก", en: "Redeemed" })}
                      </span>
                    </td>

                    <td className="date-cell">
                      {formatDate(transaction.date)}
                    </td>

                    <td>
                      <strong
                        className={
                          transaction.points > 0
                            ? "positive-points"
                            : "negative-points"
                        }
                      >
                        {transaction.points > 0 ? "+" : ""}
                        {transaction.points} XP
                      </strong>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <div className="bottom-links">
        <Link href="/employee/missions">
          {text({ th: "ดูภารกิจ →", en: "View Missions →" })}
        </Link>

        <Link href="/employee/rewards">
          {text({ th: "แลกรางวัล →", en: "Redeem Rewards →" })}
        </Link>
      </div>

      <style jsx>{`
        .transaction-page {
          padding: 32px;
          min-height: 100vh;
          background: #f4f7fb;
          color: var(--text, #111827);
        }

        .breadcrumb {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 24px;
          font-size: 13px;
          color: #64748b;
        }

        .page-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 20px;
          margin-bottom: 30px;
        }

        .page-header h1 {
          margin: 0 0 8px;
          font-size: 28px;
          font-weight: 700;
        }

        .page-header p {
          margin: 0;
          color: #64748b;
          font-size: 14px;
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 16px;
          margin-bottom: 28px;
        }

        .stat-card {
          background: var(--surface, #fff);
          border: 1px solid var(--border, #e2e8f0);
          border-radius: 12px;
          padding: 24px;
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .stat-card span {
          color: #64748b;
          font-size: 13px;
        }

        .stat-card strong {
          font-size: 26px;
          font-weight: 700;
        }

        .stat-card small {
          color: #64748b;
          font-size: 12px;
        }

        .history-card {
          background: var(--surface, #fff);
          border: 1px solid var(--border, #e2e8f0);
          border-radius: 12px;
          overflow: hidden;
        }

        .history-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 20px;
          padding: 24px;
          border-bottom: 1px solid #e2e8f0;
        }

        .history-header h2 {
          margin: 0 0 8px;
          font-size: 20px;
        }

        .history-header p {
          margin: 0;
          font-size: 13px;
          color: #64748b;
        }

        .history-header select {
          padding: 12px 16px;
          border: 1px solid #e2e8f0;
          border-radius: 8px;
          background: white;
          font-size: 14px;
          min-width: 180px;
          cursor: pointer;
        }

        .table-wrapper {
          overflow-x: auto;
        }

        table {
          width: 100%;
          border-collapse: collapse;
          min-width: 680px;
        }

        th {
          padding: 16px 24px;
          background: #f8fafc;
          text-align: left;
          color: #64748b;
          font-size: 13px;
          font-weight: 600;
        }

        td {
          padding: 20px 24px;
          border-top: 1px solid #edf0f4;
          font-size: 14px;
        }

        .transaction-info {
          display: flex;
          align-items: center;
          gap: 14px;
        }

        .transaction-info strong {
          display: block;
          font-size: 14px;
          margin-bottom: 5px;
        }

        .transaction-info small {
          display: block;
          color: #64748b;
          font-size: 12px;
        }

        .transaction-icon {
          width: 44px;
          height: 44px;
          border-radius: 10px;
          display: flex;
          justify-content: center;
          align-items: center;
          font-size: 22px;
          flex-shrink: 0;
        }

        .earned-icon {
          background: #dcfce7;
        }

        .redeemed-icon {
          background: #fef3c7;
        }

        .type-badge {
          display: inline-block;
          padding: 7px 12px;
          border-radius: 20px;
          font-size: 12px;
          font-weight: 600;
        }

        .earned-badge {
          background: #dcfce7;
          color: #15803d;
        }

        .redeemed-badge {
          background: #fef3c7;
          color: #b45309;
        }

        .date-cell {
          color: #64748b;
        }

        .positive-points {
          color: #10b981;
          white-space: nowrap;
        }

        .negative-points {
          color: #ef4444;
          white-space: nowrap;
        }

        .empty-state {
          text-align: center;
          padding: 70px 20px;
        }

        .empty-icon {
          font-size: 44px;
          margin-bottom: 16px;
        }

        .empty-state h3 {
          margin-bottom: 8px;
        }

        .empty-state p {
          color: #64748b;
          font-size: 14px;
        }

        .bottom-links {
          display: flex;
          justify-content: flex-end;
          gap: 24px;
          margin-top: 24px;
          font-size: 14px;
          font-weight: 600;
        }

        @media (max-width: 1000px) {
          .stats-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (max-width: 640px) {
          .transaction-page {
            padding: 16px;
          }

          .page-header,
          .history-header {
            flex-direction: column;
            align-items: flex-start;
          }

          .stats-grid {
            grid-template-columns: 1fr;
          }

          .page-header h1 {
            font-size: 24px;
          }
        }
      `}</style>

      <style jsx global>{`
        .transaction-page .breadcrumb a,
        .transaction-page .back-link,
        .transaction-page .bottom-links a {
          color: #0066ff;
          text-decoration: none;
          font-weight: 600;
        }

        .transaction-page .breadcrumb a:hover,
        .transaction-page .back-link:hover,
        .transaction-page .bottom-links a:hover {
          text-decoration: underline;
        }
      `}</style>
    </div>
  );
}