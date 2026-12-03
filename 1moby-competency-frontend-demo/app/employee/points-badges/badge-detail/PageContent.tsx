"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { useLanguage } from "@/providers/LanguageProvider";

type Badge = {
  id: number;
  name: string;
  icon: string;
  description: string;
  requiredXP: number;
  color: string;
  requirement: string;
};

const badges: Badge[] = [
  {
    id: 1,
    name: "First Step",
    icon: "🌱",
    description: "Earn your first 25 XP.",
    requiredXP: 25,
    color: "#dcfce7",
    requirement: "Earn at least 25 XP by completing missions.",
  },
  {
    id: 2,
    name: "Knowledge Seeker",
    icon: "📚",
    description: "Reach 50 XP through learning activities.",
    requiredXP: 50,
    color: "#dbeafe",
    requirement: "Earn at least 50 XP by completing missions.",
  },
  {
    id: 3,
    name: "Learning Explorer",
    icon: "🧭",
    description: "Reach 100 XP by completing missions.",
    requiredXP: 100,
    color: "#fef3c7",
    requirement: "Earn at least 100 XP by completing missions.",
  },
  {
    id: 4,
    name: "Rising Star",
    icon: "⭐",
    description: "Reach 150 XP.",
    requiredXP: 150,
    color: "#fce7f3",
    requirement: "Earn at least 150 XP by completing missions.",
  },
  {
    id: 5,
    name: "Learning Champion",
    icon: "🏆",
    description: "Reach 250 XP.",
    requiredXP: 250,
    color: "#ede9fe",
    requirement: "Earn at least 250 XP by completing missions.",
  },
  {
    id: 6,
    name: "Legendary Learner",
    icon: "👑",
    description: "Reach 500 XP.",
    requiredXP: 500,
    color: "#ffedd5",
    requirement: "Earn at least 500 XP by completing missions.",
  },
];

const missionPoints: Record<number, number> = {
  1: 25,
  2: 50,
  3: 100,
  4: 75,
};

