import type { TextFunction } from "./myLearningTypes";

import { useV1Data } from "@/components/v1/data";
type LearningPathCardProps = {
  text: TextFunction;
};

function getStatusLabel(status: string, text: TextFunction) {
  if (status === "Completed") return text({ th: "สำเร็จแล้ว", en: "Completed" });
  if (status === "In Progress") return text({ th: "กำลังเรียน", en: "In Progress" });
  return text({ th: "ยังไม่เริ่ม", en: "Not Started" });
}

export default function LearningPathCard({ text }: LearningPathCardProps) {
  const { learningPathSteps } = useV1Data<typeof import("./myLearningData")>();
  return (
    <section className="card my-learning-path-card">
      <div className="my-learning-card-header">
        <h2>{text({ th: "Learning Path", en: "Learning Path" })}</h2>
        <p>{text({ th: "เส้นทางการเรียนรู้แบบ Learning ตามระดับทักษะ", en: "Learning-only path by skill level." })}</p>
      </div>

      <div className="my-learning-path-line">
        {learningPathSteps.map((step, index) => {
          const progress = Math.round((step.completedCourses / step.totalCourses) * 100);

          return (
            <div key={step.order} className="my-learning-path-step">
              <div className={`my-learning-path-node ${step.status === "Completed" ? "completed" : step.status === "In Progress" ? "active" : ""}`}>
                {step.order}
              </div>

              {index < learningPathSteps.length - 1 ? (
                <div className="my-learning-path-connector">
                  <i style={{ width: `${progress}%` }} />
                </div>
              ) : null}

              <strong>{text(step.title)}</strong>
              <span>{step.completedCourses} / {step.totalCourses} {text({ th: "คอร์ส", en: "Courses" })}</span>
              <p>{getStatusLabel(step.status, text)}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
