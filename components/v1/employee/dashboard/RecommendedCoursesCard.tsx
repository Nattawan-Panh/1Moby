import Link from "next/link";
import type { TextFunction } from "./dashboardTypes";

import { useV1Data, type V1Bag, type V1Any } from "@/components/v1/data";
type RecommendedCoursesCardProps = {
  text: TextFunction;
};



export default function RecommendedCoursesCard({ text }: RecommendedCoursesCardProps) {
  const { recommendedCourses: courses } = useV1Data<V1Bag>();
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

        <Link href="/me/learning" className="employee-text-link">
          {text({ th: "ดูทั้งหมด", en: "View All" })}
        </Link>
      </div>

      <div className="employee-course-list">
        {courses.map((course) => (
          <Link key={course.title.en} href={course.href ?? "/me/learning"} className="employee-course-item">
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
