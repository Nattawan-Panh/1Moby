"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { useLanguage } from "@/providers/LanguageProvider";

const courses = [
  {
    id: 1,
    title: "Software Engineering Fundamentals",
    lessons: [
      "Introduction to Software Engineering",
      "Software Development Life Cycle",
      "Requirements Analysis",
      "Software Design Principles",
      "Testing and Quality Assurance",
    ],
  },
  {
    id: 2,
    title: "Effective Communication",
    lessons: [
      "Introduction to Communication",
      "Active Listening",
      "Communication in Teams",
      "Handling Workplace Conflicts",
    ],
  },
  {
    id: 3,
    title: "Agile Project Management",
    lessons: [
      "Introduction to Agile",
      "Agile Principles",
      "Scrum Framework",
      "Sprint Planning",
      "Agile Team Collaboration",
    ],
  },
];

const thaiCourses: Record<number, { title: string; lessons: string[] }> = {
  1: { title: "พื้นฐานวิศวกรรมซอฟต์แวร์", lessons: ["บทนำสู่วิศวกรรมซอฟต์แวร์", "วงจรชีวิตการพัฒนาซอฟต์แวร์", "การวิเคราะห์ความต้องการ", "หลักการออกแบบซอฟต์แวร์", "การทดสอบและการประกันคุณภาพ"] },
  2: { title: "การสื่อสารอย่างมีประสิทธิภาพ", lessons: ["บทนำสู่การสื่อสาร", "การฟังอย่างตั้งใจ", "การสื่อสารภายในทีม", "การจัดการความขัดแย้งในที่ทำงาน"] },
  3: { title: "การจัดการโครงการแบบ Agile", lessons: ["บทนำสู่ Agile", "หลักการ Agile", "กรอบการทำงาน Scrum", "การวางแผน Sprint", "การทำงานร่วมกันของทีม Agile"] },
};

