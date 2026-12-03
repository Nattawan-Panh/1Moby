"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/providers/LanguageProvider";

type Mission = {
  id: number;
  title: string;
  description: string;
  type: "Daily" | "Weekly" | "Learning";
  points: number;
};

type MissionStatus = "Locked" | "Ready to Claim" | "Completed";

const missions: Mission[] = [
  {
    id: 1,
    title: "Complete One Lesson",
    description: "Complete at least one lesson in My Learning.",
    type: "Daily",
    points: 25,
  },
  {
    id: 2,
    title: "Pass a Post-test",
    description: "Pass at least one course post-test with 70% or higher.",
    type: "Weekly",
    points: 50,
  },
  {
    id: 3,
    title: "Complete a Course",
    description: "Finish all lessons and pass a course post-test.",
    type: "Learning",
    points: 100,
  },
  {
    id: 4,
    title: "Learning Explorer",
    description: "Complete lessons from at least two different courses.",
    type: "Weekly",
    points: 75,
  },
];

const missionThai: Record<number, { title: string; description: string }> = {
  1: { title: "เรียนจบหนึ่งบทเรียน", description: "เรียนให้จบอย่างน้อยหนึ่งบทเรียนในเมนูการเรียนของฉัน" },
  2: { title: "สอบผ่านแบบทดสอบหลังเรียน", description: "สอบผ่าน Post-test อย่างน้อยหนึ่งหลักสูตรด้วยคะแนน 70% ขึ้นไป" },
  3: { title: "เรียนจบหนึ่งหลักสูตร", description: "เรียนครบทุกบทเรียนและสอบผ่าน Post-test ของหลักสูตร" },
  4: { title: "นักสำรวจการเรียนรู้", description: "เรียนจบบทเรียนจากหลักสูตรที่แตกต่างกันอย่างน้อยสองหลักสูตร" },
};

const typeThai: Record<Mission["type"], string> = {
  Daily: "รายวัน", Weekly: "รายสัปดาห์", Learning: "การเรียนรู้",
};

const statusThai: Record<MissionStatus, string> = {
  Locked: "ยังไม่ปลดล็อก", "Ready to Claim": "พร้อมรับรางวัล", Completed: "สำเร็จแล้ว",
};

const COURSE_LESSON_COUNTS: Record<number, number> = {
  1: 5,
  2: 4,
  3: 5,
};

const CLAIMED_KEY = "1moby-employee-claimed-missions";

function getCompletedLessons(courseId: number): number[] {
  try {
    const saved = localStorage.getItem(`1moby-lessons-completed-${courseId}`);

    if (!saved) return [];

    const parsed: unknown = JSON.parse(saved);

    if (!Array.isArray(parsed)) return [];

    const lessonCount = COURSE_LESSON_COUNTS[courseId];

    return [
      ...new Set(
        parsed.filter(
          (value): value is number =>
            typeof value === "number" &&
            Number.isInteger(value) &&
            value >= 1 &&
            value <= lessonCount,
        ),
      ),
    ];
  } catch {
    return [];
  }
}

function getPostTestScore(courseId: number): number {
  const saved = localStorage.getItem(`1moby-post-test-${courseId}`);

  if (saved === null || saved.trim() === "") return 0;

  const score = Number(saved);

  return Number.isFinite(score) && score >= 0 && score <= 100 ? score : 0;
}

