"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useLanguage } from "@/providers/LanguageProvider";

type Badge = {
  id: number;
  name: string;
  icon: string;
  description: string;
  requiredXP: number;
  color: string;
};

const badges: Badge[] = [
  {
    id: 1,
    name: "First Step",
    icon: "🌱",
    description: "Earn your first 25 XP.",
    requiredXP: 25,
    color: "#dcfce7",
  },
  {
    id: 2,
    name: "Knowledge Seeker",
    icon: "📚",
    description: "Reach 50 XP through learning activities.",
    requiredXP: 50,
    color: "#dbeafe",
  },
  {
    id: 3,
    name: "Learning Explorer",
    icon: "🧭",
    description: "Reach 100 XP by completing missions.",
    requiredXP: 100,
    color: "#fef3c7",
  },
  {
    id: 4,
    name: "Rising Star",
    icon: "⭐",
    description: "Reach 150 XP.",
    requiredXP: 150,
    color: "#fce7f3",
  },
  {
    id: 5,
    name: "Learning Champion",
    icon: "🏆",
    description: "Reach 250 XP.",
    requiredXP: 250,
    color: "#ede9fe",
  },
  {
    id: 6,
    name: "Legendary Learner",
    icon: "👑",
    description: "Reach 500 XP.",
    requiredXP: 500,
    color: "#ffedd5",
  },
];

const missionPoints: Record<number, number> = {
  1: 25,
  2: 50,
  3: 100,
  4: 75,
};

const CLAIMED_KEY = "1moby-employee-claimed-missions";