export default function BadgeDetailPage() {
  const searchParams = useSearchParams();
  const { text } = useLanguage();

  const badgeId = Number(searchParams.get("badgeId") || "1");

  const badge = badges.find((item) => item.id === badgeId);

  const [totalXP, setTotalXP] = useState(0);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(
        "1moby-employee-claimed-missions"
      );

      const claimed = JSON.parse(stored || "[]");

      if (Array.isArray(claimed)) {
        const xp = claimed.reduce(
          (total: number, id: number) =>
            total + (missionPoints[id] || 0),
          0
        );

        setTotalXP(xp);
      }
    } catch {
      setTotalXP(0);
    }
  }, []);


  const badgeTranslations: Record<number, { name: string; description: string; requirement: string }> = {
    1: { name: "ก้าวแรก", description: "รับ XP 25 คะแนนแรกของคุณ", requirement: "สะสมอย่างน้อย 25 XP จากการทำภารกิจ" },
    2: { name: "ผู้แสวงหาความรู้", description: "สะสม 50 XP จากกิจกรรมการเรียนรู้", requirement: "สะสมอย่างน้อย 50 XP จากการทำภารกิจ" },
    3: { name: "นักสำรวจการเรียนรู้", description: "สะสม 100 XP จากการทำภารกิจ", requirement: "สะสมอย่างน้อย 100 XP จากการทำภารกิจ" },
    4: { name: "ดาวรุ่ง", description: "สะสมให้ถึง 150 XP", requirement: "สะสมอย่างน้อย 150 XP จากการทำภารกิจ" },
    5: { name: "แชมป์แห่งการเรียนรู้", description: "สะสมให้ถึง 250 XP", requirement: "สะสมอย่างน้อย 250 XP จากการทำภารกิจ" },
    6: { name: "ตำนานนักเรียนรู้", description: "สะสมให้ถึง 500 XP", requirement: "สะสมอย่างน้อย 500 XP จากการทำภารกิจ" },
  };
  const localizedBadge = badge ? badgeTranslations[badge.id] : undefined;
  const badgeName = badge ? text({ th: localizedBadge?.name ?? badge.name, en: badge.name }) : "";
  const badgeDescription = badge ? text({ th: localizedBadge?.description ?? badge.description, en: badge.description }) : "";
  const badgeRequirement = badge ? text({ th: localizedBadge?.requirement ?? badge.requirement, en: badge.requirement }) : "";
  if (!badge) {
    return (
      <main className="badge-page">
        <h1>{text({ th: "ไม่พบเหรียญรางวัล", en: "Badge Not Found" })}</h1>
        <p>{text({ th: "ไม่พบเหรียญรางวัลที่คุณเลือก", en: "The requested badge does not exist." })}</p>

        <Link href="/employee/points-badges" className="back-button">
          {text({ th: "← กลับไปหน้าคะแนนและเหรียญรางวัล", en: "← Back to Points & Badges" })}
        </Link>

        <style jsx>{`
          .badge-page {
            padding: 32px;
          }
        `}</style>
      </main>
    );
  }

  const unlocked = totalXP >= badge.requiredXP;

  const progress = Math.min(
    100,
    Math.round((totalXP / badge.requiredXP) * 100)
  );

  const remainingXP = Math.max(0, badge.requiredXP - totalXP);

  return (
    <main className="badge-page">
      <div className="breadcrumb">
        <Link href="/employee/points-badges">
          {text({ th: "คะแนนและเหรียญรางวัล", en: "Points & Badges" })}
        </Link>

        <span>/</span>
        <span>{text({ th: "รายละเอียดเหรียญรางวัล", en: "Badge Detail" })}</span>
      </div>

      <div className="page-header">
        <div>
          <h1>{text({ th: "รายละเอียดเหรียญรางวัล", en: "Badge Detail" })}</h1>
          <p>{text({ th: "ดูข้อมูลเหรียญรางวัลและเงื่อนไขการปลดล็อก", en: "View your badge information and unlock requirements." })}</p>
        </div>

        <Link href="/employee/points-badges" className="back-button">
          {text({ th: "← กลับไปหน้าเหรียญรางวัล", en: "← Back to Badges" })}
        </Link>
      </div>

      <div className="content-grid">
        <section className="badge-card">
          <div
            className="badge-icon"
            style={{ backgroundColor: badge.color }}
          >
            {badge.icon}
          </div>

          <div
            className={`status ${
              unlocked ? "unlocked" : "locked"
            }`}
          >
            {unlocked ? text({ th: "✓ ปลดล็อกแล้ว", en: "✓ Unlocked" }) : text({ th: "🔒 ยังไม่ปลดล็อก", en: "🔒 Locked" })}
          </div>

          <h2>{badgeName}</h2>

          <p className="description">{badgeDescription}</p>

          <div className="divider" />

          <div className="info-row">
            <span>{text({ th: "XP ที่ต้องใช้", en: "Required XP" })}</span>
            <strong>⭐ {badge.requiredXP} XP</strong>
          </div>

          <div className="info-row">
            <span>{text({ th: "XP สะสมของคุณ", en: "Your Total XP" })}</span>
            <strong>{totalXP} XP</strong>
          </div>

          <div className="info-row">
            <span>{text({ th: "สถานะเหรียญรางวัล", en: "Badge Status" })}</span>
            <strong className={unlocked ? "green" : "gray"}>
              {unlocked ? text({ th: "ปลดล็อกแล้ว", en: "Unlocked" }) : text({ th: "ยังไม่ปลดล็อก", en: "Locked" })}
            </strong>
          </div>
        </section>

        <section className="details-card">
          <h3>{text({ th: "เกี่ยวกับเหรียญรางวัลนี้", en: "About This Badge" })}</h3>

          <p>{badgeDescription}</p>

          <div className="divider" />

          <h3>{text({ th: "เงื่อนไขการปลดล็อก", en: "Unlock Requirement" })}</h3>

          <p>{badgeRequirement}</p>

          <div className="progress-heading">
            <span>{text({ th: "ความคืบหน้าของคุณ", en: "Your Progress" })}</span>
            <strong>{progress}%</strong>
          </div>

          <div className="progress-track">
            <div
              className="progress-fill"
              style={{ width: `${progress}%` }}
            />
          </div>

          <p className="progress-text">
            {unlocked
              ? text({ th: "ยินดีด้วย! คุณปลดล็อกเหรียญรางวัลนี้แล้ว", en: "Congratulations! You have unlocked this badge." })
              : text({ th: `สะสมอีก ${remainingXP} XP เพื่อปลดล็อกเหรียญรางวัลนี้`, en: `Earn ${remainingXP} more XP to unlock this badge.` })}
          </p>

          <div className="divider" />

          <h3>{text({ th: "วิธีรับ XP", en: "How to Earn XP" })}</h3>

          <p>
            {text({ th: "ทำกิจกรรมการเรียน สอบ Post-test ให้ผ่าน", en: "Complete learning activities, pass post-tests," })}
            and claim rewards from available missions.
          </p>

          <Link href="/employee/missions" className="mission-button">
            {text({ th: "ดูภารกิจ →", en: "View Missions →" })}
          </Link>
        </section>
      </div>

      <style jsx>{`
        .badge-page {
          padding: 32px;
          min-height: 100vh;
          background: #f5f7fb;
          color: #111827;
        }

        .breadcrumb {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 24px;
          color: #64748b;
          font-size: 14px;
        }

        .breadcrumb :global(a) {
          color: #0066ff;
          text-decoration: none;
        }

        .page-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          margin-bottom: 28px;
        }

        .page-header h1 {
          font-size: 28px;
          margin: 0 0 8px;
        }

        .page-header p {
          margin: 0;
          color: #64748b;
        }

        .back-button {
          display: inline-block;
          background: #ffffff;
          border: 1px solid #e2e8f0;
          padding: 12px 18px;
          border-radius: 10px;
          color: #0066ff;
          text-decoration: none;
          font-weight: 600;
        }

        .content-grid {
          display: grid;
          grid-template-columns: 1fr 1.3fr;
          gap: 24px;
          align-items: start;
        }

        .badge-card,
        .details-card {
          background: #ffffff;
          border: 1px solid #e2e8f0;
          border-radius: 16px;
          padding: 32px;
        }

        .badge-card {
          text-align: center;
        }

        .badge-icon {
          width: 120px;
          height: 120px;
          border-radius: 24px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 60px;
          margin: 0 auto 20px;
        }

        .status {
          font-size: 14px;
          font-weight: 700;
          margin-bottom: 16px;
        }

        .unlocked,
        .green {
          color: #059669;
        }

        .locked,
        .gray {
          color: #94a3b8;
        }

        .badge-card h2 {
          font-size: 26px;
          margin: 0 0 12px;
        }

        .description {
          color: #64748b;
          line-height: 1.7;
        }

        .divider {
          height: 1px;
          background: #e2e8f0;
          margin: 26px 0;
        }

        .info-row {
          display: flex;
          justify-content: space-between;
          gap: 16px;
          padding: 12px 0;
          text-align: left;
          color: #64748b;
        }

        .info-row strong {
          color: #111827;
        }

        .info-row .green {
          color: #059669;
        }

        .info-row .gray {
          color: #94a3b8;
        }

        .details-card h3 {
          font-size: 20px;
          margin: 0 0 16px;
        }

        .details-card p {
          color: #64748b;
          line-height: 1.8;
        }

        .progress-heading {
          display: flex;
          justify-content: space-between;
          margin-top: 28px;
          margin-bottom: 12px;
        }

        .progress-track {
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

        .progress-text {
          margin-top: 12px;
          font-size: 14px;
        }

        .mission-button {
          display: inline-block;
          background: #0066ff;
          color: #ffffff;
          padding: 13px 22px;
          border-radius: 10px;
          text-decoration: none;
          font-weight: 600;
          margin-top: 12px;
        }

        @media (max-width: 900px) {
          .content-grid {
            grid-template-columns: 1fr;
          }

          .page-header {
            flex-direction: column;
            align-items: flex-start;
          }
        }

        @media (max-width: 600px) {
          .badge-page {
            padding: 16px;
          }

          .badge-card,
          .details-card {
            padding: 22px;
          }
        }
      `}</style>

      <style jsx global>{`
        .back-button,
        .mission-button {
          cursor: pointer;
        }
      `}</style>
    </main>
  );
}