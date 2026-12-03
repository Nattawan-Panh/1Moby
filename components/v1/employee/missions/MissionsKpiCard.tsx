import type { MissionTone } from "./missionsTypes";

type MissionsKpiCardProps = {
  title: string;
  value: string;
  detail: string;
  icon: string;
  progress: number;
  tone: MissionTone;
};

export default function MissionsKpiCard({
  title,
  value,
  detail,
  icon,
  progress,
  tone,
}: MissionsKpiCardProps) {
  return (
    <article className={`missions-kpi-card missions-tone-${tone}`}>
      <div className="missions-kpi-icon">{icon}</div>

      <div className="missions-kpi-content">
        <span>{title}</span>
        <strong>{value}</strong>
        <p>{detail}</p>

        <div className="missions-progress-line">
          <i style={{ width: `${progress}%` }} />
        </div>
      </div>
    </article>
  );
}
