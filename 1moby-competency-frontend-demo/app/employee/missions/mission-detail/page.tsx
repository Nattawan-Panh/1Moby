"use client";

import Link from "next/link";
import { useLanguage } from "@/providers/LanguageProvider";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";

type Mission = {
  id: number;
  title: string;
  description: string;
  category: string;
  points: number;
  icon: string;
  requirement: string;
};

const missions: Mission[] = [
  {
    id: 1,
    title: "Complete One Lesson",
    description: "Complete at least one lesson in My Learning.",
    category: "Daily",
    points: 25,
    icon: "📖",
    requirement: "Complete at least 1 lesson from any course.",
  },
  {
    id: 2,
    title: "Pass a Post-test",
    description: "Pass at least one course post-test with 70% or higher.",
    category: "Weekly",
    points: 50,
    icon: "📝",
    requirement: "Achieve at least 70% in any course post-test.",
  },
  {
    id: 3,
    title: "Complete a Course",
    description: "Complete all lessons and pass the post-test.",
    category: "Achievement",
    points: 100,
    icon: "🎓",
    requirement:
      "Complete every lesson in a course and pass its post-test with at least 70%.",
  },
  {
    id: 4,
    title: "Learning Explorer",
    description: "Explore and complete lessons from different courses.",
    category: "Achievement",
    points: 75,
    icon: "🧭",
    requirement: "Complete lessons from at least 2 different courses.",
  },
];

// Display-only translations. Mission IDs and reward logic remain unchanged.
const missionThai: Record<number, { title: string; description: string; requirement: string }> = {
  1: { title: "เรียนจบหนึ่งบทเรียน", description: "เรียนให้จบอย่างน้อยหนึ่งบทเรียนใน My Learning", requirement: "เรียนให้จบอย่างน้อย 1 บทเรียนจากหลักสูตรใดก็ได้" },
  2: { title: "สอบผ่าน Post-test", description: "สอบ Post-test ของหลักสูตรใดก็ได้ให้ผ่านด้วยคะแนนอย่างน้อย 70%", requirement: "ทำคะแนน Post-test ของหลักสูตรใดก็ได้อย่างน้อย 70%" },
  3: { title: "เรียนจบหนึ่งหลักสูตร", description: "เรียนให้ครบทุกบทเรียนและสอบ Post-test ผ่าน", requirement: "เรียนให้ครบทุกบทเรียนของหลักสูตรหนึ่ง และสอบ Post-test ผ่านด้วยคะแนนอย่างน้อย 70%" },
  4: { title: "นักสำรวจการเรียนรู้", description: "สำรวจและเรียนบทเรียนจากหลักสูตรที่แตกต่างกัน", requirement: "เรียนจบบทเรียนจากหลักสูตรที่แตกต่างกันอย่างน้อย 2 หลักสูตร" },
};

const courses = [
  { id: 1, lessons: 5 },
  { id: 2, lessons: 4 },
  { id: 3, lessons: 5 },
];

const CLAIMED_KEY = "1moby-employee-claimed-missions";

function readCompletedLessons(courseId: number): number[] {
  try {
    const raw = localStorage.getItem(
      `1moby-lessons-completed-${courseId}`
    );

    const parsed: unknown = JSON.parse(raw || "[]");

    if (!Array.isArray(parsed)) return [];

    return parsed.filter(
      (value): value is number => typeof value === "number"
    );
  } catch {
    return [];
  }
}

function readPostTestScore(courseId: number): number {
  const value = localStorage.getItem(
    `1moby-post-test-${courseId}`
  );

  return Number(value ?? 0);
}

function readClaimedMissions(): number[] {
  try {
    const raw = localStorage.getItem(CLAIMED_KEY);

    const parsed: unknown = JSON.parse(raw || "[]");

    if (!Array.isArray(parsed)) return [];

    return parsed.filter(
      (value): value is number => typeof value === "number"
    );
  } catch {
    return [];
  }
}

