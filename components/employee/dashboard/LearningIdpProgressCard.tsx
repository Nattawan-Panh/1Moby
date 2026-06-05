import Link from "next/link";
import type { CSSProperties } from "react";
import type { TextFunction } from "./dashboardTypes";

type LearningIdpProgressCardProps = {
  text: TextFunction;
};

const courses = [
  { title: "Competency Foundation", progress: 80 },
  { title: "Communication for Collaboration", progress: 55 },
];

const idpActivities = [
  { title: "Online Course", progress: 75, color: "#006BFF" },
  { title: "Coaching", progress: 50, color: "#0055cc" },
  { title: "OJT", progress: 30, color: "#FC4C02" },
  { title: "Self Learning", progress: 60, color: "#FFA400" },
];

export default function LearningIdpProgressCard({ text }: LearningIdpProgressCardProps) {
  return (
    <section className="card employee-card employee-learning-idp-card">
      <div className="employee-card-header">
        <h2>{text({ th: "ความคืบหน้า Learning & IDP", en: "Learning & IDP Progress" })}</h2>

        <div className="btn-row">
          <Link className="btn primary" href="/employee/learning">
            {text({ th: "ไปที่ Learning", en: "Go to Learning" })} →
          </Link>

          <Link className="btn secondary" href="/employee/idp">
            {text({ th: "ดู IDP", en: "View IDP" })} →
          </Link>
        </div>
      </div>

      <div className="employee-learning-idp-grid">
        <div>
          <h3>{text({ th: "คอร์สที่กำลังเรียน", en: "Active Courses" })}</h3>

          <div className="employee-course-progress-list">
            {courses.map((course) => (
              <div key={course.title} className="employee-course-progress">
                <div>
                  <span>{course.title}</span>
                  <b>{course.progress}%</b>
                </div>

                <div className="employee-progress-line">
                  <span style={{ width: `${course.progress}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h3>{text({ th: "กิจกรรม IDP", en: "IDP Activities" })}</h3>

          <div className="employee-idp-rings">
            {idpActivities.map((activity) => (
              <div key={activity.title} className="employee-idp-ring-item">
                <div
                  className="employee-ring"
                  style={
                    {
                      "--ring-progress": `${activity.progress}%`,
                      "--ring-color": activity.color,
                    } as CSSProperties
                  }
                >
                  <span>{activity.progress}%</span>
                </div>

                <p>{activity.title}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
