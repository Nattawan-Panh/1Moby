import CourseCard from "./CourseCard";
import { courses } from "./myLearningData";
import type { LearningTab, TextFunction } from "./myLearningTypes";

type CourseGridProps = {
  activeTab: LearningTab;
  text: TextFunction;
};

function getCoursesByTab(activeTab: LearningTab) {
  if (activeTab === "my-courses") return courses.filter((course) => course.isEnrolled);
  if (activeTab === "recommended") return courses.filter((course) => course.isRecommended);
  if (activeTab === "catalog") return courses;
  return courses.filter((course) => course.isEnrolled || course.isRecommended);
}

export default function CourseGrid({ activeTab, text }: CourseGridProps) {
  const visibleCourses = getCoursesByTab(activeTab);

  return (
    <section className="my-learning-course-grid">
      {visibleCourses.map((course) => (
        <CourseCard key={course.id} course={course} text={text} />
      ))}
    </section>
  );
}