export default function MissionsPage() {
  const { language, text } = useLanguage();
  const tr = (th: string, en: string) => text({ th, en });
  const [claimedIds, setClaimedIds] = useState<number[]>([]);
  const [eligibleIds, setEligibleIds] = useState<number[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    try {
      const saved = localStorage.getItem(CLAIMED_KEY);

      if (saved) {
        const parsed: unknown = JSON.parse(saved);

        if (Array.isArray(parsed)) {
          setClaimedIds(
            parsed.filter(
              (id): id is number =>
                typeof id === "number" &&
                missions.some((mission) => mission.id === id),
            ),
          );
        }
      }
    } catch {
      setClaimedIds([]);
    }

    const courseIds = Object.keys(COURSE_LESSON_COUNTS).map(Number);

    const lessonData = courseIds.map((courseId) => ({
      courseId,
      completedLessons: getCompletedLessons(courseId),
      score: getPostTestScore(courseId),
    }));

    const hasCompletedLesson = lessonData.some(
      (course) => course.completedLessons.length > 0,
    );

    const hasPassedPostTest = lessonData.some((course) => course.score >= 70);

    const hasCompletedCourse = lessonData.some(
      (course) =>
        course.completedLessons.length ===
          COURSE_LESSON_COUNTS[course.courseId] && course.score >= 70,
    );

    const coursesWithCompletedLessons = lessonData.filter(
      (course) => course.completedLessons.length > 0,
    ).length;

    const eligible: number[] = [];

    if (hasCompletedLesson) eligible.push(1);
    if (hasPassedPostTest) eligible.push(2);
    if (hasCompletedCourse) eligible.push(3);
    if (coursesWithCompletedLessons >= 2) eligible.push(4);

    setEligibleIds(eligible);
    setLoaded(true);
  }, []);

  const claimMission = (missionId: number) => {
    if (!eligibleIds.includes(missionId)) return;
    if (claimedIds.includes(missionId)) return;

    const updated = [...claimedIds, missionId];

    setClaimedIds(updated);
    localStorage.setItem(CLAIMED_KEY, JSON.stringify(updated));
  };

  const getStatus = (missionId: number): MissionStatus => {
    if (claimedIds.includes(missionId)) return "Completed";

    if (eligibleIds.includes(missionId)) return "Ready to Claim";

    return "Locked";
  };

  const completedCount = missions.filter(
    (mission) => getStatus(mission.id) === "Completed",
  ).length;

  const readyCount = missions.filter(
    (mission) => getStatus(mission.id) === "Ready to Claim",
  ).length;

  const totalPoints = missions
    .filter((mission) => claimedIds.includes(mission.id))
    .reduce((total, mission) => total + mission.points, 0);

  const progress = Math.round((completedCount / missions.length) * 100);

  const filteredMissions = missions.filter(
    (mission) => filter === "All" || getStatus(mission.id) === filter,
  );

  if (!loaded) {
    return <p>{tr("กำลังโหลดภารกิจ...", "Loading missions...")}</p>;
  }

  return (
    <div className="missions-page">
      <header className="missions-header">
        <div>
          <h1>{tr("ภารกิจของฉัน", "My Missions")}</h1>
          <p>{tr("ทำกิจกรรมการเรียนรู้ให้สำเร็จและรับรางวัลของคุณ", "Complete learning activities and claim your rewards.")}</p>
        </div>

        <Link href="/employee/my-learning" className="learning-link">
          {tr("ไปยังการเรียนของฉัน →", "Go to My Learning →")}
        </Link>
      </header>

      <div className="summary-grid">
        <div className="summary-card">
          <span>{tr("ภารกิจทั้งหมด", "Total Missions")}</span>
          <strong>{missions.length}</strong>
        </div>

        <div className="summary-card">
          <span>{tr("พร้อมรับรางวัล", "Ready to Claim")}</span>
          <strong>{readyCount}</strong>
        </div>

        <div className="summary-card">
          <span>{tr("สำเร็จแล้ว", "Completed")}</span>
          <strong>{completedCount}</strong>
        </div>

        <div className="summary-card">
          <span>{tr("คะแนนที่ได้รับ", "Points Earned")}</span>
          <strong>{totalPoints} XP</strong>
        </div>
      </div>

      <section className="progress-section">
        <div className="progress-heading">
          <h2>{tr("ความคืบหน้าภารกิจ", "Mission Progress")}</h2>
          <strong>{progress}%</strong>
        </div>

        <div className="progress-track">
          <div style={{ width: `${progress}%` }} />
        </div>

        <p>
          {tr(`${completedCount} จาก ${missions.length} ภารกิจสำเร็จแล้ว`, `${completedCount} of ${missions.length} missions completed`)}
        </p>
      </section>

      <section className="missions-section">
        <div className="section-heading">
          <h2>{tr("ภารกิจที่มี", "Available Missions")}</h2>

          <select
            value={filter}
            onChange={(event) => setFilter(event.target.value)}
          >
            <option value="All">{tr("ภารกิจทั้งหมด", "All Missions")}</option>
            <option value="Locked">{tr("ยังไม่ปลดล็อก", "Locked")}</option>
            <option value="Ready to Claim">{tr("พร้อมรับรางวัล", "Ready to Claim")}</option>
            <option value="Completed">{tr("สำเร็จแล้ว", "Completed")}</option>
          </select>
        </div>

        <div className="missions-grid">
          {filteredMissions.map((mission) => {
            const status = getStatus(mission.id);

            return (
              <article className="mission-card" key={mission.id}>
                <div className="mission-top">
                  <span className="mission-type">{language === "th" ? typeThai[mission.type] : mission.type}</span>

                  <span
                    className={`mission-status ${
                      status === "Completed"
                        ? "completed"
                        : status === "Ready to Claim"
                          ? "ready"
                          : ""
                    }`}
                  >
                    {language === "th" ? statusThai[status] : status}
                  </span>
                </div>
                <h3>{language === "th" ? missionThai[mission.id].title : mission.title}</h3>
                <p>{language === "th" ? missionThai[mission.id].description : mission.description}</p>
                <Link
                  href={`/employee/missions/mission-detail?missionId=${mission.id}`}
                  className="mission-detail-link"
                >
                  {tr("ดูรายละเอียด →", "View Details →")}
                </Link>

                <div></div>

                <div className="mission-footer">
                  <span className="mission-points">⭐ {mission.points} XP</span>

                  {status === "Locked" ? (
                    <Link
                      href="/employee/my-learning"
                      className="mission-action"
                    >
                      {tr("ไปเรียน", "Go to Learning")}
                    </Link>
                  ) : (
                    <button
                      onClick={() => claimMission(mission.id)}
                      disabled={status === "Completed"}
                    >
                      {status === "Completed" ? tr("รับแล้ว ✓", "Claimed ✓") : tr("รับรางวัล", "Claim Reward")}
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        {filteredMissions.length === 0 && (
          <p className="empty-message">{tr("ไม่พบภารกิจในสถานะนี้", "No missions found for this status.")}</p>
        )}
      </section>

      <style jsx>{`
        .missions-page {
          padding: 8px 0 40px;
          width: 100%;
          min-width: 0;
        }

        .missions-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 20px;
          margin-bottom: 28px;
        }

        .missions-header h1 {
          font-size: 28px;
          margin: 0 0 8px;
        }

        .missions-header p {
          margin: 0;
          color: var(--muted);
          font-size: 14px;
        }

        .summary-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 16px;
          margin-bottom: 24px;
        }

        .summary-card,
        .progress-section,
        .mission-card {
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: 12px;
        }

        .summary-card {
          padding: 22px;
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .summary-card span {
          font-size: 13px;
          color: var(--muted);
        }

        .summary-card strong {
          font-size: 26px;
          color: var(--text);
        }

        .progress-section {
          padding: 24px;
          margin-bottom: 30px;
        }

        .progress-heading {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 16px;
        }

        .progress-heading h2 {
          margin: 0;
          font-size: 18px;
        }

        .progress-heading strong {
          color: var(--primary);
        }

        .progress-track {
          height: 10px;
          background: var(--border);
          border-radius: 20px;
          overflow: hidden;
        }

        .progress-track div {
          height: 100%;
          background: var(--primary);
          border-radius: 20px;
          transition: width 0.3s;
        }

        .progress-section p {
          font-size: 13px;
          color: var(--muted);
          margin-bottom: 0;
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

        .section-heading select {
          padding: 10px 14px;
          border: 1px solid var(--border);
          background: var(--surface);
          color: var(--text);
          border-radius: 8px;
        }

        .missions-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 18px;
        }

        .mission-card {
          padding: 22px;
          min-width: 0;
        }

        .mission-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 10px;
          margin-bottom: 18px;
        }

        .mission-type {
          background: rgba(0, 107, 255, 0.1);
          color: #1680ff;
          padding: 6px 10px;
          border-radius: 6px;
          font-size: 12px;
          font-weight: 600;
        }

        .mission-status {
          font-size: 12px;
          color: var(--muted);
          font-weight: 600;
        }

        .mission-status.ready {
          color: #f59e0b;
        }

        .mission-status.completed {
          color: #10b981;
        }

        .mission-card h3 {
          font-size: 18px;
          margin: 0 0 10px;
        }

        .mission-card p {
          color: var(--muted);
          font-size: 14px;
          line-height: 1.6;
          min-height: 45px;
        }

        .mission-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 12px;
          margin-top: 24px;
        }

        .mission-points {
          font-size: 14px;
          font-weight: 700;
          color: #f59e0b;
        }

        .mission-footer button {
          background: var(--primary);
          color: white;
          border: none;
          border-radius: 8px;
          padding: 10px 14px;
          font-weight: 600;
          cursor: pointer;
        }

        .mission-footer button:disabled {
          background: #10b981;
          cursor: default;
        }

        .empty-message {
          color: var(--muted);
          text-align: center;
          padding: 30px;
        }

        @media (max-width: 1000px) {
          .summary-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (max-width: 650px) {
          .missions-header {
            flex-direction: column;
            align-items: stretch;
          }

          .summary-grid,
          .missions-grid {
            grid-template-columns: 1fr;
          }

          .section-heading {
            flex-direction: column;
            align-items: stretch;
          }

          .mission-footer {
            flex-wrap: wrap;
          }
        }
      `}</style>

      <style jsx global>{`
        .mission-detail-link {
          display: inline-block;
          margin-top: 12px;
          margin-bottom: 12px;
          color: #0066ff;
          font-size: 14px;
          font-weight: 600;
          text-decoration: none;
        }

        .mission-detail-link:hover {
          text-decoration: underline;
        }
        .missions-header .learning-link {
          color: var(--primary);
          font-size: 14px;
          font-weight: 600;
          text-decoration: none;
        }

        .mission-footer .mission-action {
          background: var(--primary);
          color: white;
          border-radius: 8px;
          padding: 10px 14px;
          text-decoration: none;
          font-size: 13px;
          font-weight: 600;
        }
      `}</style>
    </div>
  );
}
