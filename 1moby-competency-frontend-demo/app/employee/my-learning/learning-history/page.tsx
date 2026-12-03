"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useLanguage } from "@/providers/LanguageProvider";

type Course = {
  id: number;
  title: string;
  category: string;
  totalLessons: number;
};

type CourseHistory = Course & {
  completedLessons: number;
  progress: number;
  score: number | null;
  status: "Not Started" | "In Progress" | "Completed";
  lastLesson: number;
};

type FilterType = "All" | "Completed" | "In Progress" | "Not Started";

const PASS_SCORE = 70;

const courses: Course[] = [
  {
    id: 1,
    title: "Software Engineering Fundamentals",
    category: "Technical Skill",
    totalLessons: 5,
  },
  {
    id: 2,
    title: "Effective Communication",
    category: "Core Competency",
    totalLessons: 4,
  },
  {
    id: 3,
    title: "Agile Project Management",
    category: "Technical Skill",
    totalLessons: 5,
  },
];

function getCourseHistory(course: Course): CourseHistory {
  // อ่านบทเรียนที่เรียนจบจาก Lesson Player
  const completedKey = `1moby-lessons-completed-${course.id}`;
  const completedValue = localStorage.getItem(completedKey);

  let completedLessonNumbers: number[] = [];

  if (completedValue) {
    try {
      const parsed: unknown = JSON.parse(completedValue);

      if (Array.isArray(parsed)) {
        completedLessonNumbers = parsed.filter(
          (value): value is number =>
            typeof value === "number" &&
            Number.isInteger(value) &&
            value >= 1 &&
            value <= course.totalLessons,
        );
      }
    } catch {
      completedLessonNumbers = [];
    }
  }

  const completedLessons = new Set(completedLessonNumbers).size;

  // อ่านคะแนน Post-test
  const scoreKey = `1moby-post-test-${course.id}`;
  const savedScore = localStorage.getItem(scoreKey);

  let score: number | null = null;

  if (savedScore !== null) {
    const parsedScore = Number(savedScore);

    if (
      Number.isFinite(parsedScore) &&
      parsedScore >= 0 &&
      parsedScore <= 100
    ) {
      score = parsedScore;
    }
  }

  // อ่านบทเรียนล่าสุด
  const lastLessonKey = `1moby-last-lesson-${course.id}`;
  const savedLastLesson = Number(localStorage.getItem(lastLessonKey) || 1);

  const lastLesson =
    Number.isInteger(savedLastLesson) &&
    savedLastLesson >= 1 &&
    savedLastLesson <= course.totalLessons
      ? savedLastLesson
      : 1;

  // สอบผ่าน = จบคอร์ส 100%
  const passed = score !== null && score >= PASS_SCORE;

  const progress = passed
    ? 100
    : Math.round((completedLessons / course.totalLessons) * 80);

  const status: CourseHistory["status"] = passed
    ? "Completed"
    : completedLessons > 0
      ? "In Progress"
      : "Not Started";

  return {
    ...course,
    completedLessons,
    progress,
    score,
    status,
    lastLesson,
  };
}

const courseNames: Record<number, { th: string; en: string }> = {
  1: { th: "พื้นฐานวิศวกรรมซอฟต์แวร์", en: "Software Engineering Fundamentals" },
  2: { th: "การสื่อสารอย่างมีประสิทธิภาพ", en: "Effective Communication" },
  3: { th: "การจัดการโครงการแบบ Agile", en: "Agile Project Management" },
};

