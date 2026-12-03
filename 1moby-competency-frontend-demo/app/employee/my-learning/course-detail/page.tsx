"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { useLanguage } from "@/providers/LanguageProvider";

type Course = {
  id: number;
  title: string;
  category: string;
  instructor: string;
  duration: string;
  description: string;
  lessons: string[];
};

const courses: Course[] = [
  {
    id: 1,
    title: "Software Engineering Fundamentals",
    category: "Technical Skill",
    instructor: "1Moby Learning Team",
    duration: "4 Hours",
    description:
      "Learn the fundamentals of software engineering, development processes, and teamwork.",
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
    category: "Core Competency",
    instructor: "1Moby Learning Team",
    duration: "3 Hours",
    description:
      "Develop effective communication skills for collaboration and teamwork.",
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
    category: "Technical Skill",
    instructor: "1Moby Learning Team",
    duration: "5 Hours",
    description:
      "Understand Agile principles, Scrum, and project management practices.",
    lessons: [
      "Introduction to Agile",
      "Agile Principles",
      "Scrum Framework",
      "Sprint Planning",
      "Agile Team Collaboration",
    ],
  },
];

const courseTranslations: Record<number, { title: string; description: string; lessons: string[] }> = {
  1: {
    title: "พื้นฐานวิศวกรรมซอฟต์แวร์",
    description: "เรียนรู้พื้นฐานวิศวกรรมซอฟต์แวร์ กระบวนการพัฒนา และการทำงานเป็นทีม",
    lessons: ["บทนำสู่วิศวกรรมซอฟต์แวร์", "วงจรชีวิตการพัฒนาซอฟต์แวร์", "การวิเคราะห์ความต้องการ", "หลักการออกแบบซอฟต์แวร์", "การทดสอบและการประกันคุณภาพ"],
  },
  2: {
    title: "การสื่อสารอย่างมีประสิทธิภาพ",
    description: "พัฒนาทักษะการสื่อสารเพื่อการทำงานร่วมกันและการทำงานเป็นทีม",
    lessons: ["บทนำสู่การสื่อสาร", "การฟังอย่างตั้งใจ", "การสื่อสารภายในทีม", "การจัดการความขัดแย้งในที่ทำงาน"],
  },
  3: {
    title: "การจัดการโครงการแบบ Agile",
    description: "ทำความเข้าใจหลักการ Agile, Scrum และแนวทางการจัดการโครงการ",
    lessons: ["บทนำสู่ Agile", "หลักการ Agile", "กรอบการทำงาน Scrum", "การวางแผน Sprint", "การทำงานร่วมกันของทีม Agile"],
  },
};

const PASS_SCORE = 70;

type LearningState = {
  completedLessons: number[];
  lastLesson: number;
  score: number | null;
};

