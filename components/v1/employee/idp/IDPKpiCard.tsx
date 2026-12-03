type IDPKpiCardProps = {
  title: string;
  value: string;
  detail: string;
  icon: string;
  tone: string;
  progress: number;
};

export default function IDPKpiCard({
  title,
  value,
  detail,
  icon,
  tone,
  progress,
}: IDPKpiCardProps) {
  return (
    <article className={`my-idp-kpi-card my-idp-tone-${tone}`}>
      <div className="my-idp-kpi-icon">{icon}</div>

      <div className="my-idp-kpi-content">
        <span>{title}</span>
        <strong>{value}</strong>
        <p>{detail}</p>

        <div className="my-idp-progress-line">
          <i style={{ width: `${progress}%` }} />
        </div>
      </div>
    </article>
  );
}
