"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { mockCourses } from "@/data/mockCourses";
import { getDemoUserForRole } from "@/lib/teamAccess";
import { useLanguage } from "@/providers/LanguageProvider";

// ข้อมูลตัวอย่างเพิ่มเติมสำหรับหน้า My Learning
const courses = [
  {
    id: 1,
    title: "Software Engineering Fundamentals",
    category: "Technical Skill",
    progress: 60,
    duration: "2h 30m left",
    deadline: "Due in 5 days",
    color: "#006BFF",
  },
  {
    id: 2,
    title: "Effective Communication",
    category: "Core Competency",
    progress: 40,
    duration: "1h 15m left",
    deadline: "Due in 3 days",
    color: "#F59E0B",
  },
  {
    id: 3,
    title: "Agile Project Management",
    category: "Technical Skill",
    progress: 0,
    duration: "3h 00m",
    deadline: "Due in 10 days",
    color: "#10B981",
  },
];

export default function MyLearningPage() {
  const { text, language } = useLanguage();
  const isManager = usePathname().startsWith("/manager");
  const basePath = isManager ? "/manager" : "/employee";
  const currentUser = getDemoUserForRole(isManager ? "manager" : "employee");

  const courseTitles: Record<number, { th: string; en: string }> = {
    1: { th: "พื้นฐานวิศวกรรมซอฟต์แวร์", en: "Software Engineering Fundamentals" },
    2: { th: "การสื่อสารอย่างมีประสิทธิภาพ", en: "Effective Communication" },
    3: { th: "การจัดการโครงการแบบ Agile", en: "Agile Project Management" },
  };
  const localizedTitle = (course: { id: number; title: string }) =>
    text(courseTitles[course.id] ?? { th: course.title, en: course.title });
  const localizedCategory = (category: string) =>
    category === "Technical Skill" ? text({ th: "ทักษะด้านเทคนิค", en: "Technical Skill" }) :
    category === "Core Competency" ? text({ th: "สมรรถนะหลัก", en: "Core Competency" }) : category;
  const localizedDuration = (duration: string) => {
    if (language === "en") return duration;
    return duration.replace(" left", " ที่เหลือ").replace("h", " ชม.").replace("m", " นาที");
  };
  const localizedDeadline = (deadline: string) => {
    if (language === "en") return deadline;
    const match = deadline.match(/^Due in (\d+) days$/);
    return match ? `ครบกำหนดในอีก ${match[1]} วัน` : deadline;
  };
  const [search, setSearch] = useState("");
  const [postTestScores, setPostTestScores] = useState<Record<number, number>>({});
  const [lessonProgress, setLessonProgress] = useState<Record<number, number>>({});
  const [completedLessonCounts, setCompletedLessonCounts] =
  useState<Record<number, number>>({});
  const [lastLessons, setLastLessons] = useState<Record<number, number>>({});

  useEffect(() => {
    const scores: Record<number, number> = {};
    const progressByCourse: Record<number, number> = {};
    const completedCounts: Record<number, number> = {};
    const lastLessonByCourse: Record<number, number> = {};
    const lessonCounts: Record<number, number> = { 1: 5, 2: 4, 3: 5 };
    for (const course of courses) {
      const saved = localStorage.getItem(`1moby-post-test-${course.id}`);
      const completedKey = `1moby-lessons-completed-${course.id}`;
      const completedRaw = localStorage.getItem(completedKey);
      if (completedRaw !== null) {
        try {
          const parsed: unknown = JSON.parse(completedRaw);
          if (Array.isArray(parsed)) {
            const count = lessonCounts[course.id];
            const unique = new Set(parsed.filter((n): n is number =>
              typeof n === "number" && Number.isInteger(n) && n >= 1 && n <= count
            ));
            progressByCourse[course.id] = Math.round((unique.size / count) * 80);
            completedCounts[course.id] = unique.size;
          }
        } catch {
          // Keep the demo progress if saved data is invalid.
        }
      }
      const last = Number(localStorage.getItem(`1moby-last-lesson-${course.id}`));
      if (Number.isInteger(last) && last >= 1 && last <= lessonCounts[course.id]) {
        lastLessonByCourse[course.id] = last;
      }
      if (saved !== null && saved.trim() !== "") {
        const score = Number(saved);
        if (Number.isFinite(score) && score >= 0 && score <= 100) {
          scores[course.id] = score;
        }
      }
    }
    setPostTestScores(scores);
    setLessonProgress(progressByCourse);
    setCompletedLessonCounts(completedCounts);
    setLastLessons(lastLessonByCourse);
  }, []);

 const learningCourses = courses.map((course) => {
  const score = postTestScores[course.id];

  const completed = score !== undefined && score >= 70;

  const progress = completed
    ? 100
    : (lessonProgress[course.id] ?? 0);

  return {
    ...course,
    progress,
    lastLesson: lastLessons[course.id] ?? 1,
    completed,
    score,
    allLessonsCompleted:
  (completedLessonCounts[course.id] ?? 0) ===
  ({ 1: 5, 2: 4, 3: 5 } as Record<number, number>)[course.id],
  };
});

  const filteredCourses = learningCourses.filter((course) =>
    (course.title.toLowerCase().includes(search.toLowerCase()) ||
      localizedTitle(course).toLowerCase().includes(search.toLowerCase()))
  );
  const completedCount = learningCourses.filter((course) => course.completed).length;
  const totalCompletedLessons = Object.values(completedLessonCounts).reduce(
  (total, count) => total + count,
  0
);

const estimatedMinutes = totalCompletedLessons * 30;

const estimatedHours = Math.floor(estimatedMinutes / 60);
const remainingMinutes = estimatedMinutes % 60;

const estimatedLearningTime =
  `${estimatedHours}h ${String(remainingMinutes).padStart(2, "0")}m`;
  const inProgressCount = learningCourses.filter(
    (course) => !course.completed && course.progress > 0
  ).length;

  return (
    <div className="learning-page">
      {/* หัวข้อหน้า */}
      <div className="learning-header">
        <div>
          <h1>{text({ th: "การเรียนของฉัน", en: "My Learning" })}</h1>
          <p>
            {currentUser
              ? text({
                  th: `${currentUser.name} · ความคืบหน้าการเรียนส่วนตัว ${currentUser.learningProgress ?? 0}%`,
                  en: `${currentUser.name} · Personal learning progress ${currentUser.learningProgress ?? 0}%`,
                })
              : text({ th: "ค้นหาหลักสูตร เรียนต่อจากเดิม และติดตามความก้าวหน้าในการเรียน", en: "Explore courses, continue learning, and track your learning progress." })}
          </p>
        </div>

        <input
          type="text"
          placeholder={text({ th: "ค้นหาหลักสูตร...", en: "Search courses..." })}
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
      </div>

      {/* เมนูภายในหน้า */}
      <div className="learning-tabs">
        <span className="active">{text({ th: "การเรียนของฉัน", en: "My Learning" })}</span>
        <Link href={`${basePath}/my-learning/course-catalog`}>
          {text({ th: "หลักสูตรทั้งหมด", en: "All Courses" })}
        </Link>
        <span>{text({ th: "เส้นทางการเรียนรู้", en: "Learning Paths" })}</span>
        <span>{text({ th: "แนะนำสำหรับคุณ", en: "Recommended for You" })}</span>
        <span>{text({ th: "เรียนจบแล้ว", en: "Completed" })}</span>
      </div>

      <div className="learning-layout">
        <main>
          {/* คอร์สที่กำลังเรียน */}
          <section className="learning-section">
            <div className="learning-section-header">
              <h2>{text({ th: "เรียนต่อ", en: "Continue Learning" })}</h2>
              <Link href={`${basePath}/my-learning/course-catalog`}>
                {text({ th: "ดูทั้งหมด →", en: "View All →" })}
              </Link>
            </div>

            <div className="learning-course-grid">
              {filteredCourses.map((course) => (
                <div className="learning-course-card" key={course.id}>
                  <div
                    className="learning-course-cover"
                    style={{ backgroundColor: course.color }}
                  >
                    <span>{localizedCategory(course.category)}</span>
                  </div>

                  <div className="learning-course-content">
                    <h3>{localizedTitle(course)}</h3>
                    <p>{localizedCategory(course.category)}</p>

                    <div className="learning-progress-info">
                      <span>{course.completed ? text({ th: "เรียนจบแล้ว", en: "Completed" }) : localizedDuration(course.duration)}</span>
                      <strong>{course.progress}%</strong>
                    </div>

                    <div className="learning-progress-bar">
                      <div
                        style={{
                          width: `${course.progress}%`,
                          backgroundColor: course.color,
                        }}
                      />
                    </div>

                    <div className="learning-course-footer">
                      <span>{course.completed ? text({ th: "ได้รับใบประกาศนียบัตรแล้ว", en: "Certificate earned" }) : localizedDeadline(course.deadline)}</span>

                      <Link
  href={
    course.completed
      ? `${basePath}/my-learning/certificate?courseId=${course.id}`
      : course.allLessonsCompleted
      ? `${basePath}/my-learning/post-test?courseId=${course.id}`
      : course.progress > 0
      ? `${basePath}/my-learning/lesson-player?courseId=${course.id}&lesson=${course.lastLesson}`
      : `${basePath}/my-learning/course-detail?courseId=${course.id}`
  }
  className="learning-button"
>
  {course.completed
    ? text({ th: "ดูใบประกาศนียบัตร", en: "View Certificate" })
    : course.allLessonsCompleted
    ? text({ th: "ทำแบบทดสอบหลังเรียน", en: "Take Post-test" })
    : course.progress === 0
    ? text({ th: "เริ่มเรียน", en: "Start" })
    : text({ th: "เรียนต่อ", en: "Continue" })}
</Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* ตารางคอร์สของฉัน */}
          <section className="learning-section">
            <div className="learning-section-header">
              <h2>{text({ th: "หลักสูตรของฉัน", en: "My Courses" })}</h2>
              <Link href={`${basePath}/my-learning/course-catalog`}>
                {text({ th: "ดูทั้งหมด →", en: "View All →" })}
              </Link>
            </div>

            <div className="learning-table-wrapper">
              <table className="learning-table">
                <thead>
                  <tr>
                    <th>{text({ th: "หลักสูตร", en: "Course" })}</th>
                    <th>{text({ th: "ประเภท", en: "Type" })}</th>
                    <th>{text({ th: "ความก้าวหน้า", en: "Progress" })}</th>
                    <th>{text({ th: "สถานะ", en: "Status" })}</th>
                  </tr>
                </thead>

                <tbody>
                  {learningCourses.map((course) => (
                    <tr key={course.id}>
                      <td>{localizedTitle(course)}</td>
                      <td>{localizedCategory(course.category)}</td>
                      <td>{course.progress}%</td>
                      <td>{course.completed ? text({ th: "เรียนจบแล้ว", en: "Completed" }) : course.progress === 0 ? text({ th: "ยังไม่เริ่ม", en: "Not Started" }) : text({ th: "กำลังเรียน", en: "In Progress" })}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </main>

        {/* ข้อมูลด้านขวา */}
        <aside className="learning-sidebar">
          <div className="learning-info-card">
            <h3>{text({ th: "สรุปการเรียนรู้", en: "Learning Summary" })}</h3>

            <div>
              <span>{text({ th: "หลักสูตรที่กำลังเรียน", en: "Courses in Progress" })}</span>
              <strong>{inProgressCount}</strong>
            </div>

            <div>
              <span>{text({ th: "หลักสูตรที่เรียนจบ", en: "Completed Courses" })}</span>
              <strong>{completedCount}</strong>
            </div>

            <div>
              <span>{text({ th: "เวลาเรียนโดยประมาณ", en: "Estimated Learning Time" })}</span>
              <strong>{estimatedLearningTime}</strong>
            </div>

            <div>
              <span>{text({ th: "ใบประกาศนียบัตรที่ได้รับ", en: "Certificates Earned" })}</span>
              <strong>{completedCount}</strong>
            </div>
          </div>

          <div className="learning-info-card">
            <h3>{text({ th: "กำหนดส่งที่ใกล้ถึง", en: "Upcoming Deadlines" })}</h3>

            {learningCourses.filter((course) => !course.completed).map((course) => (
              <div key={course.id} className="learning-deadline">
                <strong>{localizedTitle(course)}</strong>
                <span>{localizedDeadline(course.deadline)}</span>
              </div>
            ))}
          </div>

          <div className="learning-info-card">
            <h3>{text({ th: "แนะนำสำหรับคุณ", en: "Recommended for You" })}</h3>

            {mockCourses.map((course) => (
              <div key={course.title} className="learning-deadline">
                <strong>{course.title}</strong>
                <span>{course.tag}</span>
              </div>
            ))}
          </div>
        </aside>
      </div>

      <style jsx global>{`
        .learning-page {
          padding: 8px 0 32px;
        }

        .learning-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 20px;
          margin-bottom: 24px;
        }

        .learning-header h1 {
          margin: 0 0 8px;
          font-size: 28px;
        }

        .learning-header p {
          margin: 0;
          color: var(--muted);
        }

        .learning-header input {
          padding: 12px;
          border: 1px solid var(--border);
          border-radius: 8px;
          background: var(--surface);
          color: var(--text);
        }

        .learning-tabs {
          display: flex;
          gap: 24px;
          flex-wrap: wrap;
          border-bottom: 1px solid var(--border);
          padding-bottom: 14px;
          margin-bottom: 24px;
          font-size: 14px;
        }

        .learning-tabs .active {
          color: var(--primary);
          font-weight: 700;
        }

        .learning-layout {
          display: grid;
          grid-template-columns: minmax(0, 1fr) 260px;
          gap: 24px;
        }

        .learning-section {
          margin-bottom: 28px;
        }

        .learning-section-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 16px;
        }

        .learning-section-header h2 {
          font-size: 20px;
          margin: 0;
        }

        .learning-section-header a {
          color: var(--primary);
          font-size: 14px;
        }

        .learning-course-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 16px;
        }

        .learning-course-card {
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: 12px;
          overflow: hidden;
        }

        .learning-course-cover {
          height: 110px;
          display: flex;
          align-items: end;
          padding: 12px;
          color: white;
          font-weight: 700;
        }

        .learning-course-content {
          padding: 14px;
        }

        .learning-course-content h3 {
          font-size: 15px;
          margin: 0 0 8px;
        }

        .learning-course-content p {
          font-size: 12px;
          color: var(--muted);
        }

        .learning-progress-info,
        .learning-course-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 8px;
          margin-top: 12px;
          font-size: 12px;
        }

        .learning-progress-bar {
          height: 6px;
          background: var(--border);
          border-radius: 10px;
          margin-top: 8px;
          overflow: hidden;
        }

        .learning-progress-bar div {
          height: 100%;
          border-radius: 10px;
        }

        .learning-button {
          background: var(--primary);
          color: white;
          padding: 8px 12px;
          border-radius: 6px;
        }

        .learning-table-wrapper {
          overflow-x: auto;
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: 12px;
        }

        .learning-table {
          width: 100%;
          border-collapse: collapse;
        }

        .learning-table th,
        .learning-table td {
          padding: 16px;
          text-align: left;
          border-bottom: 1px solid var(--border);
          font-size: 14px;
        }

        .learning-table th {
          color: var(--muted);
        }

        .learning-sidebar {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .learning-info-card {
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: 12px;
          padding: 18px;
        }

        .learning-info-card h3 {
          margin: 0 0 16px;
          font-size: 16px;
        }

        .learning-info-card > div:not(.learning-deadline) {
          display: flex;
          justify-content: space-between;
          margin-bottom: 14px;
          font-size: 13px;
        }

        .learning-deadline {
          display: flex;
          flex-direction: column;
          gap: 5px;
          padding: 12px 0;
          border-bottom: 1px solid var(--border);
          font-size: 12px;
        }

        .learning-deadline span {
          color: var(--muted);
        }

        @media (max-width: 1100px) {
          .learning-layout {
            grid-template-columns: 1fr;
          }

          .learning-course-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (max-width: 650px) {
          .learning-header {
            flex-direction: column;
            align-items: stretch;
          }

          .learning-course-grid {
            grid-template-columns: 1fr;
          }
        }

        /* Responsive layout: keep all My Learning content within mobile viewport */
        .learning-page,
        .learning-page * {
          box-sizing: border-box;
        }

        .learning-page {
          width: 100%;
          max-width: 100%;
          min-width: 0;
          overflow-x: clip;
        }

        .learning-page .learning-layout,
        .learning-page .learning-layout > main,
        .learning-page .learning-sidebar,
        .learning-page .learning-section,
        .learning-page .learning-course-grid,
        .learning-page .learning-course-card,
        .learning-page .learning-course-content {
          min-width: 0;
          max-width: 100%;
        }

        .learning-page .learning-course-content h3,
        .learning-page .learning-course-content p,
        .learning-page .learning-deadline strong {
          overflow-wrap: anywhere;
        }

        .learning-page .learning-button {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          text-align: center;
          text-decoration: none;
          font-weight: 600;
          white-space: normal;
          flex-shrink: 0;
        }

        .learning-page .learning-progress-info > span,
        .learning-page .learning-course-footer > span {
          min-width: 0;
          overflow-wrap: anywhere;
        }

        .learning-page .learning-table-wrapper {
          max-width: 100%;
          -webkit-overflow-scrolling: touch;
        }

        .learning-page .learning-table {
          min-width: 540px;
        }

        @media (max-width: 768px) {
          .learning-page {
            padding: 12px 12px 32px;
          }

          .learning-page .learning-header {
            flex-direction: column;
            align-items: stretch;
            gap: 14px;
          }

          .learning-page .learning-header h1 {
            font-size: 25px;
          }

          .learning-page .learning-header input {
            width: 100%;
            min-width: 0;
            font-size: 16px;
          }

          .learning-page .learning-tabs {
            gap: 12px 18px;
            line-height: 1.5;
          }

          .learning-page .learning-layout {
            display: grid;
            grid-template-columns: minmax(0, 1fr);
            gap: 18px;
          }

          .learning-page .learning-course-grid {
            grid-template-columns: minmax(0, 1fr);
          }

          .learning-page .learning-course-card {
            width: 100%;
          }

          .learning-page .learning-course-cover {
            height: 100px;
          }

          .learning-page .learning-course-content {
            padding: 16px;
          }

          .learning-page .learning-course-content h3 {
            font-size: 16px;
            line-height: 1.4;
          }

          .learning-page .learning-progress-info,
          .learning-page .learning-course-footer {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 12px;
            flex-wrap: wrap;
          }

          .learning-page .learning-course-footer .learning-button {
            min-height: 38px;
          }

          .learning-page .learning-section-header {
            gap: 12px;
          }

          .learning-page .learning-section-header h2 {
            font-size: 18px;
          }

          .learning-page .learning-sidebar {
            width: 100%;
          }

          .learning-page .learning-info-card {
            padding: 16px;
          }
        }

        @media (max-width: 360px) {
          .learning-page {
            padding-left: 8px;
            padding-right: 8px;
          }

          .learning-page .learning-course-footer {
            align-items: stretch;
            flex-direction: column;
          }

          .learning-page .learning-course-footer .learning-button {
            width: 100%;
          }
        }
      `}</style>
    </div>
  );
}