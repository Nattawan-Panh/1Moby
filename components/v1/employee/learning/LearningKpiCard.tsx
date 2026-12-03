import type { LearningTone } from "./myLearningTypes";

type LearningKpiCardProps = {
  title: string;
  value: string;
  detail: string;
  progress: number;
  icon: string;
  tone: LearningTone;
};

export default function LearningKpiCard({ title, value, detail, progress, icon, tone }: LearningKpiCardProps) {
  return (
    <article className={`my-learning-kpi-card my-learning-tone-${tone}`}>
      <div className="my-learning-kpi-icon">{icon}</div>

      <div className="my-learning-kpi-content">
        <span>{title}</span>
        <strong>{value}</strong>
        <p>{detail}</p>

        <div className="my-learning-progress-line">
          <i style={{ width: `${progress}%` }} />
        </div>
      </div>
    </article>
  );
}