export default function PointsBadgesPage() {
  const router = useRouter();
  const { text } = useLanguage();
  const tr = (th: string, en: string) => text({ th, en });
  const badgeName = (id: number, en: string) => {
    const names: Record<number, string> = {
      1: "ก้าวแรก", 2: "ผู้แสวงหาความรู้", 3: "นักสำรวจการเรียนรู้",
      4: "ดาวรุ่ง", 5: "แชมป์แห่งการเรียนรู้", 6: "ตำนานนักเรียนรู้",
    };
    return tr(names[id] ?? en, en);
  };
  const badgeDescription = (id: number, en: string) => {
    const descriptions: Record<number, string> = {
      1: "รับ XP 25 คะแนนแรกของคุณ", 2: "สะสม XP ให้ถึง 50 คะแนนจากกิจกรรมการเรียนรู้",
      3: "สะสม XP ให้ถึง 100 คะแนนจากการทำภารกิจ", 4: "สะสม XP ให้ถึง 150 คะแนน",
      5: "สะสม XP ให้ถึง 250 คะแนน", 6: "สะสม XP ให้ถึง 500 คะแนน",
    };
    return tr(descriptions[id] ?? en, en);
  };

  const [totalXP, setTotalXP] = useState(0);
  const [claimedMissions, setClaimedMissions] = useState<number[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    function loadPoints() {
      try {
        const stored = localStorage.getItem(CLAIMED_KEY);
        const parsed: unknown = JSON.parse(stored || "[]");

        const claimed = Array.isArray(parsed)
          ? parsed.filter(
              (id): id is number =>
                typeof id === "number" &&
                Object.prototype.hasOwnProperty.call(
                  missionPoints,
                  id
                )
            )
          : [];

        const uniqueClaimed = Array.from(new Set(claimed));

        const earnedXP = uniqueClaimed.reduce(
          (sum, id) => sum + missionPoints[id],
          0
        );

        setClaimedMissions(uniqueClaimed);
        setTotalXP(earnedXP);
      } catch {
        setClaimedMissions([]);
        setTotalXP(0);
      } finally {
        setLoaded(true);
      }
    }

    loadPoints();

    window.addEventListener("focus", loadPoints);
    window.addEventListener("storage", loadPoints);

    return () => {
      window.removeEventListener("focus", loadPoints);
      window.removeEventListener("storage", loadPoints);
    };
  }, []);

  const level = Math.floor(totalXP / 100) + 1;
  const currentLevelXP = totalXP % 100;
  const xpToNextLevel = 100 - currentLevelXP;
  const levelProgress = currentLevelXP;

  const unlockedCount = badges.filter(
    (badge) => totalXP >= badge.requiredXP
  ).length;

  const nextBadge = badges.find(
    (badge) => totalXP < badge.requiredXP
  );

  function openBadgeDetail(badgeId: number) {
    router.push(
      `/employee/points-badges/badge-detail?badgeId=${badgeId}`
    );
  }

  if (!loaded) {
    return (
      <main className="points-page">
        <p>{tr('กำลังโหลดคะแนนและเหรียญรางวัล...', 'Loading points and badges...')}</p>
      </main>
    );
  }

  return (
    <main className="points-page">
      {/* Breadcrumb */}
      <div className="breadcrumb">
        <span>{tr('พนักงาน', 'Employee')}</span>
        <span>/</span>
        <span>{tr('คะแนนและเหรียญรางวัล', 'Points & Badges')}</span>
      </div>

      {/* Header */}
      <div className="page-header">
        <div>
          <h1>{tr('คะแนนและเหรียญรางวัล', 'Points & Badges')}</h1>
          <p>
            {tr("ติดตามคะแนน XP เพิ่มระดับ และปลดล็อกความสำเร็จจากกิจกรรมการเรียนรู้", "Track your XP, level up, and unlock achievements through learning activities.")}
          </p>
        </div>

        <Link
          href="/employee/points-badges/point-transaction-history"
          className="history-link"
        >
          {tr('ดูประวัติคะแนน →', 'View Point History →')}
        </Link>
      </div>

      {/* Summary */}
      <section className="summary-grid">
        <div className="summary-card">
          <span className="summary-label">{tr('XP ที่ได้รับทั้งหมด', 'Total XP Earned')}</span>
          <div className="summary-value">
            ⭐ {totalXP.toLocaleString()} XP
          </div>
          <p>{tr('คะแนนประสบการณ์สะสมทั้งหมด', 'Lifetime experience points')}</p>
        </div>

        <div className="summary-card">
          <span className="summary-label">{tr('ระดับปัจจุบัน', 'Current Level')}</span>
          <div className="summary-value">{tr("ระดับ", "Level")} {level}</div>
          <p>{tr('สะสม XP เพิ่มเพื่อเลื่อนระดับ', 'Keep earning XP to level up')}</p>
        </div>

        <div className="summary-card">
          <span className="summary-label">{tr('เหรียญที่ปลดล็อกแล้ว', 'Badges Unlocked')}</span>
          <div className="summary-value">
            {unlockedCount}/{badges.length}
          </div>
          <p>{tr('ความสำเร็จที่ได้รับ', 'Achievements collected')}</p>
        </div>

        <div className="summary-card">
          <span className="summary-label">{tr('ภารกิจที่รับรางวัลแล้ว', 'Missions Claimed')}</span>
          <div className="summary-value">
            {claimedMissions.length}/4
          </div>
          <p>{tr('รางวัลที่รับจากภารกิจ', 'Rewards claimed from missions')}</p>
        </div>
      </section>

      {/* Level Progress */}
      <section className="level-card">
        <div className="section-heading">
          <div>
            <h2>{tr('ความคืบหน้าของระดับ', 'Level Progress')}</h2>
            <p>{tr('ความคืบหน้าไปยังระดับถัดไป', 'Your progress toward the next level.')}</p>
          </div>

          <strong>{tr("ระดับ", "Level")} {level}</strong>
        </div>

        <div className="level-labels">
          <span>{tr("ระดับ", "Level")} {level}</span>
          <span>{tr("ระดับ", "Level")} {level + 1}</span>
        </div>

        <div className="progress-track">
          <div
            className="progress-fill"
            style={{ width: `${levelProgress}%` }}
          />
        </div>

        <p className="progress-caption">
          {tr(`${xpToNextLevel} XP เพื่อไปถึงระดับ ${level + 1}`, `${xpToNextLevel} XP needed to reach Level ${level + 1}`)}
        </p>
      </section>

      {/* Badge Collection */}
      <section className="badges-section">
        <div className="section-heading">
          <div>
            <h2>{tr('คอลเลกชันเหรียญของฉัน', 'My Badge Collection')}</h2>
            <p>
              {tr("คลิกเหรียญเพื่อดูรายละเอียดและเงื่อนไขการปลดล็อก", "Click any badge to view its details and unlock requirements.")}
            </p>
          </div>

          <strong className="unlocked-count">
            {unlockedCount}/{badges.length} {tr("ปลดล็อกแล้ว", "Unlocked")}
          </strong>
        </div>

        <div className="badges-grid">
          {badges.map((badge) => {
            const unlocked = totalXP >= badge.requiredXP;

            return (
              <button
                key={badge.id}
                type="button"
                className={`badge-card ${
                  unlocked ? "badge-unlocked" : "badge-locked"
                }`}
                onClick={() => openBadgeDetail(badge.id)}
                aria-label={tr(`ดูรายละเอียดเหรียญ ${badgeName(badge.id, badge.name)}`, `View details for ${badgeName(badge.id, badge.name)}`)}
              >
                <div
                  className="badge-icon"
                  style={{ backgroundColor: badge.color }}
                >
                  {badge.icon}
                </div>

                <span
                  className={`badge-status ${
                    unlocked ? "status-unlocked" : "status-locked"
                  }`}
                >
                  {unlocked ? tr("✓ ปลดล็อกแล้ว", "✓ Unlocked") : tr("🔒 ยังไม่ปลดล็อก", "🔒 Locked")}
                </span>

                <h3>{badgeName(badge.id, badge.name)}</h3>

                <p className="badge-description">
                  {badgeDescription(badge.id, badge.description)}
                </p>

                <div className="badge-footer">
                  <span className="badge-points">
                    ⭐ {badge.requiredXP} XP
                  </span>

                  <span className="view-details">
                    {tr('ดูรายละเอียด →', 'View Details →')}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Next Achievement */}
      {nextBadge && (
        <section className="next-achievement">
          <div>
            <span className="next-label">
              {tr('ความสำเร็จถัดไป', 'NEXT ACHIEVEMENT')}
            </span>

            <h3>
              {nextBadge.icon} {badgeName(nextBadge.id, nextBadge.name)}
            </h3>

            <p>{badgeDescription(nextBadge.id, nextBadge.description)}</p>
          </div>

          <div className="next-right">
            <strong>
              {tr(`อีก ${nextBadge.requiredXP - totalXP} XP`, `${nextBadge.requiredXP - totalXP} XP to go`)}
            </strong>

            <button
              type="button"
              onClick={() => openBadgeDetail(nextBadge.id)}
            >
              {tr('ดูเหรียญ →', 'View Badge →')}
            </button>
          </div>
        </section>
      )}

      {/* Earn More XP */}
      <section className="earn-card">
        <div>
          <h3>{tr('อยากได้รับ XP เพิ่มไหม?', 'Want to earn more XP?')}</h3>
          <p>
            {tr("ทำภารกิจและกิจกรรมการเรียนรู้เพื่อปลดล็อกเหรียญเพิ่ม", "Complete missions and learning activities to unlock more badges.")}
          </p>
        </div>

        <Link href="/employee/missions">
          {tr('สำรวจภารกิจ →', 'Explore Missions →')}
        </Link>
      </section>

      <style jsx>{`
        .points-page {
          padding: 32px;
          min-height: 100vh;
          background: #f5f7fb;
          color: #111827;
        }

        .breadcrumb {
          display: flex;
          gap: 12px;
          margin-bottom: 24px;
          color: #64748b;
          font-size: 14px;
        }

        .page-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 20px;
          margin-bottom: 28px;
        }

        .page-header h1 {
          font-size: 30px;
          font-weight: 750;
          margin: 0 0 8px;
        }

        .page-header p {
          color: #64748b;
          margin: 0;
          line-height: 1.6;
        }

        .summary-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 18px;
          margin-bottom: 24px;
        }

        .summary-card {
          background: #ffffff;
          border: 1px solid #e2e8f0;
          border-radius: 14px;
          padding: 24px;
        }

        .summary-label {
          font-size: 14px;
          color: #64748b;
        }

        .summary-value {
          font-size: 28px;
          font-weight: 750;
          margin: 18px 0 10px;
          color: #111827;
        }

        .summary-card p {
          font-size: 13px;
          color: #64748b;
          margin: 0;
        }

        .level-card {
          background: #ffffff;
          border: 1px solid #e2e8f0;
          border-radius: 14px;
          padding: 28px;
          margin-bottom: 36px;
        }

        .section-heading {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 16px;
          margin-bottom: 24px;
        }

        .section-heading h2 {
          font-size: 23px;
          margin: 0 0 10px;
        }

        .section-heading p {
          color: #64748b;
          margin: 0;
          line-height: 1.6;
        }

        .level-labels {
          display: flex;
          justify-content: space-between;
          font-size: 14px;
          font-weight: 600;
          margin-bottom: 12px;
        }

        .progress-track {
          width: 100%;
          height: 12px;
          background: #e2e8f0;
          border-radius: 999px;
          overflow: hidden;
        }

        .progress-fill {
          height: 100%;
          background: #0066ff;
          border-radius: 999px;
          transition: width 0.3s;
        }

        .progress-caption {
          font-size: 14px;
          color: #64748b;
          margin: 14px 0 0;
        }

        .badges-section {
          margin-bottom: 28px;
        }

        .unlocked-count {
          color: #0066ff;
          white-space: nowrap;
        }

        .badges-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 20px;
        }

        .badge-card {
          width: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
          background: #ffffff;
          border: 1px solid #e2e8f0;
          border-radius: 16px;
          padding: 28px;
          text-align: center;
          cursor: pointer;
          font: inherit;
          color: inherit;
          transition:
            border-color 0.2s,
            box-shadow 0.2s,
            transform 0.2s;
        }

        .badge-card:hover {
          border-color: #0066ff;
          box-shadow: 0 8px 28px rgba(0, 102, 255, 0.1);
          transform: translateY(-3px);
        }

        .badge-card:focus-visible {
          outline: 3px solid #0066ff;
          outline-offset: 3px;
        }

        .badge-locked {
          opacity: 0.72;
        }

        .badge-icon {
          width: 86px;
          height: 86px;
          border-radius: 22px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 43px;
          margin-bottom: 18px;
        }

        .badge-status {
          font-size: 13px;
          font-weight: 700;
          margin-bottom: 14px;
        }

        .status-unlocked {
          color: #059669;
        }

        .status-locked {
          color: #94a3b8;
        }

        .badge-card h3 {
          font-size: 20px;
          margin: 0 0 14px;
        }

        .badge-description {
          color: #64748b;
          font-size: 14px;
          line-height: 1.7;
          margin: 0 0 24px;
          min-height: 48px;
        }

        .badge-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 12px;
          width: 100%;
          border-top: 1px solid #e2e8f0;
          padding-top: 20px;
          margin-top: auto;
        }

        .badge-points {
          color: #f59e0b;
          font-weight: 700;
          font-size: 14px;
        }

        .view-details {
          color: #0066ff;
          font-weight: 700;
          font-size: 14px;
        }

        .next-achievement {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 20px;
          padding: 28px;
          background: #ffffff;
          border: 1px solid #e2e8f0;
          border-radius: 14px;
          margin-bottom: 24px;
        }

        .next-label {
          font-size: 12px;
          font-weight: 700;
          color: #0066ff;
          letter-spacing: 1px;
        }

        .next-achievement h3 {
          margin: 12px 0;
          font-size: 21px;
        }

        .next-achievement p {
          color: #64748b;
          margin: 0;
        }

        .next-right {
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          gap: 14px;
        }

        .next-right strong {
          color: #f59e0b;
          white-space: nowrap;
        }

        .next-right button {
          border: none;
          background: #0066ff;
          color: #ffffff;
          padding: 12px 20px;
          border-radius: 9px;
          cursor: pointer;
          font-weight: 700;
        }

        .earn-card {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 20px;
          padding: 28px;
          border-radius: 14px;
          background: #eaf2ff;
        }

        .earn-card h3 {
          margin: 0 0 10px;
          font-size: 20px;
        }

        .earn-card p {
          margin: 0;
          color: #64748b;
          line-height: 1.6;
        }

        @media (max-width: 1100px) {
          .summary-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .badges-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (max-width: 700px) {
          .points-page {
            padding: 16px;
          }

          .page-header,
          .section-heading,
          .next-achievement,
          .earn-card {
            flex-direction: column;
            align-items: flex-start;
          }

          .summary-grid {
            grid-template-columns: 1fr;
          }

          .badges-grid {
            grid-template-columns: 1fr;
          }

          .next-right {
            align-items: flex-start;
          }
        }
      `}</style>

      <style jsx global>{`
        .history-link {
          color: #0066ff;
          text-decoration: none;
          font-weight: 600;
        }

        .earn-card > a {
          display: inline-block;
          padding: 13px 20px;
          background: #0066ff;
          color: #ffffff;
          border-radius: 9px;
          text-decoration: none;
          font-weight: 700;
          white-space: nowrap;
        }
      `}</style>
    </main>
  );
}