export default function LearningHistoryPage() {
  const { text } = useLanguage();
  const t = (th: string, en: string) => text({ th, en });
  const courseTitle = (course: Course) => text(courseNames[course.id] ?? { th: course.title, en: course.title });
  const statusLabel = (status: CourseHistory["status"]) => ({
    "Completed": t("เรียนจบแล้ว", "Completed"),
    "In Progress": t("กำลังเรียน", "In Progress"),
    "Not Started": t("ยังไม่เริ่ม", "Not Started"),
  })[status];
  const categoryLabel = (category: string) => category === "Technical Skill"
    ? t("ทักษะด้านเทคนิค", "Technical Skill")
    : category === "Core Competency"
      ? t("สมรรถนะหลัก", "Core Competency")
      : category;
  const [history, setHistory] = useState<CourseHistory[]>([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<FilterType>("All");
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const courseHistory = courses.map(getCourseHistory);

    setHistory(courseHistory);
    setLoaded(true);
  }, []);

  const completedCourses = history.filter(
    (course) => course.status === "Completed",
  ).length;

  const inProgressCourses = history.filter(
    (course) => course.status === "In Progress",
  ).length;

  const notStartedCourses = history.filter(
    (course) => course.status === "Not Started",
  ).length;

  const averageProgress =
    history.length > 0
      ? Math.round(
          history.reduce((total, course) => total + course.progress, 0) /
            history.length,
        )
      : 0;

  const filteredHistory = history.filter((course) => {
    const normalizedSearch = search.toLocaleLowerCase().trim();
    const matchesSearch = [course.title, courseTitle(course), courseNames[course.id]?.th, courseNames[course.id]?.en]
      .some((title) => title?.toLocaleLowerCase().includes(normalizedSearch));

    const matchesFilter = filter === "All" || course.status === filter;

    return matchesSearch && matchesFilter;
  });

  return (
    <div className="history-page">
      {/* Breadcrumb */}
      <div className="history-breadcrumb">
        <Link href="/employee/my-learning">{t("การเรียนของฉัน", "My Learning")}</Link>
        <span>/</span>
        <span>{t("ประวัติการเรียน", "Learning History")}</span>
      </div>

      {/* Header */}
      <div className="history-header">
        <div>
          <span className="history-label">{t("การเรียนของฉัน", "MY LEARNING")}</span>
          <h1>{t("ประวัติการเรียน", "Learning History")}</h1>
          <p>
            {t("ติดตามความคืบหน้าการเรียน ผลการประเมิน และใบประกาศนียบัตรที่ได้รับ", "Track your learning progress, assessment results, and earned certificates.")}
          </p>
        </div>

        <Link href="/employee/my-learning" className="history-back-button">
          ← {t("กลับไปหน้าการเรียนของฉัน", "Back to My Learning")}
        </Link>
      </div>

      {/* Summary Cards */}
      <div className="history-summary">
        <div className="summary-card">
          <span>{t("หลักสูตรทั้งหมด", "Total Courses")}</span>
          <strong>{loaded ? history.length : "—"}</strong>
          <small>{t("หลักสูตรที่เปิดให้เรียน", "Available learning courses")}</small>
        </div>

        <div className="summary-card">
          <span>{t("เรียนจบแล้ว", "Completed")}</span>
          <strong className="success">{loaded ? completedCourses : "—"}</strong>
          <small>{t("หลักสูตรที่เรียนสำเร็จ", "Courses successfully completed")}</small>
        </div>

        <div className="summary-card">
          <span>{t("กำลังเรียน", "In Progress")}</span>
          <strong className="primary">
            {loaded ? inProgressCourses : "—"}
          </strong>
          <small>{t("หลักสูตรที่กำลังเรียน", "Courses currently being studied")}</small>
        </div>

        <div className="summary-card">
          <span>{t("ความคืบหน้าเฉลี่ย", "Average Progress")}</span>
          <strong>{loaded ? `${averageProgress}%` : "—"}</strong>
          <small>
            {loaded
              ? t(`${notStartedCourses} หลักสูตรที่ยังไม่เริ่ม`, `${notStartedCourses} course(s) not started`)
              : t("กำลังโหลด...", "Loading...")}
          </small>
        </div>
      </div>

      {/* History Table */}
      <section className="history-card">
        <div className="history-section-header">
          <div>
            <h2>{t("ประวัติหลักสูตรของฉัน", "My Course History")}</h2>
            <p>{t("ดูประวัติการเรียนและสถานะหลักสูตรของคุณ", "View your learning records and course status.")}</p>
          </div>

          <div className="history-filters">
            <input
              type="text"
              placeholder={t("ค้นหาหลักสูตร...", "Search courses...")}
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />

            <select
              value={filter}
              onChange={(event) => setFilter(event.target.value as FilterType)}
            >
              <option value="All">{t("ทุกหลักสูตร", "All Courses")}</option>
              <option value="Completed">{t("เรียนจบแล้ว", "Completed")}</option>
              <option value="In Progress">{t("กำลังเรียน", "In Progress")}</option>
              <option value="Not Started">{t("ยังไม่เริ่ม", "Not Started")}</option>
            </select>
          </div>
        </div>

        <div className="history-table-wrapper">
          <table className="history-table">
            <thead>
              <tr>
                <th>{t("หลักสูตร", "Course")}</th>
                <th>{t("บทเรียน", "Lessons")}</th>
                <th>{t("ความคืบหน้า", "Progress")}</th>
                <th>{t("แบบทดสอบหลังเรียน", "Post-test")}</th>
                <th>{t("สถานะ", "Status")}</th>
                <th>{t("การดำเนินการ", "Action")}</th>
              </tr>
            </thead>

            <tbody>
              {filteredHistory.map((course) => {
                const passed = course.status === "Completed";

                const courseDetailUrl = `/employee/my-learning/course-detail?courseId=${course.id}`;

                const lessonUrl = `/employee/my-learning/lesson-player?courseId=${course.id}&lesson=${course.lastLesson}`;

                const certificateUrl = `/employee/my-learning/certificate?courseId=${course.id}`;

                return (
                  <tr key={course.id}>
                    <td>
                      <div className="course-name">
                        <strong>{courseTitle(course)}</strong>
                        <span>{categoryLabel(course.category)}</span>
                      </div>
                    </td>

                    <td>
                      <div>
                        <span>
                          {course.completedLessons}/{course.totalLessons}
                        </span>

                        {course.status === "Completed" &&
                          course.completedLessons < course.totalLessons && (
                            <div
                              style={{
                                marginTop: "5px",
                                fontSize: "11px",
                                color: "#d97706",
                              }}
                            >
                              {t("ไม่มีประวัติบทเรียน", "No lesson record")}
                            </div>
                          )}
                      </div>
                    </td>

                    <td>
                      <div className="table-progress">
                        <strong>{course.progress}%</strong>

                        <div className="table-progress-bar">
                          <div
                            style={{
                              width: `${course.progress}%`,
                              backgroundColor: passed ? "#16a34a" : "#006bff",
                            }}
                          />
                        </div>
                      </div>
                    </td>

                    <td>
                      {course.score === null ? t("ยังไม่ได้สอบ", "Not Taken") : `${course.score}%`}
                    </td>

                    <td>
                      <span
                        className={`status-badge ${
                          passed
                            ? "completed"
                            : course.status === "In Progress"
                              ? "in-progress"
                              : "not-started"
                        }`}
                      >
                        {statusLabel(course.status)}
                      </span>
                    </td>

                    <td>
                      {passed ? (
                        <Link
                          href={certificateUrl}
                          className="history-action primary"
                        >
                          {t("ดูใบประกาศนียบัตร", "View Certificate")}
                        </Link>
                      ) : course.completedLessons === 0 ? (
                        <Link
                          href={courseDetailUrl}
                          className="history-action secondary"
                        >
                          {t("เริ่มเรียน", "Start Learning")}
                        </Link>
                      ) : course.completedLessons === course.totalLessons ? (
                        <Link
                          href={`/employee/my-learning/post-test?courseId=${course.id}`}
                          className="history-action primary"
                        >
                          {t("ทำแบบทดสอบหลังเรียน", "Take Post-test")}
                        </Link>
                      ) : (
                        <Link
                          href={lessonUrl}
                          className="history-action secondary"
                        >
                          {t("เรียนต่อ", "Continue Learning")}
                        </Link>
                      )}
                    </td>
                  </tr>
                );
              })}

              {loaded && filteredHistory.length === 0 && (
                <tr>
                  <td colSpan={6} className="empty-message">
                    {t("ไม่พบหลักสูตร", "No courses found.")}
                  </td>
                </tr>
              )}

              {!loaded && (
                <tr>
                  <td colSpan={6} className="empty-message">
                    {t("กำลังโหลดประวัติการเรียน...", "Loading learning history...")}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* Information */}
      <div className="history-info">
        <h3>{t("การคำนวณความคืบหน้าการเรียน", "How Learning Progress Works")}</h3>

        <p>
          {t(`การเรียนจบบทเรียนคิดเป็นความคืบหน้าสูงสุด 80% เมื่อสอบหลังเรียนผ่านอย่างน้อย ${PASS_SCORE}% จะถือว่าเรียนจบหลักสูตรและปลดล็อกใบประกาศนียบัตร`, `Completing lessons contributes up to 80% of your learning progress. Passing the Post-test with at least ${PASS_SCORE}% completes the course and unlocks your certificate.`)}
        </p>
      </div>

      <style jsx global>{`
        .history-page {
          padding: 16px 0 40px;
          min-width: 0;
        }

        .history-breadcrumb {
          display: flex;
          gap: 10px;
          flex-wrap: wrap;
          margin-bottom: 24px;
          font-size: 14px;
          color: #64748b;
        }

        .history-breadcrumb a {
          color: #006bff;
          text-decoration: none;
        }

        .history-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 20px;
          margin-bottom: 24px;
        }

        .history-label {
          color: #006bff;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 1px;
        }

        .history-header h1 {
          margin: 8px 0;
          font-size: 30px;
          color: #17243b;
        }

        .history-header p {
          margin: 0;
          color: #64748b;
          line-height: 1.6;
        }

        .history-back-button {
          display: inline-block;
          padding: 12px 18px;
          border: 1px solid #cbd5e1;
          border-radius: 10px;
          background: white;
          color: #334155;
          text-decoration: none;
          font-size: 14px;
          font-weight: 600;
          white-space: nowrap;
        }

        /* Summary */

        .history-summary {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 16px;
          margin-bottom: 24px;
        }

        .summary-card {
          display: flex;
          flex-direction: column;
          gap: 10px;
          padding: 22px;
          background: white;
          border: 1px solid #e2e8f0;
          border-radius: 14px;
        }

        .summary-card span {
          color: #64748b;
          font-size: 13px;
        }

        .summary-card strong {
          font-size: 32px;
          color: #17243b;
        }

        .summary-card strong.success {
          color: #16a34a;
        }

        .summary-card strong.primary {
          color: #006bff;
        }

        .summary-card small {
          color: #94a3b8;
          font-size: 12px;
        }

        /* Table */

        .history-card {
          padding: 24px;
          background: white;
          border: 1px solid #e2e8f0;
          border-radius: 16px;
        }

        .history-section-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 20px;
          margin-bottom: 24px;
        }

        .history-section-header h2 {
          margin: 0 0 8px;
          font-size: 20px;
        }

        .history-section-header p {
          margin: 0;
          color: #64748b;
          font-size: 14px;
        }

        .history-filters {
          display: flex;
          gap: 10px;
        }

        .history-filters input,
        .history-filters select {
          padding: 11px 12px;
          border: 1px solid #cbd5e1;
          border-radius: 8px;
          background: white;
          color: #334155;
          font: inherit;
          font-size: 13px;
        }

        .history-filters input {
          width: 190px;
        }

        .history-table-wrapper {
          width: 100%;
          overflow-x: auto;
        }

        .history-table {
          width: 100%;
          border-collapse: collapse;
          min-width: 850px;
        }

        .history-table th,
        .history-table td {
          padding: 18px 12px;
          border-bottom: 1px solid #e2e8f0;
          text-align: left;
          font-size: 13px;
        }

        .history-table th {
          color: #64748b;
          font-weight: 600;
          background: #f8fafc;
        }

        .course-name {
          display: flex;
          flex-direction: column;
          gap: 6px;
          min-width: 190px;
        }

        .course-name strong {
          color: #17243b;
          font-size: 13px;
        }

        .course-name span {
          color: #94a3b8;
          font-size: 12px;
        }

        .table-progress {
          min-width: 100px;
        }

        .table-progress strong {
          display: block;
          margin-bottom: 8px;
        }

        .table-progress-bar {
          height: 6px;
          border-radius: 10px;
          overflow: hidden;
          background: #e2e8f0;
        }

        .table-progress-bar div {
          height: 100%;
          border-radius: 10px;
        }

        /* Status */

        .status-badge {
          display: inline-block;
          padding: 7px 12px;
          border-radius: 20px;
          font-size: 12px;
          font-weight: 700;
          white-space: nowrap;
        }

        .status-badge.completed {
          color: #15803d;
          background: #dcfce7;
        }

        .status-badge.in-progress {
          color: #1d4ed8;
          background: #dbeafe;
        }

        .status-badge.not-started {
          color: #64748b;
          background: #f1f5f9;
        }

        /* Buttons */

        .history-action {
          display: inline-block;
          padding: 10px 14px;
          border-radius: 8px;
          font-size: 12px;
          font-weight: 600;
          text-decoration: none;
          white-space: nowrap;
        }

        .history-action.primary {
          color: white;
          background: #006bff;
        }

        .history-action.secondary {
          color: #006bff;
          background: #eff6ff;
        }

        .empty-message {
          padding: 35px !important;
          text-align: center !important;
          color: #64748b;
        }

        /* Information */

        .history-info {
          margin-top: 24px;
          padding: 24px;
          background: #eff6ff;
          border: 1px solid #bfdbfe;
          border-radius: 14px;
        }

        .history-info h3 {
          margin: 0 0 10px;
          color: #1d4ed8;
          font-size: 17px;
        }

        .history-info p {
          margin: 0;
          color: #475569;
          line-height: 1.7;
          font-size: 14px;
        }

        /* Responsive */

        @media (max-width: 1100px) {
          .history-summary {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .history-section-header {
            flex-direction: column;
            align-items: stretch;
          }
        }

        @media (max-width: 650px) {
          .history-header {
            flex-direction: column;
            align-items: flex-start;
          }

          .history-summary {
            grid-template-columns: 1fr;
          }

          .history-filters {
            flex-direction: column;
          }

          .history-filters input,
          .history-filters select {
            width: 100%;
            box-sizing: border-box;
          }

          .history-card {
            padding: 16px;
          }
        }
      `}</style>
    </div>
  );
}
