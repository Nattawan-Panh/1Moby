import MissionsKpiCard from "./MissionsKpiCard";
import { missionKpis } from "./missionsData";
import type { TextFunction } from "./missionsTypes";

type MissionsKpiCardsProps = {
  text: TextFunction;
};

export default function MissionsKpiCards({ text }: MissionsKpiCardsProps) {
  return (
    <section className="missions-kpi-grid">
      {missionKpis.map((item) => (
        <MissionsKpiCard
          key={item.title.en}
          title={text(item.title)}
          value={item.value}
          detail={text(item.detail)}
          icon={item.icon}
          progress={item.progress}
          tone={item.tone}
        />
      ))}
    </section>
  );
}
