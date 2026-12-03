"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/providers/LanguageProvider";

type RedemptionStatus = "Pending Pickup" | "Picked Up";

type Redemption = {
  id: string;
  rewardId: number;
  rewardName: string;
  points: number;
  date: string;
  status: RedemptionStatus;
};

const STORAGE_KEY = "1moby-employee-redemptions";

const rewardIcons: Record<number, string> = {
  1: "☕",
  2: "🍪",
  3: "👕",
  4: "🎁",
};

function loadRedemptions(): Redemption[] {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (!saved) return [];

    const parsed: unknown = JSON.parse(saved);

    if (!Array.isArray(parsed)) return [];

    return parsed.filter(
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
  } catch (error) {
    console.error("Unable to load reward history:", error);
    return [];
  }
}

function formatDate(date: string, language: "th" | "en"): string {
  const parsed = new Date(date);

  if (Number.isNaN(parsed.getTime())) {
    return language === "th" ? "ไม่ทราบวันที่" : "Unknown date";
  }

  return parsed.toLocaleDateString(language === "th" ? "th-TH" : "en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function getReferenceCode(id: string): string {
  return `RWD-${id.replace(/-/g, "").slice(0, 8).toUpperCase()}`;
}

const rewardNames: Record<number, { th: string; en: string }> = {
  1: { th: "คูปองกาแฟ", en: "Coffee Voucher" },
  2: { th: "กล่องขนม", en: "Snack Box" },
  3: { th: "เสื้อยืด 1Moby", en: "1Moby T-Shirt" },
  4: { th: "บัตรของขวัญ", en: "Gift Card" },
};

export default function RewardHistoryPage() {
  const { text, language } = useLanguage();
  const displayRewardName = (item: Redemption) =>
    rewardNames[item.rewardId] ? text(rewardNames[item.rewardId]) : item.rewardName;
  const [redemptions, setRedemptions] = useState<Redemption[]>([]);
  const [loaded, setLoaded] = useState(false);

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<
    "All" | RedemptionStatus
  >("All");

  useEffect(() => {
    const refresh = () => {
      setRedemptions(loadRedemptions());
      setLoaded(true);
    };

    refresh();

    window.addEventListener("focus", refresh);
    window.addEventListener("storage", refresh);

    return () => {
      window.removeEventListener("focus", refresh);
      window.removeEventListener("storage", refresh);
    };
  }, []);

  const sortedRedemptions = useMemo(
    () =>
      [...redemptions].sort(
        (a, b) =>
          new Date(b.date).getTime() -
          new Date(a.date).getTime()
      ),
    [redemptions]
  );

  const filteredRedemptions = useMemo(() => {
    const keyword = search.trim().toLowerCase();

    return sortedRedemptions.filter((item) => {
      const matchesSearch =
        (item.rewardName.toLowerCase().includes(keyword) ||
          displayRewardName(item).toLowerCase().includes(keyword)) ||
        getReferenceCode(item.id)
          .toLowerCase()
          .includes(keyword);

      const matchesStatus =
        filter === "All" || item.status === filter;

      return matchesSearch && matchesStatus;
    });
  }, [sortedRedemptions, search, filter, language]);

  const totalSpent = redemptions.reduce(
    (sum, item) => sum + item.points,
    0
  );

  const pendingCount = redemptions.filter(
    (item) => item.status === "Pending Pickup"
  ).length;

  const pickedUpCount = redemptions.filter(
    (item) => item.status === "Picked Up"
  ).length;

  if (!loaded) {
    return <p>{text({ th: "กำลังโหลดประวัติการแลกรางวัล...", en: "Loading reward history..." })}</p>;
  }

  return (
    <div className="history-page">
      {/* Header */}
      <header className="page-header">
        <div>
          <h1>{text({ th: "ประวัติการแลกรางวัล", en: "Reward History" })}</h1>
          <p>
            {text({ th: "ดูประวัติการแลกรางวัลทั้งหมดและติดตามสถานะการรับของรางวัล", en: "View all your redeemed rewards and track their pickup status." })}
          </p>
        </div>

        <Link
          href="/employee/rewards"
          className="back-link"
        >
          ← {text({ th: "กลับไปหน้าของรางวัล", en: "Back to Rewards" })}
        </Link>
      </header>

      {/* Summary */}
      <section className="summary-grid">
        <div className="summary-card">
          <span>{text({ th: "แลกรางวัลทั้งหมด", en: "Total Redemptions" })}</span>
          <strong>{redemptions.length}</strong>
          <small>{text({ th: "ของรางวัลที่แลกทั้งหมด", en: "All redeemed rewards" })}</small>
        </div>

        <div className="summary-card">
          <span>{text({ th: "คะแนนที่ใช้ไป", en: "Points Spent" })}</span>
          <strong>{totalSpent} XP</strong>
          <small>{text({ th: "คะแนนที่ใช้ทั้งหมด", en: "Total points used" })}</small>
        </div>

        <div className="summary-card">
          <span>{text({ th: "รอรับของรางวัล", en: "Pending Pickup" })}</span>
          <strong>{pendingCount}</strong>
          <small>{text({ th: "กำลังรอรับของ", en: "Waiting for collection" })}</small>
        </div>

        <div className="summary-card">
          <span>{text({ th: "รับแล้ว", en: "Picked Up" })}</span>
          <strong>{pickedUpCount}</strong>
          <small>{text({ th: "รับของรางวัลเรียบร้อยแล้ว", en: "Successfully collected" })}</small>
        </div>
      </section>

      {/* History */}
      <section className="history-section">
        <div className="section-heading">
          <div>
            <h2>{text({ th: "รายการประวัติการแลก", en: "Redemption History" })}</h2>
            <p>
              {text({ th: `พบ ${filteredRedemptions.length} รายการ`, en: `${filteredRedemptions.length} record(s) found` })}
            </p>
          </div>

          <div className="filters">
            <input
              type="text"
              placeholder={text({ th: "ค้นหาของรางวัล...", en: "Search rewards..." })}
              value={search}
              onChange={(event) =>
                setSearch(event.target.value)
              }
            />

            <select
              value={filter}
              onChange={(event) =>
                setFilter(
                  event.target.value as
                    | "All"
                    | RedemptionStatus
                )
              }
            >
              <option value="All">{text({ th: "ทุกสถานะ", en: "All Status" })}</option>
              <option value="Pending Pickup">{text({ th: "รอรับของรางวัล", en: "Pending Pickup" })}</option>
              <option value="Picked Up">{text({ th: "รับแล้ว", en: "Picked Up" })}</option>
            </select>
          </div>
        </div>

        {filteredRedemptions.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📦</div>

            <h3>
              {redemptions.length === 0
                ? text({ th: "ยังไม่มีประวัติการแลกรางวัล", en: "No redemption history yet" })
                : text({ th: "ไม่พบของรางวัลที่ตรงกับการค้นหา", en: "No matching rewards" })}
            </h3>

            <p>
              {redemptions.length === 0
                ? text({ th: "แลกรางวัลครั้งแรกเพื่อดูประวัติได้ที่นี่", en: "Redeem your first reward to see it here." })
                : text({ th: "ลองเปลี่ยนคำค้นหาหรือตัวกรองสถานะ", en: "Try changing your search or status filter." })}
            </p>

            {redemptions.length === 0 && (
              <Link
                href="/employee/rewards"
                className="browse-link"
              >
                {text({ th: "ดูของรางวัล →", en: "Browse Rewards →" })}
              </Link>
            )}
          </div>
        ) : (
          <div className="table-wrapper">
            <table className="history-table">
              <thead>
                <tr>
                  <th>{text({ th: "ของรางวัล", en: "Reward" })}</th>
                  <th>{text({ th: "รหัสอ้างอิง", en: "Reference Code" })}</th>
                  <th>{text({ th: "วันที่แลก", en: "Redeemed Date" })}</th>
                  <th>{text({ th: "คะแนนที่ใช้", en: "Points Used" })}</th>
                  <th>{text({ th: "สถานะ", en: "Status" })}</th>
                </tr>
              </thead>

              <tbody>
                {filteredRedemptions.map((item) => (
                  <tr key={item.id}>
                    <td>
                      <div className="reward-cell">
                        <span className="reward-icon">
                          {rewardIcons[item.rewardId] ??
                            "🎁"}
                        </span>

                        <strong>{displayRewardName(item)}</strong>
                      </div>
                    </td>

                    <td>
                      <span className="reference-code">
                        {getReferenceCode(item.id)}
                      </span>
                    </td>

                    <td>{formatDate(item.date, language)}</td>

                    <td>
                      <strong>{item.points} XP</strong>
                    </td>

                    <td>
                      <span
                        className={`status-badge ${
                          item.status === "Picked Up"
                            ? "picked-up"
                            : "pending"
                        }`}
                      >
                        {item.status === "Picked Up"
                          ? text({ th: "✓ รับแล้ว", en: "✓ Picked Up" })
                          : text({ th: "⏳ รอรับของรางวัล", en: "⏳ Pending Pickup" })}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* Navigation */}
      <div className="footer-links">
        <Link href="/employee/rewards">
          ← {text({ th: "ดูของรางวัล", en: "Browse Rewards" })}
        </Link>

        <Link href="/employee/rewards/pending-pickup">
          {text({ th: "ดูรายการรอรับของรางวัล →", en: "View Pending Pickup →" })}
        </Link>
      </div>

      <style jsx>{`
        .history-page {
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
          margin: 0;
          color: var(--muted);
          font-size: 14px;
        }

        .summary-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 16px;
          margin-bottom: 28px;
        }

        .summary-card,
        .table-wrapper,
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
          font-size: 25px;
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
          gap: 20px;
          margin-bottom: 18px;
        }

        .section-heading h2 {
          font-size: 20px;
          margin: 0 0 8px;
        }

        .section-heading p {
          margin: 0;
          font-size: 13px;
          color: var(--muted);
        }

        .filters {
          display: flex;
          gap: 12px;
        }

        .filters input,
        .filters select {
          padding: 11px 14px;
          border: 1px solid var(--border);
          border-radius: 8px;
          background: var(--surface);
          color: var(--text);
          font-size: 13px;
        }

        .filters input {
          min-width: 220px;
        }

        .table-wrapper {
          overflow-x: auto;
        }

        .history-table {
          width: 100%;
          border-collapse: collapse;
          min-width: 760px;
        }

        .history-table th,
        .history-table td {
          padding: 18px;
          text-align: left;
          border-bottom: 1px solid var(--border);
          font-size: 13px;
        }

        .history-table th {
          background: rgba(128, 128, 128, 0.04);
          color: var(--muted);
          font-weight: 600;
          white-space: nowrap;
        }

        .history-table tbody tr:last-child td {
          border-bottom: none;
        }

        .reward-cell {
          display: flex;
          align-items: center;
          gap: 12px;
          min-width: 170px;
        }

        .reward-icon {
          width: 42px;
          height: 42px;
          flex-shrink: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 10px;
          background: rgba(0, 107, 255, 0.1);
          font-size: 22px;
        }

        .reward-cell strong {
          font-size: 13px;
        }

        .reference-code {
          font-family: monospace;
          font-weight: 700;
          color: var(--primary);
        }

        .status-badge {
          display: inline-block;
          padding: 7px 12px;
          border-radius: 20px;
          font-size: 12px;
          font-weight: 700;
          white-space: nowrap;
        }

        .status-badge.pending {
          background: rgba(245, 158, 11, 0.12);
          color: #d97706;
        }

        .status-badge.picked-up {
          background: rgba(16, 185, 129, 0.12);
          color: #059669;
        }

        .empty-state {
          text-align: center;
          padding: 55px 20px;
        }

        .empty-icon {
          font-size: 42px;
          margin-bottom: 18px;
        }

        .empty-state h3 {
          margin: 0 0 12px;
          font-size: 18px;
        }

        .empty-state p {
          color: var(--muted);
          font-size: 14px;
          margin-bottom: 20px;
        }

        .footer-links {
          display: flex;
          justify-content: flex-end;
          flex-wrap: wrap;
          gap: 24px;
          margin-top: 24px;
        }

        @media (max-width: 1100px) {
          .summary-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .section-heading {
            flex-direction: column;
            align-items: stretch;
          }
        }

        @media (max-width: 650px) {
          .page-header {
            flex-direction: column;
            align-items: stretch;
          }

          .summary-grid {
            grid-template-columns: 1fr;
          }

          .filters {
            flex-direction: column;
          }

          .filters input {
            min-width: 0;
            width: 100%;
          }
        }
      `}</style>

      <style jsx global>{`
        .history-page .back-link,
        .history-page .browse-link,
        .history-page .footer-links a {
          color: var(--primary);
          text-decoration: none;
          font-size: 14px;
          font-weight: 600;
        }
      `}</style>
    </div>
  );
}