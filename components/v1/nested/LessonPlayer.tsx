"use client";

import Link from "next/link";
import { useEffect, useState, type ReactNode } from "react";
import { useLanguage } from "@/components/v1/providers";
import { markLessonDone } from "@/app/me/actions";

export type LessonPlayerProps = {
  course: { id: string; title: string };
  lessons: { id: string; title: string; done: boolean }[];
  lesson: { id: string; title: string; type: "VIDEO" | "PDF"; durationMin: number; summary: string | null; mediaSrc: string | null; kind: "youtube" | "video" | "pdf" | null };
  progress: number;
  hasQuiz: boolean;
  prevHref: string | null;
  nextHref: string;
  quizSlot?: ReactNode;
};

export default function LessonPlayer({ course, lessons, lesson, progress, hasQuiz, prevHref, nextHref, quizSlot }: LessonPlayerProps) {
  const { text } = useLanguage();
  const tr = (th: string, en: string) => text({ th, en });
  const lessonNumber = lessons.findIndex((l) => l.id === lesson.id) + 1;
  const totalLessons = lessons.length;
  const lessonTitle = lesson.title;
  const completedLessons = lessons.filter((l) => l.done);
  const currentLessonCompleted = lessons.some((l) => l.id === lesson.id && l.done);
  const notesKey = `1moby-notes-${course.id}-${lesson.id}`;
  const [notes, setNotes] = useState("");
  const [saved, setSaved] = useState(false);

  // personal notes stay in this browser only
  useEffect(() => {
    try {
      setNotes(window.localStorage.getItem(notesKey) || ""); // eslint-disable-line react-hooks/set-state-in-effect
    } catch {}
    setSaved(false);
  }, [notesKey]);

  function saveNotes() {
    try {
      window.localStorage.setItem(notesKey, notes);
      setSaved(true);
    } catch {}
  }

  return (
    <div className="lesson-page">
      {/* Breadcrumb */}
      <div className="lesson-breadcrumb">
        <Link href="/me/learning">{tr("การเรียนของฉัน", "My Learning")}</Link>
        <span> / </span>

        <Link
          href={`/me/learning/course/${course.id}`}
        >
          {tr("รายละเอียดหลักสูตร", "Course Detail")}
        </Link>

        <span> / {tr("หน้าบทเรียน", "Lesson Player")}</span>
      </div>

      {/* Header */}
      <div className="lesson-header">
        <div>
          <span className="lesson-label">{tr("หน้าบทเรียน", "LESSON PLAYER")}</span>
          <h1>{course.title}</h1>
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
          {/* Lesson media */}
          {lesson.mediaSrc ? (
            <section className="lesson-media">
              {lesson.kind === "youtube" ? (
                <iframe src={lesson.mediaSrc} allowFullScreen title={lessonTitle} />
              ) : lesson.kind === "video" ? (
                <video controls src={lesson.mediaSrc} />
              ) : (
                <iframe className="lesson-pdf" src={lesson.mediaSrc} title={lessonTitle} />
              )}
            </section>
          ) : (
            <section className="lesson-video">
              <div className="video-icon">{lesson.type === "VIDEO" ? "▶" : "📄"}</div>
              <h2>{lessonTitle}</h2>
              <p>{lesson.type === "VIDEO" ? "Video" : "PDF"} · {lesson.durationMin} {tr("นาที", "min")}</p>
            </section>
          )}

          {/* Lesson Details */}
          <section className="lesson-card">
            <h2>{tr("เกี่ยวกับบทเรียนนี้", "About This Lesson")}</h2>

            <p>
              {lesson.summary ||
                `${tr("บทเรียนนี้เป็นส่วนหนึ่งของหลักสูตร", "This lesson is part of the")} ${course.title} ${tr("ทบทวนเนื้อหาการเรียนรู้ และไปยังบทเรียนถัดไปเมื่อพร้อม", "Review the learning materials and continue to the next lesson when you are ready.")}`}
            </p>

            <div className="lesson-completion">
              <div>
                <strong>
                  {completedLessons.length} {tr("จาก", "of")} {totalLessons} {tr("บทเรียนที่เรียนจบแล้ว", "lessons completed")}
                </strong>
                <p>
                  {currentLessonCompleted
                    ? tr("✓ คุณเรียนบทเรียนนี้จบแล้ว", "✓ You have completed this lesson.")
                    : hasQuiz
                      ? tr("ทำ Quiz ท้ายบทด้านล่างเพื่อจบบทเรียนนี้และรับคะแนน", "Finish the quiz below to complete this lesson and earn points.")
                      : tr("เมื่อเรียนจบแล้ว ให้กดทำเครื่องหมายว่าเรียนจบ", "When you finish studying, mark this lesson as completed.")}
                </p>
              </div>
              {currentLessonCompleted || hasQuiz ? (
                <button type="button" disabled className="nav-button primary">
                  {currentLessonCompleted ? tr("✓ เรียนจบแล้ว", "✓ Completed") : tr("รอทำ Quiz", "Quiz pending")}
                </button>
              ) : (
                <form action={markLessonDone}>
                  <input type="hidden" name="courseId" value={course.id} />
                  <input type="hidden" name="lessonId" value={lesson.id} />
                  <button type="submit" className="nav-button primary">
                    {tr("ทำเครื่องหมายว่าเรียนจบ", "Mark as Completed")}
                  </button>
                </form>
              )}
            </div>

            <div className="lesson-navigation">
              {prevHref ? (
                <Link
                  className="nav-button secondary"
                  href={prevHref}
                >
                  ← {tr("บทเรียนก่อนหน้า", "Previous Lesson")}
                </Link>
              ) : (
                <span />
              )}

              {!currentLessonCompleted && hasQuiz ? (
                <span />
              ) : lessonNumber < totalLessons ? (
                <Link className="nav-button primary" href={nextHref}>
                  {tr("บทเรียนถัดไป", "Next Lesson")} →
                </Link>
              ) : (
                <Link className="nav-button primary" href={nextHref}>
                  {tr("ทำแบบทดสอบหลังเรียน", "Take Post-test")} →
                </Link>
              )}
            </div>
          </section>

          {quizSlot ? <section className="lesson-card lesson-quiz-card">{quizSlot}</section> : null}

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
              {lessons.map((item, index) => {
                const number = index + 1;
                const active = item.id === lesson.id;

                return (
                  <Link
                    key={item.id}
                    href={`/me/learning/course/${course.id}/lesson/${item.id}`}
                    className={`lesson-list-item ${
                      active ? "active" : ""
                    }`}
                  >
                    <span className="lesson-index">
                      {number}
                    </span>

                    <div>
                      <strong>{item.title}</strong>
                      <small>
                        {item.done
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