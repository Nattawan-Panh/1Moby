import Link from "next/link";
import type { Tone } from "./dashboardTypes";

type EmployeeKpiCardProps = {
  title: string;
  value: string;
  detail: string;
  progress: number;
  progressLabel: string;
  icon: string;
  tone: Tone;
  href: string;
  action: string;
};

export default function EmployeeKpiCard({
  title,
  value,
  detail,
  progress,
  progressLabel,
  icon,
  tone,
  href,
  action,
}: EmployeeKpiCardProps) {
  return (
    <article className={`employee-kpi-card employee-tone-${tone}`}>
      <div className="employee-kpi-card-top">
        <span>{title}</span>
        <div className="employee-kpi-icon">{icon}</div>
      </div>

      <strong>{value}</strong>
      <p>{detail}</p>

      <div className="employee-progress-meta">
        <span>0%</span>
        <span>{progressLabel}</span>
      </div>

      <div className="employee-progress-line">
        <span style={{ width: `${progress}%` }} />
      </div>

      <Link href={href} className="employee-kpi-link">
        {action} →
      </Link>
    </article>
  );
}
