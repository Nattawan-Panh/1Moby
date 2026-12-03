import Link from "next/link";
import type { CourseItem, TextFunction } from "./myLearningTypes";

type CourseCardProps = {
  course: CourseItem;
  text: TextFunction;
};

function getStatusTone(status: CourseItem["quizStatus"]) {
  if (status === "Completed" || status === "Passed") return "completed";
  if (status === "In Progress" || status === "Pending") return "progress";
  return "inactive";
}

function getStatusText(status: CourseItem["quizStatus"], text: TextFunction) {
  const statusMap = {
    "Not Started": { th: "ยังไม่เริ่ม", en: "Not Started" },
    "In Progress": { th: "กำลังเรียน", en: "In Progress" },
    Completed: { th: "สำเร็จแล้ว", en: "Completed" },
    Pending: { th: "รอดำเนินการ", en: "Pending" },
    Passed: { th: "ผ่านแล้ว", en: "Passed" },
    "Not Available": { th: "ยังไม่เปิด", en: "Not Available" },
  } satisfies Record<CourseItem["quizStatus"], { th: string; en: string }>;

  return text(statusMap[status]);
}

export default function CourseCard({ course, text }: CourseCardProps) {
  const primaryAction = course.isEnrolled
    ? text({ th: "เรียนต่อ", en: "Continue Learning" })
    : text({ th: "ลงเรียน", en: "Enroll Course" });

  return (
    <article className={`my-learning-course-card my-learning-course-${course.tone}`}>
      <div className="my-learning-course-visual">
        <span>{course.imageLabel}</span>
      </div>

      <div className="my-learning-course-body">
        <div className="my-learning-course-header">
          <div>
            <h3>{text(course.title)}</h3>
            <p>{text(course.subtitle)}</p>
          </div>
          <span className="my-learning-type-badge">{text(course.category)}</span>
        </div>

        <div className="my-learning-tags">
          {course.tags.map((tag) => (
            <span key={tag.en}>{text(tag)}</span>
          ))}
        </div>

        <div className="my-learning-course-progress-group">
          <div>
            <span>{text({ th: "ความคืบหน้าคอร์ส", en: "Course Progress" })}</span>
            <b>{course.courseProgress}%</b>
          </div>
          <div className="my-learning-progress-line">
            <i style={{ width: `${course.courseProgress}%` }} />
          </div>
        </div>

        <div className="my-learning-course-progress-group">
          <div>
            <span>{text({ th: "บทเรียน", en: "Lesson Progress" })}</span>
            <b>{course.lessonCompleted} / {course.lessonTotal}</b>
          </div>
          <div className="my-learning-progress-line">
            <i style={{ width: `${Math.round((course.lessonCompleted / Math.max(1, course.lessonTotal)) * 100)}%` }} />
          </div>
        </div>

        <div className="my-learning-status-grid">
          <div className={`my-learning-status ${getStatusTone(course.quizStatus)}`}>
            <span />
            <div>
              <strong>{text({ th: "Quiz", en: "Quiz" })}</strong>
              <p>{getStatusText(course.quizStatus, text)}</p>
            </div>
          </div>

          <div className={`my-learning-status ${getStatusTone(course.postTestStatus)}`}>
            <span />
            <div>
              <strong>{text({ th: "Post-test", en: "Post-test" })}</strong>
              <p>{getStatusText(course.postTestStatus, text)}</p>
            </div>
          </div>

          <div className={`my-learning-status ${getStatusTone(course.certificateStatus)}`}>
            <span />
            <div>
              <strong>{text({ th: "Certificate", en: "Certificate" })}</strong>
              <p>{getStatusText(course.certificateStatus, text)}</p>
            </div>
          </div>
        </div>

        <div className="my-learning-course-actions">
          <Link className="my-learning-primary-button" href={course.actionHref}>
            {primaryAction}
          </Link>

          {course.canViewCertificate ? (
            <Link className="my-learning-outline-button" href={course.certificateHref}>
              {text({ th: "ดู Certificate", en: "View Certificate" })}
            </Link>
          ) : (
            <Link className="my-learning-outline-button" href={course.detailHref}>
              {text({ th: "ดูรายละเอียดคอร์ส", en: "View Course Detail" })}
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
