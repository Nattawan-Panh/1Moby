import CourseCard from "./CourseCard";
import type { CourseItem, LearningTab, TextFunction } from "./myLearningTypes";

import { useV1Data } from "@/components/v1/data";
type CourseGridProps = {
  activeTab: LearningTab;
  text: TextFunction;
};

function getCoursesByTab(courses: CourseItem[], activeTab: LearningTab) {
  if (activeTab === "my-courses") return courses.filter((course) => course.isEnrolled);
  if (activeTab === "recommended") return courses.filter((course) => course.isRecommended);
  if (activeTab === "catalog") return courses;
  return courses.filter((course) => course.isEnrolled || course.isRecommended);
}

export default function CourseGrid({ activeTab, text }: CourseGridProps) {
  const { courses } = useV1Data<typeof import("./myLearningData")>();
  const visibleCourses = getCoursesByTab(courses, activeTab);

  return (
    <section className="my-learning-course-grid">
      {visibleCourses.map((course) => (
        <CourseCard key={course.id} course={course} text={text} />
      ))}
    </section>
  );
}