function checkMissionCompletion(missionId: number): boolean {
  const progress = courses.map((course) => ({
    ...course,
    completedLessons: readCompletedLessons(course.id),
    postTestScore: readPostTestScore(course.id),
  }));

  switch (missionId) {
    case 1:
      return progress.some(
        (course) => course.completedLessons.length > 0
      );

    case 2:
      return progress.some(
        (course) => course.postTestScore >= 70
      );

    case 3:
      return progress.some(
        (course) =>
          course.completedLessons.length >= course.lessons &&
          course.postTestScore >= 70
      );

    case 4:
      return (
        progress.filter(
          (course) => course.completedLessons.length > 0
        ).length >= 2
      );

    default:
      return false;
  }
}

function MissionDetailContent() {
  const { text, language } = useLanguage();
  const tr = (th: string, en: string) => text({ th, en });
  const searchParams = useSearchParams();

  // รองรับทั้ง ?missionId=1 และ ?id=1
  const missionId = Number(
    searchParams.get("missionId") ??
      searchParams.get("id") ??
      "1"
  );

  const mission = missions.find((item) => item.id === missionId);
  const localizedMission = mission ? missionThai[mission.id] : null;

  const [claimedMissions, setClaimedMissions] = useState<number[]>([]);
  const [completed, setCompleted] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (!mission) {
      setLoaded(true);
      return;
    }

    setClaimedMissions(readClaimedMissions());
    setCompleted(checkMissionCompletion(mission.id));
    setLoaded(true);
  }, [mission]);

  function claimReward() {
    if (!mission || !completed) return;

    const latestClaimed = readClaimedMissions();

    if (latestClaimed.includes(mission.id)) {
      setClaimedMissions(latestClaimed);
      return;
    }

    const updated = [...latestClaimed, mission.id];

    localStorage.setItem(CLAIMED_KEY, JSON.stringify(updated));
    setClaimedMissions(updated);
  }

  if (!mission) {
    return (
      <main className="mission-detail-page">
        <div className="card">
          <h1>{tr("ไม่พบภารกิจ", "Mission Not Found")}</h1>
          <p>{tr("ไม่พบภารกิจที่คุณเลือก", "The requested mission does not exist.")}</p>
          <Link href="/employee/missions">← {tr("กลับไปหน้าภารกิจ", "Back to Missions")}</Link>
        </div>
      </main>
    );
  }

  const claimed = claimedMissions.includes(mission.id);

  return (
    <main className="mission-detail-page">
      <div className="breadcrumb">
        <Link href="/employee/missions">{tr("ภารกิจ", "Missions")}</Link>
        <span>/</span>
        <span>{language === "th" ? localizedMission?.title : mission.title}</span>
      </div>

      <div className="page-heading">
        <div>
          <h1>{tr("รายละเอียดภารกิจ", "Mission Detail")}</h1>
          <p>{tr("ดูเงื่อนไขภารกิจและรางวัลที่จะได้รับ", "View your mission requirements and rewards.")}</p>
        </div>

        <Link href="/employee/missions" className="back-link">
          ← {tr("กลับไปหน้าภารกิจ", "Back to Missions")}
        </Link>
      </div>

      <div className="content-grid">
        <section className="card main-card">
          <div className="mission-banner">
            <div className="mission-icon">{mission.icon}</div>
          </div>

          <div className="mission-content">
            <div className="mission-top">
              <span className="category">{mission.category === "Daily" ? tr("รายวัน", "Daily") : mission.category === "Weekly" ? tr("รายสัปดาห์", "Weekly") : tr("ความสำเร็จ", "Achievement")}</span>

              <span
                className={`status ${
                  claimed
                    ? "completed"
                    : completed
                      ? "ready"
                      : "progress"
                }`}
              >
                {!loaded ? tr("กำลังโหลด...", "Loading...") : claimed ? tr("สำเร็จแล้ว", "Completed") : completed ? tr("พร้อมรับรางวัล", "Ready to Claim") : tr("กำลังดำเนินการ", "In Progress")}
              </span>
            </div>

            <h2>{language === "th" ? localizedMission?.title : mission.title}</h2>
            <p className="description">{language === "th" ? localizedMission?.description : mission.description}</p>

            <div className="info-box">
              <h3>{tr("เงื่อนไขภารกิจ", "Mission Requirement")}</h3>
              <p>{language === "th" ? localizedMission?.requirement : mission.requirement}</p>
            </div>

            <div className="info-box">
              <h3>{tr("ความคืบหน้าของคุณ", "Your Progress")}</h3>

              <div className="progress-row">
                <span>{tr("สถานะภารกิจ", "Mission Status")}</span>
                <strong>{!loaded ? tr("กำลังโหลด...", "Loading...") : claimed ? tr("สำเร็จแล้ว", "Completed") : completed ? tr("พร้อมรับรางวัล", "Ready to Claim") : tr("กำลังดำเนินการ", "In Progress")}</strong>
              </div>

              <div className="progress-track">
                <div
                  className="progress-fill"
                  style={{
                    width: completed || claimed ? "100%" : "0%",
                  }}
                />
              </div>

              <p className="progress-text">
                {claimed
                  ? tr("คุณทำภารกิจสำเร็จและรับรางวัลแล้ว", "You have completed this mission and claimed your reward.")
                  : completed
                    ? tr("ภารกิจสำเร็จแล้ว! คุณสามารถรับ XP ได้", "Mission completed! You can claim your XP reward.")
                    : tr("ทำตามเงื่อนไขใน My Learning เพื่อปลดล็อกรางวัล", "Complete the requirement in My Learning to unlock this reward.")}
              </p>
            </div>
          </div>
        </section>

        <aside className="card reward-card">
          <h3>{tr("รางวัลภารกิจ", "Mission Reward")}</h3>

          <div className="reward-icon">⭐</div>

          <div className="reward-points">
            +{mission.points} XP
          </div>

          <p>{tr("รับคะแนนประสบการณ์เมื่อทำภารกิจนี้สำเร็จ", "Earn experience points by completing this mission.")}</p>

          {claimed ? (
            <button className="claim-button claimed" disabled>
              {tr("รับแล้ว ✓", "Claimed ✓")}
            </button>
          ) : completed ? (
            <button
              className="claim-button"
              onClick={claimReward}
              disabled={!loaded}
            >
              {tr("รับรางวัล", "Claim Reward")}
            </button>
          ) : (
            <Link
              href="/employee/my-learning"
              className="learning-button"
            >
              {tr("ไปยังการเรียนของฉัน →", "Go to My Learning →")}
            </Link>
          )}

          <div className="reward-note">
            {claimed
              ? tr("XP จากภารกิจนี้ถูกเพิ่มเข้าคะแนนรวมของคุณแล้ว", "Your XP reward has already been added to your total.")
              : tr("XP จะถูกเพิ่มเข้าบัญชีของคุณหลังจากกดรับรางวัล", "XP is added to your account after claiming the reward.")}
          </div>
        </aside>
      </div>

      <style jsx>{`
        .mission-detail-page {
          padding: 32px;
          color: var(--text, #111827);
          background: #f4f7fb;
          min-height: 100%;
        }

        .breadcrumb {
          display: flex;
          align-items: center;
          gap: 12px;
          font-size: 13px;
          color: #64748b;
          margin-bottom: 28px;
        }

        .page-heading {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 16px;
          margin-bottom: 28px;
        }

        .page-heading h1 {
          font-size: 28px;
          margin: 0 0 8px;
          font-weight: 750;
        }

        .page-heading p {
          color: #64748b;
          margin: 0;
          font-size: 14px;
        }

        .content-grid {
          display: grid;
          grid-template-columns: minmax(0, 1fr) 320px;
          gap: 24px;
          align-items: start;
        }

        .card {
          background: var(--surface, #fff);
          border: 1px solid var(--border, #e5e7eb);
          border-radius: 14px;
          overflow: hidden;
        }

        .mission-banner {
          background: #eaf2ff;
          min-height: 220px;
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .mission-icon {
          font-size: 72px;
        }

        .mission-content {
          padding: 28px;
        }

        .mission-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 12px;
        }

        .category {
          background: #e8f1ff;
          color: #0066ff;
          padding: 7px 12px;
          border-radius: 8px;
          font-size: 12px;
          font-weight: 700;
        }

        .status {
          padding: 7px 12px;
          border-radius: 20px;
          font-size: 12px;
          font-weight: 700;
        }

        .status.completed {
          background: #e4f8ed;
          color: #07985c;
        }

        .status.ready {
          background: #e7f0ff;
          color: #0066ff;
        }

        .status.progress {
          background: #fff4e5;
          color: #d97706;
        }

        .mission-content h2 {
          font-size: 26px;
          margin: 24px 0 12px;
        }

        .description {
          color: #64748b;
          line-height: 1.7;
          margin-bottom: 28px;
        }

        .info-box {
          background: #f8fafc;
          padding: 22px;
          border-radius: 12px;
          margin-top: 18px;
        }

        .info-box h3 {
          margin: 0 0 14px;
          font-size: 16px;
        }

        .info-box p {
          color: #64748b;
          font-size: 14px;
          line-height: 1.7;
          margin: 0;
        }

        .progress-row {
          display: flex;
          justify-content: space-between;
          gap: 12px;
          font-size: 14px;
          margin-bottom: 14px;
        }

        .progress-track {
          height: 10px;
          background: #e5e7eb;
          border-radius: 10px;
          overflow: hidden;
        }

        .progress-fill {
          height: 100%;
          background: #0066ff;
          border-radius: 10px;
          transition: width 0.3s;
        }

        .progress-text {
          margin-top: 14px !important;
        }

        .reward-card {
          padding: 26px;
          text-align: center;
        }

        .reward-card h3 {
          text-align: left;
          margin: 0 0 30px;
          font-size: 18px;
        }

        .reward-icon {
          font-size: 58px;
          margin-bottom: 12px;
        }

        .reward-points {
          font-size: 34px;
          font-weight: 800;
          color: #f59e0b;
          margin-bottom: 14px;
        }

        .reward-card > p {
          color: #64748b;
          font-size: 14px;
          line-height: 1.6;
          margin-bottom: 26px;
        }

        .claim-button {
          width: 100%;
          border: none;
          background: #0066ff;
          color: white;
          padding: 14px;
          border-radius: 9px;
          font-weight: 700;
          cursor: pointer;
          font-size: 14px;
        }

        .claim-button.claimed {
          background: #10b981;
          cursor: not-allowed;
        }

        .reward-note {
          margin-top: 20px;
          color: #64748b;
          font-size: 12px;
          line-height: 1.6;
        }

        @media (max-width: 900px) {
          .content-grid {
            grid-template-columns: 1fr;
          }

          .mission-detail-page {
            padding: 20px;
          }

          .page-heading {
            align-items: flex-start;
            flex-direction: column;
          }
        }
      `}</style>

      <style jsx global>{`
        .mission-detail-page .breadcrumb a,
        .mission-detail-page .back-link {
          color: #0066ff;
          text-decoration: none;
          font-size: 14px;
          font-weight: 600;
        }

        .mission-detail-page .learning-button {
          display: block;
          background: #0066ff;
          color: white;
          text-decoration: none;
          text-align: center;
          padding: 14px;
          border-radius: 9px;
          font-weight: 700;
          font-size: 14px;
        }

        .mission-detail-page .learning-button:hover {
          opacity: 0.9;
        }
      `}</style>
    </main>
  );
}

function MissionLoadingFallback() {
  const { text } = useLanguage();
  return <div style={{ padding: 32 }}>{text({ th: "กำลังโหลดภารกิจ...", en: "Loading mission..." })}</div>;
}

export default function Page() {
  return (
    <Suspense fallback={<MissionLoadingFallback />}>
      <MissionDetailContent />
    </Suspense>
  );
}