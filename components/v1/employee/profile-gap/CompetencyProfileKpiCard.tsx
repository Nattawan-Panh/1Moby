import type { Tone } from "./myCompetencyProfileTypes";

type CompetencyProfileKpiCardProps = {
  label: string;
  value: string;
  suffix?: string;
  detail: string;
  progress: number;
  icon: string;
  tone: Tone;
};

export default function CompetencyProfileKpiCard({
  label,
  value,
  suffix,
  detail,
  progress,
  icon,
  tone,
}: CompetencyProfileKpiCardProps) {
  return (
    <article className={`competency-profile-kpi-card profile-tone-${tone}`}>
      <div className="competency-profile-kpi-icon">{icon}</div>

      <div className="competency-profile-kpi-content">
        <span>{label}</span>
        <strong>
          {value} {suffix ? <small>{suffix}</small> : null}
        </strong>
        <p>{detail}</p>
        <div className="competency-profile-progress-line">
          <i style={{ width: `${progress}%` }} />
        </div>
      </div>
    </article>
  );
}
