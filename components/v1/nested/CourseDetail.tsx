"use client";

import Link from "next/link";
import { useLanguage } from "@/components/v1/providers";
import { enrollCourse } from "@/app/me/actions";
import { GAMIFICATION } from "@/lib/constants";

export type CourseDetailData = {
  id: string;
  title: string;
  titleTh?: string | null;
  category: string;
  instructor: string;
  duration: string;
  description: string;
  passingScore: number;
  lessons: { id: string; title: string; meta: string }[];
  competencies: { id: string; name: string }[];
};

export type CourseLearningState = {
  enrolled: boolean;
  completedLessonIds: string[];
  needPre: boolean;
  pretestEnabled: boolean;
  pretestScore: number | null;
  postBest: number | null;
  passed: boolean;
  locked: boolean;
  attemptsLeft: number;
  progress: number;
  enrolledCount: number;
};

export default function CourseDetail({ course, state }: { course: CourseDetailData; state: CourseLearningState }) {
  const { language, text } = useLanguage();
  const t = (th: string, en: string) => text({ th, en });
  const loaded = true;
  const courseTitle = language === "th" ? course.titleTh || course.title : course.title;
  const courseDescription = course.description;
  const courseCategory = course.category;
  const totalLessons = course.lessons.length;
  const completed = new Set(state.completedLessonIds);
  const completedCount = course.lessons.filter((l) => completed.has(l.id)).length;
  const passed = state.passed;
  const progress = state.progress;
  const allLessonsCompleted = totalLessons > 0 && completedCount === totalLessons;
  const learningState = { score: state.postBest };
  const courseStatus = passed ? "Completed" : allLessonsCompleted ? "Ready for Post-test" : completedCount > 0 ? "In Progress" : "Not Started";
  const nextLesson = course.lessons.find((l) => !completed.has(l.id)) ?? course.lessons[0];
  const lessonUrl = (lessonId: string) => `/me/learning/course/${course.id}/lesson/${lessonId}`;
  const preTestUrl = `/me/learning/course/${course.id}/test?type=PRE`;
  const postTestUrl = `/me/learning/course/${course.id}/test?type=POST`;
  const certificateUrl = `/me/learning/certificate/${course.id}`;
  const lessonsLocked = !state.enrolled || state.needPre;

  const primaryButtonUrl = passed ? certificateUrl : state.needPre ? preTestUrl : allLessonsCompleted ? postTestUrl : nextLesson ? lessonUrl(nextLesson.id) : postTestUrl;
  const primaryButtonText = passed
    ? t("ดูใบประกาศนียบัตร", "View Certificate")
    : state.needPre
    ? t("เริ่ม Pre-test", "Start Pre-test")
    : allLessonsCompleted
    ? t("ทำแบบทดสอบหลังเรียน", "Take Post-test")
    : completedCount === 0
    ? t("เริ่มเรียน", "Start Learning")
    : t("เรียนต่อ", "Continue Learning");

  return (
    <div className="course-detail-page">
      {/* Breadcrumb */}
      <div className="course-breadcrumb">
        <Link href="/me/learning">
          {t("การเรียนของฉัน", "My Learning")}
        </Link>

        <span> / </span>

        <span>{t("รายละเอียดหลักสูตร", "Course Detail")}</span>
      </div>

      {/* Course Header */}
      <div className="course-header">
        <div>
          <span className="course-category">
            {courseCategory}
          </span>

          <h1>{courseTitle}</h1>

          <p>{courseDescription}</p>

          <div className="course-meta">
            <span>👤 {course.instructor}</span>
            <span>⏱ {course.duration}</span>
            <span>📚 {totalLessons} {t("บทเรียน", "Lessons")}</span>
            <span>👥 {state.enrolledCount} {t("ผู้เรียน", "learners")}</span>
          </div>
        </div>
      </div>

      <div className="course-layout">
        <main>
          {/* About This Course */}
          <section className="course-card">
            <h2>{t("เกี่ยวกับหลักสูตรนี้", "About This Course")}</h2>

            <p>{courseDescription}</p>
          </section>

          {/* Course Curriculum */}
          <section className="course-card">
            <div className="curriculum-header">
              <h2>{t("เนื้อหาหลักสูตร", "Course Curriculum")}</h2>

              {loaded && (
                <span className="completed-count">
                  {completedCount} / {totalLessons} {t("เรียนจบแล้ว", "Completed")}
                </span>
              )}
            </div>

            {state.pretestEnabled && (
              <div className="lesson-item">
                <div className="lesson-info">
                  <span className={`lesson-number ${state.pretestScore !== null ? "completed" : ""}`}>{state.pretestScore !== null ? "✓" : "P"}</span>
                  <div className="lesson-text">
                    <span>Pre-test</span>
                    <small className={state.pretestScore !== null ? "lesson-completed" : undefined}>
                      {state.pretestScore !== null
                        ? `✓ ${t("คะแนน", "Score")} ${state.pretestScore}%`
                        : t("วัดความรู้ก่อนเรียน (ไม่มีผลต่อการผ่าน)", "Baseline check (does not affect passing)")}
                    </small>
                  </div>
                </div>
                {state.enrolled && state.pretestScore === null ? (
                  <Link href={preTestUrl} className="lesson-link">{t("เริ่ม Pre-test →", "Start Pre-test →")}</Link>
                ) : null}
              </div>
            )}

            {course.lessons.map((lesson, index) => {
              const lessonNumber = index + 1;

              const isCompleted = completed.has(lesson.id);

              return (
                <div
                  className="lesson-item"
                  key={lesson.id}
                >
                  <div className="lesson-info">
                    <span
                      className={`lesson-number ${
                        isCompleted ? "completed" : ""
                      }`}
                    >
                      {isCompleted ? "✓" : lessonNumber}
                    </span>

                    <div className="lesson-text">
                      <span>{lesson.title}</span>
                      <small>{lesson.meta}</small>

                      {loaded && isCompleted && (
                        <small className="lesson-completed">
                          ✓ {t("เรียนจบแล้ว", "Completed")}
                        </small>
                      )}
                    </div>
                  </div>

                  {lessonsLocked ? (
                    <span className="lesson-link" style={{ opacity: 0.5 }}>🔒 {t("ล็อก", "Locked")}</span>
                  ) : (
                    <Link href={lessonUrl(lesson.id)} className="lesson-link">
                      {isCompleted
                        ? t("ทบทวนบทเรียน →", "Review Lesson →")
                        : t("ดูบทเรียน →", "View Lesson →")}
                    </Link>
                  )}
                </div>
              );
            })}
          </section>

          {/* Post-test Section */}
          {loaded && allLessonsCompleted && !passed && !state.locked && (
            <section className="course-card post-test-card">
              <h2>{t("พร้อมทำแบบทดสอบหลังเรียน", "Ready for Post-test")}</h2>

              <p>
                {t("คุณเรียนครบทุกบทแล้ว ทำแบบทดสอบสุดท้ายเพื่อรับใบประกาศนียบัตร", "You have completed all lessons. Take the final assessment to earn your certificate.")}
              </p>

              {learningState.score !== null && (
                <p>
                  {t("คะแนนแบบทดสอบล่าสุด:", "Latest Post-test Score:")}{" "}
                  <strong>{learningState.score}%</strong>
                </p>
              )}

              <p>
                {t(`เกณฑ์ผ่าน ${course.passingScore}% · เหลือ ${state.attemptsLeft} ครั้ง`, `Pass mark ${course.passingScore}% · ${state.attemptsLeft} attempt(s) left`)}
              </p>

              <Link
                href={postTestUrl}
                className="course-primary-button"
              >
                {t("ทำแบบทดสอบหลังเรียน →", "Take Post-test →")}
              </Link>
            </section>
          )}

          {state.locked && (
            <section className="course-card post-test-card">
              <h2>🔒 {t("คอร์สถูกล็อก", "Course Locked")}</h2>
              <p>
                {t("Post-test ไม่ผ่านครบ 3 ครั้ง — ระบบแจ้งหัวหน้าแล้ว กรุณาติดต่อหัวหน้าเพื่อปลดล็อก", "Post-test failed 3 times — your manager was notified. Ask your manager to unlock the course.")}
              </p>
            </section>
          )}

          {/* Certificate Section */}
          {loaded && passed && (
            <section className="course-card certificate-card">
              <h2>🎓 {t("เรียนจบหลักสูตรแล้ว!", "Course Completed!")}</h2>

              <p>
                {t("ยินดีด้วย! คุณผ่านแบบทดสอบสุดท้ายเรียบร้อยแล้ว", "Congratulations! You have successfully passed the final assessment.")}
              </p>

              <p>
                {t("คะแนนการประเมินสุดท้าย:", "Final Assessment Score:")}{" "}
                <strong>{learningState.score}%</strong>
              </p>

              <Link
                href={certificateUrl}
                className="course-primary-button"
              >
                {t("ดูใบประกาศนียบัตร →", "View Certificate →")}
              </Link>
            </section>
          )}
        </main>

        {/* Progress Sidebar */}
        <aside>
          <div className="course-card">
            <h2>{t("ความคืบหน้าของคุณ", "Your Progress")}</h2>

            <div className="progress-value">
              {loaded ? progress : 0}%
            </div>

            <div className="progress-bar">
              <div
                style={{
                  width: `${loaded ? progress : 0}%`,
                }}
              />
            </div>

            <p>
              {loaded
                ? ({ "Completed": t("เรียนจบแล้ว", "Completed"), "Ready for Post-test": t("พร้อมทำแบบทดสอบหลังเรียน", "Ready for Post-test"), "In Progress": t("กำลังเรียน", "In Progress"), "Not Started": t("ยังไม่เริ่มเรียน", "Not Started") }[courseStatus])
                : t("กำลังโหลดความคืบหน้า...", "Loading progress...")}
            </p>

            {loaded && (
              <div className="progress-details">
                <div>
                  <span>{t("บทเรียนที่เรียนจบ", "Lessons Completed")}</span>

                  <strong>
                    {completedCount}/{totalLessons}
                  </strong>
                </div>

                <div>
                  <span>{t("แบบทดสอบหลังเรียน", "Post-test")}</span>

                  <strong>
                    {passed
                      ? t("ผ่าน", "Passed")
                      : learningState.score !== null
                      ? `${learningState.score}%`
                      : t("ยังไม่ได้ทำ", "Not Taken")}
                  </strong>
                </div>
              </div>
            )}

            {!state.enrolled ? (
              <form action={enrollCourse}>
                <input type="hidden" name="courseId" value={course.id} />
                <button type="submit" className="course-primary-button" style={{ width: "100%", border: 0, cursor: "pointer" }}>
                  {t("ลงทะเบียนเรียน", "Enroll Now")}
                </button>
              </form>
            ) : !state.locked ? (
              <Link href={primaryButtonUrl} className="course-primary-button">
                {primaryButtonText}
              </Link>
            ) : null}
          </div>

          {course.competencies.length > 0 && (
            <div className="course-card">
              <h2>{t("คอร์สนี้ช่วยพัฒนา", "This Course Will Help You Improve")}</h2>
              <div className="course-competency-list">
                {course.competencies.map((c) => (
                  <Link key={c.id} href={`/me/profile/${c.id}`} className="course-competency-chip">{c.name}</Link>
                ))}
              </div>
            </div>
          )}

          <div className="course-card">
            <h2>{t("แต้มที่จะได้รับ", "Points you can earn")}</h2>
            <div className="progress-details">
              <div><span>Quiz ({t("ต่อบท", "per lesson")})</span><strong>≤ {GAMIFICATION.quizLessonCap} pts</strong></div>
              <div><span>Post-test ({t("ครั้งที่", "attempt")} 1/2/3)</span><strong>{GAMIFICATION.postTestPoints.join(" / ")}</strong></div>
              <div><span>{t("เรียนจบคอร์ส", "Course completion")}</span><strong>{GAMIFICATION.courseCompletePoints} pts</strong></div>
            </div>
          </div>
        </aside>
      </div>

      <style jsx global>{`
        .course-detail-page {
          padding: 16px 0 40px;
        }

        .course-detail-page .course-breadcrumb {
          display: flex;
          gap: 10px;
          margin-bottom: 24px;
          font-size: 14px;
          color: #64748b;
        }

        .course-detail-page .course-breadcrumb a {
          color: #006bff;
          text-decoration: none;
        }

        .course-detail-page .course-header {
          background: white;
          padding: 30px;
          border-radius: 16px;
          margin-bottom: 24px;
          border: 1px solid #e2e8f0;
        }

        .course-detail-page .course-category {
          color: #006bff;
          font-weight: 600;
          font-size: 14px;
        }

        .course-detail-page .course-header h1 {
          font-size: 30px;
          margin: 12px 0;
        }

        .course-detail-page .course-header p {
          color: #64748b;
          line-height: 1.7;
        }

        .course-detail-page .course-meta {
          display: flex;
          flex-wrap: wrap;
          gap: 24px;
          margin-top: 24px;
          font-size: 14px;
        }

        .course-detail-page .course-layout {
          display: grid;
          grid-template-columns: minmax(0, 1fr) 320px;
          gap: 24px;
        }

        .course-detail-page .course-layout main {
          min-width: 0;
        }

        .course-detail-page .course-card {
          background: white;
          padding: 24px;
          border-radius: 16px;
          border: 1px solid #e2e8f0;
          margin-bottom: 20px;
        }

        .course-detail-page .course-card h2 {
          font-size: 20px;
          margin: 0 0 20px;
        }

        .course-detail-page .course-card p {
          color: #64748b;
          line-height: 1.6;
        }

        /* Curriculum */

        .course-detail-page .curriculum-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 12px;
          margin-bottom: 8px;
        }

        .course-detail-page .curriculum-header h2 {
          margin-bottom: 12px;
        }

        .course-detail-page .completed-count {
          color: #64748b;
          font-size: 13px;
          white-space: nowrap;
        }

        .course-detail-page .lesson-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 16px;
          padding: 18px 0;
          border-bottom: 1px solid #e2e8f0;
        }

        .course-detail-page .lesson-info {
          display: flex;
          align-items: center;
          gap: 12px;
          min-width: 0;
        }

        .course-detail-page .lesson-number {
          display: flex;
          align-items: center;
          justify-content: center;
          min-width: 38px;
          height: 38px;
          background: #eff6ff;
          color: #006bff;
          border-radius: 8px;
          font-size: 14px;
          font-weight: 600;
        }

        .course-detail-page .lesson-number.completed {
          background: #dcfce7;
          color: #16a34a;
        }

        .course-detail-page .lesson-text {
          display: flex;
          flex-direction: column;
          gap: 5px;
          min-width: 0;
        }

        .course-detail-page .lesson-text > span {
          overflow-wrap: anywhere;
        }

        .course-detail-page .lesson-completed {
          color: #16a34a;
          font-size: 12px;
          font-weight: 600;
        }

        .course-detail-page .lesson-link {
          color: #006bff;
          text-decoration: none;
          white-space: nowrap;
          font-size: 14px;
          flex-shrink: 0;
        }

        /* Progress */

        .course-detail-page .progress-value {
          font-size: 32px;
          font-weight: bold;
          margin-bottom: 12px;
        }

        .course-detail-page .progress-bar {
          width: 100%;
          height: 10px;
          background: #e2e8f0;
          border-radius: 10px;
          overflow: hidden;
        }

        .course-detail-page .progress-bar div {
          height: 100%;
          background: #006bff;
          border-radius: 10px;
          transition: width 0.3s ease;
        }

        .course-detail-page .progress-details {
          margin-top: 20px;
          padding-top: 16px;
          border-top: 1px solid #e2e8f0;
        }

        .course-detail-page .progress-details > div {
          display: flex;
          justify-content: space-between;
          gap: 10px;
          margin-bottom: 12px;
          font-size: 13px;
        }

        .course-detail-page .progress-details span {
          color: #64748b;
        }

        /* Buttons */

        .course-detail-page .course-primary-button {
          display: block;
          text-align: center;
          background-color: #006bff;
          color: #ffffff;
          padding: 14px;
          border-radius: 10px;
          margin-top: 20px;
          font-weight: 600;
          text-decoration: none;
        }

        .course-detail-page .course-primary-button:hover {
          background-color: #0054cc;
        }

        /* Post-test */

        .course-detail-page .post-test-card {
          border-color: #f59e0b;
          background: #fffbeb;
        }

        .course-detail-page .post-test-card h2 {
          color: #92400e;
        }

        /* Certificate */

        .course-detail-page .certificate-card {
          border-color: #16a34a;
          background: #f0fdf4;
        }

        .course-detail-page .certificate-card h2 {
          color: #15803d;
        }

        /* Responsive */

        @media (max-width: 900px) {
          .course-detail-page .course-layout {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 600px) {
          .course-detail-page .course-header {
            padding: 20px;
          }

          .course-detail-page .course-header h1 {
            font-size: 24px;
          }

          .course-detail-page .lesson-item {
            flex-direction: column;
            align-items: flex-start;
          }

          .course-detail-page .curriculum-header {
            flex-direction: column;
            align-items: flex-start;
          }
        }
      `}</style>
    </div>
  );
}
