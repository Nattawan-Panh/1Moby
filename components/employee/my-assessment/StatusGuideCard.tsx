import type { TextFunction } from "./myAssessmentTypes";
import { statusGuide } from "./myAssessmentData";

type StatusGuideCardProps = {
  text: TextFunction;
};

export default function StatusGuideCard({ text }: StatusGuideCardProps) {
  return (
    <section className="card my-assessment-side-card">
      <h2>{text({ th: "Status Guide", en: "Status Guide" })}</h2>

      <div className="my-assessment-status-guide">
        {statusGuide.map((item) => (
          <div key={item.status}>
            <i className={`status-dot status-${item.status}`} />
            <div>
              <strong>{text(item.title)}</strong>
              <p>{text(item.description)}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
