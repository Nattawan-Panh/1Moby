import type { TextFunction } from "./myAssessmentTypes";

import { useV1Data } from "@/components/v1/data";
type CurrentCycleCardProps = {
  text: TextFunction;
};

export default function CurrentCycleCard({ text }: CurrentCycleCardProps) {
  const { currentCycle } = useV1Data<typeof import("./myAssessmentData")>();
  return (
    <section className="my-assessment-current-cycle">
      <div className="my-assessment-current-icon">📅</div>

      <div>
        <span>{text({ th: "CURRENT CYCLE", en: "CURRENT CYCLE" })}</span>
        <h2>{currentCycle.title}</h2>
        <p>
          {text({ th: "Assessment Period", en: "Assessment Period" })}:{" "}
          {currentCycle.period}
        </p>
      </div>

      <div className="my-assessment-time-box">
        <span>{text({ th: "TIME REMAINING", en: "TIME REMAINING" })}</span>
        <strong>{currentCycle.timeRemainingDays}</strong>
        <p>{text({ th: "days", en: "days" })}</p>
      </div>
    </section>
  );
}