function CourseDetailContent() {
  const searchParams = useSearchParams();
  const { language, text } = useLanguage();
  const t = (th: string, en: string) => text({ th, en });

  const courseId = Number(searchParams.get("courseId"));

  const course = courses.find((item) => item.id === courseId);
  const translatedCourse = course ? courseTranslations[course.id] : undefined;
  const courseTitle = course ? (language === "th" ? translatedCourse?.title ?? course.title : course.title) : "";
  const courseDescription = course ? (language === "th" ? translatedCourse?.description ?? course.description : course.description) : "";
  const courseCategory = course ? (course.category === "Technical Skill" ? t("ทักษะทางเทคนิค", "Technical Skill") : t("สมรรถนะหลัก", "Core Competency")) : "";
  const lessonTitle = (lesson: string, index: number) => language === "th" ? translatedCourse?.lessons[index] ?? lesson : lesson;

  const [learningState, setLearningState] = useState<LearningState>({
    completedLessons: [],
    lastLesson: 1,
    score: null,
  });

  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setLoaded(false);

    if (!course) {
      setLoaded(true);
      return;
    }

    /*
      อ่านข้อมูลบทเรียนที่ทำเสร็จแล้ว
      จาก Lesson Player
    */

    const completedKey = `1moby-lessons-completed-${course.id}`;

    const savedCompleted = localStorage.getItem(completedKey);

    let completedLessons: number[] = [];

    if (savedCompleted) {
      try {
        const parsed: unknown = JSON.parse(savedCompleted);

        if (Array.isArray(parsed)) {
          completedLessons = parsed.filter(
            (value): value is number =>
              typeof value === "number" &&
              Number.isInteger(value) &&
              value >= 1 &&
              value <= course.lessons.length
          );
        }
      } catch {
        completedLessons = [];
      }
    }

    completedLessons = [...new Set(completedLessons)].sort(
      (a, b) => a - b
    );

    /*
      อ่านบทเรียนล่าสุด
    */

    const lastLessonKey = `1moby-last-lesson-${course.id}`;

    const savedLastLesson = Number(
      localStorage.getItem(lastLessonKey) || 1
    );

    const lastLesson =
      Number.isInteger(savedLastLesson) &&
      savedLastLesson >= 1 &&
      savedLastLesson <= course.lessons.length
        ? savedLastLesson
        : 1;

    /*
      อ่านคะแนน Post-test
    */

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

    setLearningState({
      completedLessons,
      lastLesson,
      score,
    });

    setLoaded(true);
  }, [courseId]);

  if (!course) {
    return (
      <div style={{ padding: 30 }}>
        <h1>{t("ไม่พบหลักสูตร", "Course Not Found")}</h1>
        <p>{t("ไม่พบข้อมูลหลักสูตรที่คุณเลือก", "The selected course could not be found.")}</p>

        <Link href="/employee/my-learning">
          ← {t("กลับไปหน้าการเรียนของฉัน", "Back to My Learning")}
        </Link>
      </div>
    );
  }

  const totalLessons = course.lessons.length;

  const completedCount = learningState.completedLessons.length;

  const passed =
    learningState.score !== null &&
    learningState.score >= PASS_SCORE;

  /*
    บทเรียนมีน้ำหนัก 80%
    Post-test ผ่าน = 100%
  */

  const progress = passed
    ? 100
    : Math.round((completedCount / totalLessons) * 80);

  const allLessonsCompleted = completedCount === totalLessons;

  const courseStatus = passed
    ? "Completed"
    : allLessonsCompleted
    ? "Ready for Post-test"
    : completedCount > 0
    ? "In Progress"
    : "Not Started";

  /*
    เลือกบทเรียนที่จะเรียนต่อ

    หากมีบทเรียนที่ยังไม่เสร็จ
    จะเลือกบทเรียนนั้นก่อน

    หากเรียนครบแล้ว
    จะใช้ปุ่ม Take Post-test แทน
  */

  const firstIncompleteLesson = course.lessons.findIndex(
    (_, index) =>
      !learningState.completedLessons.includes(index + 1)
  );

  const continueLesson =
    firstIncompleteLesson >= 0
      ? firstIncompleteLesson + 1
      : learningState.lastLesson;

  const lessonUrl = (lesson: number) =>
    `/employee/my-learning/lesson-player?courseId=${course.id}&lesson=${lesson}`;

  const postTestUrl =
    `/employee/my-learning/post-test?courseId=${course.id}`;

  const certificateUrl =
    `/employee/my-learning/certificate?courseId=${course.id}`;

  const primaryButtonUrl = passed
    ? certificateUrl
    : allLessonsCompleted
    ? postTestUrl
    : lessonUrl(continueLesson);

  const primaryButtonText = passed
    ? t("ดูใบประกาศนียบัตร", "View Certificate")
    : allLessonsCompleted
    ? t("ทำแบบทดสอบหลังเรียน", "Take Post-test")
    : completedCount === 0
    ? t("เริ่มเรียน", "Start Learning")
    : t("เรียนต่อ", "Continue Learning");

  return (
    <div className="course-detail-page">
      {/* Breadcrumb */}
      <div className="course-breadcrumb">
        <Link href="/employee/my-learning">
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
            <span>👤 {t("ทีมการเรียนรู้ 1Moby", "1Moby Learning Team")}</span>
            <span>⏱ {course.duration.replace("Hours", t("ชั่วโมง", "Hours"))}</span>
            <span>📚 {totalLessons} {t("บทเรียน", "Lessons")}</span>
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

            {course.lessons.map((lesson, index) => {
              const lessonNumber = index + 1;

              const isCompleted =
                learningState.completedLessons.includes(
                  lessonNumber
                );

              return (
                <div
                  className="lesson-item"
                  key={lesson}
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
                      <span>{lessonTitle(lesson, index)}</span>

                      {loaded && isCompleted && (
                        <small className="lesson-completed">
                          ✓ {t("เรียนจบแล้ว", "Completed")}
                        </small>
                      )}
                    </div>
                  </div>

                  <Link
                    href={lessonUrl(lessonNumber)}
                    className="lesson-link"
                  >
                    {isCompleted
                      ? t("ทบทวนบทเรียน →", "Review Lesson →")
                      : t("ดูบทเรียน →", "View Lesson →")}
                  </Link>
                </div>
              );
            })}
          </section>

          {/* Post-test Section */}
          {loaded && allLessonsCompleted && !passed && (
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

              <Link
                href={postTestUrl}
                className="course-primary-button"
              >
                {t("ทำแบบทดสอบหลังเรียน →", "Take Post-test →")}
              </Link>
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

            {loaded && (
              <Link
                href={primaryButtonUrl}
                className="course-primary-button"
              >
                {primaryButtonText}
              </Link>
            )}
          </div>
        </aside>
      </div>

      <style jsx>{`
        .course-detail-page {
          padding: 16px 0 40px;
        }

        .course-breadcrumb {
          display: flex;
          gap: 10px;
          margin-bottom: 24px;
          font-size: 14px;
          color: #64748b;
        }

        .course-breadcrumb a {
          color: #006bff;
          text-decoration: none;
        }

        .course-header {
          background: white;
          padding: 30px;
          border-radius: 16px;
          margin-bottom: 24px;
          border: 1px solid #e2e8f0;
        }

        .course-category {
          color: #006bff;
          font-weight: 600;
          font-size: 14px;
        }

        .course-header h1 {
          font-size: 30px;
          margin: 12px 0;
        }

        .course-header p {
          color: #64748b;
          line-height: 1.7;
        }

        .course-meta {
          display: flex;
          flex-wrap: wrap;
          gap: 24px;
          margin-top: 24px;
          font-size: 14px;
        }

        .course-layout {
          display: grid;
          grid-template-columns: minmax(0, 1fr) 320px;
          gap: 24px;
        }

        .course-layout main {
          min-width: 0;
        }

        .course-card {
          background: white;
          padding: 24px;
          border-radius: 16px;
          border: 1px solid #e2e8f0;
          margin-bottom: 20px;
        }

        .course-card h2 {
          font-size: 20px;
          margin: 0 0 20px;
        }

        .course-card p {
          color: #64748b;
          line-height: 1.6;
        }

        /* Curriculum */

        .curriculum-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 12px;
          margin-bottom: 8px;
        }

        .curriculum-header h2 {
          margin-bottom: 12px;
        }

        .completed-count {
          color: #64748b;
          font-size: 13px;
          white-space: nowrap;
        }

        .lesson-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 16px;
          padding: 18px 0;
          border-bottom: 1px solid #e2e8f0;
        }

        .lesson-info {
          display: flex;
          align-items: center;
          gap: 12px;
          min-width: 0;
        }

        .lesson-number {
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

        .lesson-number.completed {
          background: #dcfce7;
          color: #16a34a;
        }

        .lesson-text {
          display: flex;
          flex-direction: column;
          gap: 5px;
          min-width: 0;
        }

        .lesson-text > span {
          overflow-wrap: anywhere;
        }

        .lesson-completed {
          color: #16a34a;
          font-size: 12px;
          font-weight: 600;
        }

        .lesson-link {
          color: #006bff;
          text-decoration: none;
          white-space: nowrap;
          font-size: 14px;
          flex-shrink: 0;
        }

        /* Progress */

        .progress-value {
          font-size: 32px;
          font-weight: bold;
          margin-bottom: 12px;
        }

        .progress-bar {
          width: 100%;
          height: 10px;
          background: #e2e8f0;
          border-radius: 10px;
          overflow: hidden;
        }

        .progress-bar div {
          height: 100%;
          background: #006bff;
          border-radius: 10px;
          transition: width 0.3s ease;
        }

        .progress-details {
          margin-top: 20px;
          padding-top: 16px;
          border-top: 1px solid #e2e8f0;
        }

        .progress-details > div {
          display: flex;
          justify-content: space-between;
          gap: 10px;
          margin-bottom: 12px;
          font-size: 13px;
        }

        .progress-details span {
          color: #64748b;
        }

        /* Buttons */

        .course-primary-button {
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

        .course-primary-button:hover {
          background-color: #0054cc;
        }

        /* Post-test */

        .post-test-card {
          border-color: #f59e0b;
          background: #fffbeb;
        }

        .post-test-card h2 {
          color: #92400e;
        }

        /* Certificate */

        .certificate-card {
          border-color: #16a34a;
          background: #f0fdf4;
        }

        .certificate-card h2 {
          color: #15803d;
        }

        /* Responsive */

        @media (max-width: 900px) {
          .course-layout {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 600px) {
          .course-header {
            padding: 20px;
          }

          .course-header h1 {
            font-size: 24px;
          }

          .lesson-item {
            flex-direction: column;
            align-items: flex-start;
          }

          .curriculum-header {
            flex-direction: column;
            align-items: flex-start;
          }
        }
      `}</style>
    </div>
  );
}

function CourseDetailLoading() {
  const { text } = useLanguage();
  return <div style={{ padding: 30 }}>{text({ th: "กำลังโหลดรายละเอียดหลักสูตร...", en: "Loading course details..." })}</div>;
}

export default function CourseDetailPage() {
  return (
    <Suspense fallback={<CourseDetailLoading />}>
      <CourseDetailContent />
    </Suspense>
  );
}
