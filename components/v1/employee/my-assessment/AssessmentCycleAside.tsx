import type { TextFunction } from "./myAssessmentTypes";

import { useV1Data } from "@/components/v1/data";
type AssessmentCycleAsideProps = {
  text: TextFunction;
};

export default function AssessmentCycleAside({ text }: AssessmentCycleAsideProps) {
  const { currentCycle } = useV1Data<typeof import("./myAssessmentData")>();
  return (
    <section className="card my-assessment-side-card">
      <h2>{text({ th: "Assessment Cycle", en: "Assessment Cycle" })}</h2>

      <div className="my-assessment-cycle-list">
        <div>
          <span>📅</span>
          <p>{currentCycle.title}</p>
        </div>

        <div>
          <span>🗓️</span>
          <p>{currentCycle.period}</p>
        </div>

        <div>
          <span>⏱️</span>
          <p>{text({ th: "Time Remaining", en: "Time Remaining" })}</p>
        </div>
      </div>

      <strong className="my-assessment-days">
        {currentCycle.timeRemainingDays} {text({ th: "days", en: "days" })}
      </strong>

      <div className="my-assessment-side-progress">
        <div>
          <span style={{ width: `${currentCycle.cycleProgress}%` }} />
        </div>
        <p>{currentCycle.cycleProgress}% of cycle time</p>
      </div>
    </section>
  );
}
