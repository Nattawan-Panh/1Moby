import CourseEditor from "../[id]/page";
export default function NewCourse() {
  return <CourseEditor params={Promise.resolve({ id: "new" })} searchParams={Promise.resolve({})} />;
}