export default function LessonPlayerPage() {
  const searchParams = useSearchParams();
  const { language, text } = useLanguage();
  const tr = (th: string, en: string) => text({ th, en });
  const courseTitle = (id: number, en: string) => language === "th" ? (thaiCourses[id]?.title ?? en) : en;
  const lessonName = (id: number, index: number, en: string) => language === "th" ? (thaiCourses[id]?.lessons[index] ?? en) : en;

  const courseId = Number(searchParams.get("courseId"));
  const lessonNumber = Number(searchParams.get("lesson") || 1);

  const course = courses.find((item) => item.id === courseId);

  const [notes, setNotes] = useState("");
  const [saved, setSaved] = useState(false);
  const [completedLessons, setCompletedLessons] = useState<number[]>([]);
  const [postTestPassed, setPostTestPassed] = useState(false);

  const validLesson =
    course &&
    Number.isInteger(lessonNumber) &&
    lessonNumber >= 1 &&
    lessonNumber <= course.lessons.length;

  const lessonTitle = validLesson
    ? lessonName(course.id, lessonNumber - 1, course.lessons[lessonNumber - 1])
    : "";

  // โหลด Notes ที่เคยบันทึกไว้
  useEffect(() => {
    if (!validLesson) return;

    const key = `1moby-notes-${courseId}-${lessonNumber}`;
    const savedNotes = localStorage.getItem(key);

    setNotes(savedNotes || "");
    setSaved(false);
  }, [courseId, lessonNumber, validLesson]);

  // โหลดบทเรียนที่ทำเสร็จแล้ว และบันทึกบทล่าสุดที่เปิด
  useEffect(() => {
    if (!validLesson || !course) return;

    const key = `1moby-lessons-completed-${courseId}`;
    try {
      const stored = JSON.parse(localStorage.getItem(key) || "[]");
      setCompletedLessons(
        Array.isArray(stored)
          ? stored.filter(
              (n): n is number =>
                Number.isInteger(n) && n >= 1 && n <= course.lessons.length
            )
          : []
      );
    } catch {
      setCompletedLessons([]);
    }

    localStorage.setItem(`1moby-last-lesson-${courseId}`, String(lessonNumber));
    const result = Number(localStorage.getItem(`1moby-post-test-${courseId}`));
    setPostTestPassed(
      localStorage.getItem(`1moby-post-test-${courseId}`) !== null &&
        Number.isFinite(result) && result >= 70
    );
  }, [courseId, lessonNumber, validLesson, course]);

  function markCompleted() {
    if (!validLesson || !course) return;
    const updated = Array.from(new Set([...completedLessons, lessonNumber])).sort(
      (a, b) => a - b
    );
    setCompletedLessons(updated);
    localStorage.setItem(`1moby-lessons-completed-${courseId}`, JSON.stringify(updated));
    localStorage.setItem(`1moby-last-lesson-${courseId}`, String(lessonNumber));
    // บันทึกความคืบหน้าของเนื้อหาไว้ไม่เกิน 80%; 100% ต้องสอบ Post-test ผ่าน
    localStorage.setItem(
      `1moby-lesson-progress-${courseId}`,
      String(Math.round((updated.length / course.lessons.length) * 80))
    );
  }

  function saveNotes() {
    const key = `1moby-notes-${courseId}-${lessonNumber}`;

    localStorage.setItem(key, notes);
    setSaved(true);
  }

  if (!course || !validLesson) {
    return (
      <div className="card">
        <h1>{tr("ไม่พบบทเรียน", "Lesson Not Found")}</h1>
        <p>{tr("ไม่พบคอร์สหรือบทเรียนที่เลือก", "The selected course or lesson was not found.")}</p>

        <Link href="/employee/my-learning">
          ← {tr("กลับไปหน้าการเรียนของฉัน", "Back to My Learning")}
        </Link>
      </div>
    );
  }

  const totalLessons = course.lessons.length;
  const progress = postTestPassed
    ? 100
    : Math.round((completedLessons.length / totalLessons) * 80);
  const currentLessonCompleted = completedLessons.includes(lessonNumber);

  const lessonUrl = (number: number) =>
    `/employee/my-learning/lesson-player?courseId=${course.id}&lesson=${number}`;

  return (
    <div className="lesson-page">
      {/* Breadcrumb */}
      <div className="lesson-breadcrumb">
        <Link href="/employee/my-learning">{tr("การเรียนของฉัน", "My Learning")}</Link>
        <span> / </span>

        <Link
          href={`/employee/my-learning/course-detail?courseId=${course.id}`}
        >
          {tr("รายละเอียดหลักสูตร", "Course Detail")}
        </Link>

        <span> / {tr("หน้าบทเรียน", "Lesson Player")}</span>
      </div>

      {/* Header */}
      <div className="lesson-header">
        <div>
          <span className="lesson-label">{tr("หน้าบทเรียน", "LESSON PLAYER")}</span>
          <h1>{courseTitle(course.id, course.title)}</h1>
          <p>
            {tr("บทเรียนที่", "Lesson")} {lessonNumber} {tr("จาก", "of")} {totalLessons}: {lessonTitle}
          </p>
        </div>

        <div className="lesson-progress">
          <strong>{progress}%</strong>
          <span>{tr("ความคืบหน้าการเรียน", "Learning progress")}</span>

          <div className="lesson-progress-bar">
            <div style={{ width: `${progress}%` }} />
          </div>
        </div>
      </div>

      <div className="lesson-layout">
        {/* Main Content */}
        <main className="lesson-main">
          {/* Video Placeholder */}
          <section className="lesson-video">
            <div className="video-icon">▶</div>
            <h2>{lessonTitle}</h2>
            <p>{tr("วิดีโอบทเรียนจะแสดงที่นี่", "Video content will be available here.")}</p>
            <span>{tr("ตัวอย่างเครื่องเล่นวิดีโอ", "Video Player Demo")}</span>
          </section>

          {/* Lesson Details */}
          <section className="lesson-card">
            <h2>{tr("เกี่ยวกับบทเรียนนี้", "About This Lesson")}</h2>

            <p>
              {tr("บทเรียนนี้เป็นส่วนหนึ่งของหลักสูตร", "This lesson is part of the")} {courseTitle(course.id, course.title)}{language === "en" ? " course." : ""} {tr("ทบทวนเนื้อหาการเรียนรู้ และไปยังบทเรียนถัดไปเมื่อพร้อม", "Review the learning materials and continue to the next lesson when you are ready.")}
            </p>

            <div className="lesson-completion">
              <div>
                <strong>
                  {completedLessons.length} {tr("จาก", "of")} {totalLessons} {tr("บทเรียนที่เรียนจบแล้ว", "lessons completed")}
                </strong>
                <p>
                  {currentLessonCompleted
                    ? tr("✓ คุณเรียนบทเรียนนี้จบแล้ว", "✓ You have completed this lesson.")
                    : tr("เมื่อเรียนจบแล้ว ให้กดทำเครื่องหมายว่าเรียนจบ", "When you finish studying, mark this lesson as completed.")}
                </p>
              </div>
              <button
                type="button"
                onClick={markCompleted}
                disabled={currentLessonCompleted}
                className="nav-button primary"
              >
                {currentLessonCompleted ? tr("✓ เรียนจบแล้ว", "✓ Completed") : tr("ทำเครื่องหมายว่าเรียนจบ", "Mark as Completed")}
              </button>
            </div>

            <div className="lesson-navigation">
              {lessonNumber > 1 ? (
                <Link
                  className="nav-button secondary"
                  href={lessonUrl(lessonNumber - 1)}
                >
                  ← {tr("บทเรียนก่อนหน้า", "Previous Lesson")}
                </Link>
              ) : (
                <span />
              )}

              {lessonNumber < totalLessons ? (
                <Link
                  className="nav-button primary"
                  href={lessonUrl(lessonNumber + 1)}
                >
                  {tr("บทเรียนถัดไป", "Next Lesson")} →
                </Link>
              ) : (
                <Link
                  className="nav-button primary"
                  href={`/employee/my-learning/quiz?courseId=${course.id}`}
                 >
                  {tr("ทำแบบทดสอบ", "Take Quiz")} →
                </Link>
              )}
            </div>
          </section>

          {/* Notes */}
          <section className="lesson-card">
            <h2>{tr("บันทึกของฉัน", "My Notes")}</h2>

            <p>
              {tr("จดประเด็นสำคัญจากบทเรียนนี้", "Write down important points from this lesson.")}
            </p>

            <textarea
              value={notes}
              onChange={(event) => {
                setNotes(event.target.value);
                setSaved(false);
              }}
              placeholder={tr("เขียนบันทึกของคุณที่นี่...", "Write your notes here...")}
              rows={6}
            />

            <div className="notes-actions">
              <button onClick={saveNotes} type="button">
                {tr("บันทึกโน้ต", "Save Notes")}
              </button>

              {saved && (
                <span className="saved-message">
                  ✓ {tr("บันทึกโน้ตสำเร็จ", "Notes saved successfully")}
                </span>
              )}
            </div>
          </section>
        </main>

        {/* Lesson Sidebar */}
        <aside className="lesson-sidebar">
          <div className="lesson-card">
            <h2>{tr("เนื้อหาหลักสูตร", "Course Content")}</h2>

            <p>
              {totalLessons} {tr("บทเรียน", "Lessons")}
            </p>

            <div className="lesson-list">
              {course.lessons.map((lesson, index) => {
                const number = index + 1;
                const active = number === lessonNumber;

                return (
                  <Link
                    key={number}
                    href={lessonUrl(number)}
                    className={`lesson-list-item ${
                      active ? "active" : ""
                    }`}
                  >
                    <span className="lesson-index">
                      {number}
                    </span>

                    <div>
                      <strong>{lessonName(course.id, index, lesson)}</strong>
                      <small>
                        {completedLessons.includes(number)
                          ? tr("✓ เรียนจบแล้ว", "✓ Completed")
                          : active
                            ? tr("กำลังดูอยู่", "Currently Viewing")
                            : tr("ดูบทเรียน", "View Lesson")}
                      </small>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>

          <div className="lesson-card">
            <h2>{tr("เคล็ดลับการเรียน", "Learning Tips")}</h2>

            <p>
              {tr("จดบันทึกระหว่างเรียนและทบทวนแต่ละบทเรียนก่อนเรียนบทถัดไป", "Take notes while studying and review each lesson before moving forward.")}
            </p>
          </div>
        </aside>
      </div>

      <style jsx global>{`
        .lesson-page {
          padding: 16px 0 40px;
        }

        .lesson-breadcrumb {
          display: flex;
          gap: 10px;
          flex-wrap: wrap;
          margin-bottom: 24px;
          font-size: 14px;
          color: #64748b;
        }

        .lesson-breadcrumb a {
          color: #006bff;
          text-decoration: none;
        }

        .lesson-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 24px;
          background: white;
          border: 1px solid #e2e8f0;
          border-radius: 16px;
          padding: 28px;
          margin-bottom: 24px;
        }

        .lesson-label {
          font-size: 12px;
          font-weight: 700;
          color: #006bff;
        }

        .lesson-header h1 {
          margin: 10px 0;
          font-size: 26px;
        }

        .lesson-header p {
          margin: 0;
          color: #64748b;
        }

        .lesson-progress {
          width: 180px;
          flex-shrink: 0;
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .lesson-progress strong {
          font-size: 26px;
        }

        .lesson-progress span {
          color: #64748b;
          font-size: 12px;
        }

        .lesson-progress-bar {
          height: 8px;
          background: #e2e8f0;
          border-radius: 10px;
          overflow: hidden;
        }

        .lesson-progress-bar div {
          height: 100%;
          background: #006bff;
        }

        .lesson-layout {
          display: grid;
          grid-template-columns: minmax(0, 1fr) 320px;
          gap: 24px;
        }

        .lesson-main {
          min-width: 0;
        }

        .lesson-video {
          min-height: 350px;
          background: #17243b;
          color: white;
          border-radius: 16px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          padding: 30px;
          margin-bottom: 20px;
        }

        .video-icon {
          width: 76px;
          height: 76px;
          border-radius: 50%;
          background: #006bff;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 30px;
          margin-bottom: 20px;
        }

        .lesson-video h2 {
          color: white;
          margin: 0 0 12px;
        }

        .lesson-video p {
          color: #cbd5e1;
        }

        .lesson-video > span {
          margin-top: 12px;
          font-size: 12px;
          color: #94a3b8;
        }

        .lesson-card {
          background: white;
          border: 1px solid #e2e8f0;
          border-radius: 16px;
          padding: 24px;
          margin-bottom: 20px;
        }

        .lesson-card h2 {
          margin: 0 0 16px;
          font-size: 20px;
        }

        .lesson-card p {
          color: #64748b;
          line-height: 1.7;
        }

        .lesson-completion {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 16px;
          padding: 16px;
          background: #eff6ff;
          border-radius: 10px;
          margin-top: 20px;
        }

        .lesson-completion p {
          margin: 6px 0 0;
          font-size: 13px;
        }

        .lesson-completion button {
          border: none;
          cursor: pointer;
          white-space: nowrap;
        }

        .lesson-completion button:disabled {
          background: #16a34a;
          cursor: default;
        }

        .lesson-navigation {
          display: flex;
          justify-content: space-between;
          gap: 12px;
          margin-top: 24px;
        }

        .nav-button {
          display: inline-block;
          padding: 12px 18px;
          border-radius: 8px;
          text-decoration: none;
          font-size: 14px;
          font-weight: 600;
        }

        .nav-button.primary {
          background: #006bff;
          color: white;
        }

        .nav-button.secondary {
          background: #eff6ff;
          color: #006bff;
        }

        .lesson-card textarea {
          width: 100%;
          box-sizing: border-box;
          padding: 14px;
          border: 1px solid #cbd5e1;
          border-radius: 8px;
          resize: vertical;
          font: inherit;
          color: #17243b;
          background: white;
        }

        .notes-actions {
          display: flex;
          align-items: center;
          gap: 16px;
          margin-top: 14px;
        }

        .notes-actions button {
          border: none;
          border-radius: 8px;
          background: #006bff;
          color: white;
          padding: 12px 20px;
          cursor: pointer;
        }

        .saved-message {
          color: #16a34a;
          font-size: 13px;
        }

        .lesson-list {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .lesson-list-item {
          display: flex;
          align-items: flex-start;
          gap: 12px;
          padding: 14px;
          border-radius: 10px;
          text-decoration: none;
          color: #17243b;
          border: 1px solid #e2e8f0;
        }

        .lesson-list-item.active {
          background: #eff6ff;
          border-color: #006bff;
        }

        .lesson-index {
          width: 28px;
          height: 28px;
          flex-shrink: 0;
          border-radius: 50%;
          background: #e2e8f0;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 12px;
        }

        .lesson-list-item.active .lesson-index {
          background: #006bff;
          color: white;
        }

        .lesson-list-item strong {
          display: block;
          font-size: 13px;
          line-height: 1.5;
        }

        .lesson-list-item small {
          display: block;
          color: #64748b;
          margin-top: 4px;
        }

        @media (max-width: 1000px) {
          .lesson-layout {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 650px) {
          .lesson-header {
            flex-direction: column;
            align-items: stretch;
          }

          .lesson-progress {
            width: 100%;
          }

          .lesson-navigation,
          .lesson-completion {
            flex-wrap: wrap;
          }
        }
      `}</style>
    </div>
  );
}