import Link from "next/link";
import type { TextFunction } from "./dashboardTypes";

type RecommendedCoursesCardProps = {
  text: TextFunction;
};

const courses = [
  {
    title: { th: "Leadership Essentials", en: "Leadership Essentials" },
    reason: { th: "แนะนำจาก Gap ด้าน People และ Ownership", en: "Recommended for People and Ownership gaps" },
    progress: 40,
  },
  {
    title: { th: "Communication for Collaboration", en: "Communication for Collaboration" },
    reason: { th: "ช่วยพัฒนา Collaboration และ Communication", en: "Improve Collaboration and Communication" },
    progress: 55,
  },
  {
    title: { th: "Project Execution Foundation", en: "Project Execution Foundation" },
    reason: { th: "แนะนำจาก Gap ด้าน Project Execution", en: "Recommended for Project Execution gap" },
    progress: 0,
  },
];

export default function RecommendedCoursesCard({ text }: RecommendedCoursesCardProps) {
  return (
    <section className="card employee-card employee-insight-card">
      <div className="employee-card-header">
        <div>
          <h2>Recommended Courses</h2>
          <p>
            {text({
              th: "คอร์สที่แนะนำจากผลประเมินและ Gap Summary ของคุณ",
              en: "Courses recommended from your assessment results and Gap Summary.",
            })}
          </p>
        </div>

        <Link href="/employee/learning" className="employee-text-link">
          {text({ th: "ดูทั้งหมด", en: "View All" })}
        </Link>
      </div>

      <div className="employee-course-list">
        {courses.map((course) => (
          <Link key={course.title.en} href="/employee/learning" className="employee-course-item">
            <div>
              <strong>{text(course.title)}</strong>
              <span>{text(course.reason)}</span>
            </div>

            <b>{course.progress}%</b>
          </Link>
        ))}
      </div>
    </section>
  );
}
