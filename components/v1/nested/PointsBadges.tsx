"use client";

import Link from "next/link";
import { useLanguage } from "@/components/v1/providers";

export type PointsBadge = {
  id: string;
  name: string;
  nameTh?: string;
  icon: string;
  description: string;
  descriptionTh?: string;
  color: string;
  unlocked: boolean;
  awardedOn: string | null;
};

export type PointsSummary = {
  totalXP: number;
  balance: number;
  redeemed: number;
  expiring: number;
  missionsDone: number;
  missionsTotal: number;
};


export default function PointsBadgesPage({ badges, summary }: { badges: PointsBadge[]; summary: PointsSummary }) {
  const { text } = useLanguage();
  const tr = (th: string, en: string) => text({ th, en });
  const badgeName = (b: PointsBadge) => tr(b.nameTh || b.name, b.name);
  const badgeDescription = (b: PointsBadge) => tr(b.descriptionTh || b.description, b.description);

  const totalXP = summary.totalXP;

  const level = Math.floor(totalXP / 100) + 1;
  const currentLevelXP = totalXP % 100;
  const xpToNextLevel = 100 - currentLevelXP;
  const levelProgress = currentLevelXP;

  const unlockedCount = badges.filter((badge) => badge.unlocked).length;
  const nextBadge = badges.find((badge) => !badge.unlocked);

  return (
    <main className="points-page">
      {/* Breadcrumb */}
      <div className="breadcrumb">
        <span>{tr("พนักงาน", "Employee")}</span>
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
          href="/me/points/history"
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
          <span className="summary-label">{tr("แต้มคงเหลือ", "Available Points")}</span>
          <div className="summary-value">
            {summary.balance.toLocaleString()} pts
          </div>
          <p>
            {tr(`แลกแล้ว ${summary.redeemed.toLocaleString()} · ใกล้หมดอายุ ${summary.expiring.toLocaleString()}`, `Redeemed ${summary.redeemed.toLocaleString()} · expiring ${summary.expiring.toLocaleString()}`)}
          </p>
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
              {tr("เหรียญได้จากการประเมิน การเรียน IDP และภารกิจ — ไม่ใช่การสะสมแต้ม", "Badges come from assessments, learning, IDP and missions — not from points.")}
            </p>
          </div>

          <strong className="unlocked-count">
            {unlockedCount}/{badges.length} {tr("ปลดล็อกแล้ว", "Unlocked")}
          </strong>
        </div>

        <div className="badges-grid">
          {badges.map((badge) => {
            const unlocked = badge.unlocked;

            return (
              <div
                key={badge.id}
                className={`badge-card ${
                  unlocked ? "badge-unlocked" : "badge-locked"
                }`}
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

                <h3>{badgeName(badge)}</h3>

                <p className="badge-description">
                  {badgeDescription(badge)}
                </p>

                <div className="badge-footer">
                  <span className="badge-points">
                    {badge.awardedOn ? `🏅 ${badge.awardedOn}` : tr("🎯 ทำตามเงื่อนไขเพื่อปลดล็อก", "🎯 Meet the criteria to unlock")}
                  </span>
                </div>
              </div>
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
              {nextBadge.icon} {badgeName(nextBadge)}
            </h3>

            <p>{badgeDescription(nextBadge)}</p>
          </div>

          <div className="next-right">
            <strong>{tr("เหรียญถัดไปที่ปลดล็อกได้", "Your next badge to unlock")}</strong>

            <Link href="/me/missions">{tr("ดูภารกิจ →", "View Missions →")}</Link>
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

        <Link href="/me/missions">
          {tr('สำรวจภารกิจ →', 'Explore Missions →')}
        </Link>
      </section>

      <style jsx global>{`
        .points-page {
          padding: 32px;
          min-height: 100vh;
          background: #f5f7fb;
          color: #111827;
        }

        .points-page .breadcrumb {
          display: flex;
          gap: 12px;
          margin-bottom: 24px;
          color: #64748b;
          font-size: 14px;
        }

        .points-page .page-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 20px;
          margin-bottom: 28px;
        }

        .points-page .page-header h1 {
          font-size: 30px;
          font-weight: 750;
          margin: 0 0 8px;
        }

        .points-page .page-header p {
          color: #64748b;
          margin: 0;
          line-height: 1.6;
        }

        .points-page .summary-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 18px;
          margin-bottom: 24px;
        }

        .points-page .summary-card {
          background: #ffffff;
          border: 1px solid #e2e8f0;
          border-radius: 14px;
          padding: 24px;
        }

        .points-page .summary-label {
          font-size: 14px;
          color: #64748b;
        }

        .points-page .summary-value {
          font-size: 28px;
          font-weight: 750;
          margin: 18px 0 10px;
          color: #111827;
        }

        .points-page .summary-card p {
          font-size: 13px;
          color: #64748b;
          margin: 0;
        }

        .points-page .level-card {
          background: #ffffff;
          border: 1px solid #e2e8f0;
          border-radius: 14px;
          padding: 28px;
          margin-bottom: 36px;
        }

        .points-page .section-heading {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 16px;
          margin-bottom: 24px;
        }

        .points-page .section-heading h2 {
          font-size: 23px;
          margin: 0 0 10px;
        }

        .points-page .section-heading p {
          color: #64748b;
          margin: 0;
          line-height: 1.6;
        }

        .points-page .level-labels {
          display: flex;
          justify-content: space-between;
          font-size: 14px;
          font-weight: 600;
          margin-bottom: 12px;
        }

        .points-page .progress-track {
          width: 100%;
          height: 12px;
          background: #e2e8f0;
          border-radius: 999px;
          overflow: hidden;
        }

        .points-page .progress-fill {
          height: 100%;
          background: #0066ff;
          border-radius: 999px;
          transition: width 0.3s;
        }

        .points-page .progress-caption {
          font-size: 14px;
          color: #64748b;
          margin: 14px 0 0;
        }

        .points-page .badges-section {
          margin-bottom: 28px;
        }

        .points-page .unlocked-count {
          color: #0066ff;
          white-space: nowrap;
        }

        .points-page .badges-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 20px;
        }

        .points-page .badge-card {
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

        .points-page .badge-card:hover {
          border-color: #0066ff;
          box-shadow: 0 8px 28px rgba(0, 102, 255, 0.1);
          transform: translateY(-3px);
        }

        .points-page .badge-card:focus-visible {
          outline: 3px solid #0066ff;
          outline-offset: 3px;
        }

        .points-page .badge-locked {
          opacity: 0.72;
        }

        .points-page .badge-icon {
          width: 86px;
          height: 86px;
          border-radius: 22px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 43px;
          margin-bottom: 18px;
        }

        .points-page .badge-status {
          font-size: 13px;
          font-weight: 700;
          margin-bottom: 14px;
        }

        .points-page .status-unlocked {
          color: #059669;
        }

        .points-page .status-locked {
          color: #94a3b8;
        }

        .points-page .badge-card h3 {
          font-size: 20px;
          margin: 0 0 14px;
        }

        .points-page .badge-description {
          color: #64748b;
          font-size: 14px;
          line-height: 1.7;
          margin: 0 0 24px;
          min-height: 48px;
        }

        .points-page .badge-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 12px;
          width: 100%;
          border-top: 1px solid #e2e8f0;
          padding-top: 20px;
          margin-top: auto;
        }

        .points-page .badge-points {
          color: #f59e0b;
          font-weight: 700;
          font-size: 14px;
        }

        .points-page .view-details {
          color: #0066ff;
          font-weight: 700;
          font-size: 14px;
        }

        .points-page .next-achievement {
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

        .points-page .next-label {
          font-size: 12px;
          font-weight: 700;
          color: #0066ff;
          letter-spacing: 1px;
        }

        .points-page .next-achievement h3 {
          margin: 12px 0;
          font-size: 21px;
        }

        .points-page .next-achievement p {
          color: #64748b;
          margin: 0;
        }

        .points-page .next-right {
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          gap: 14px;
        }

        .points-page .next-right strong {
          color: #f59e0b;
          white-space: nowrap;
        }

        .points-page .next-right button,
        .points-page .next-right a {
          border: none;
          background: #0066ff;
          color: #ffffff;
          padding: 12px 20px;
          border-radius: 9px;
          cursor: pointer;
          font-weight: 700;
        }

        .points-page .earn-card {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 20px;
          padding: 28px;
          border-radius: 14px;
          background: #eaf2ff;
        }

        .points-page .earn-card h3 {
          margin: 0 0 10px;
          font-size: 20px;
        }

        .points-page .earn-card p {
          margin: 0;
          color: #64748b;
          line-height: 1.6;
        }

        @media (max-width: 1100px) {
          .points-page .summary-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .points-page .badges-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (max-width: 700px) {
          .points-page {
            padding: 16px;
          }

          .points-page .page-header,
          .points-page .section-heading,
          .points-page .next-achievement,
          .points-page .earn-card {
            flex-direction: column;
            align-items: flex-start;
          }

          .points-page .summary-grid {
            grid-template-columns: 1fr;
          }

          .points-page .badges-grid {
            grid-template-columns: 1fr;
          }

          .points-page .next-right {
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