import Link from "next/link";
import type { CSSProperties } from "react";
import type { TextFunction } from "./dashboardTypes";

import { useV1Data, type V1Bag, type V1Any } from "@/components/v1/data";
type LearningIdpProgressCardProps = {
  text: TextFunction;
};





export default function LearningIdpProgressCard({ text }: LearningIdpProgressCardProps) {
  const { activeCourses: courses, idpActivities } = useV1Data<V1Bag>();
  return (
    <section className="card employee-card employee-learning-idp-card">
      <div className="employee-card-header">
        <h2>{text({ th: "ความคืบหน้า Learning & IDP", en: "Learning & IDP Progress" })}</h2>

        <div className="btn-row">
          <Link className="btn primary" href="/me/learning">
            {text({ th: "ไปที่ Learning", en: "Go to Learning" })} →
          </Link>

          <Link className="btn secondary" href="/me/idp">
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
