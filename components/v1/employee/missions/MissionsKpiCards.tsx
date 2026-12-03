import MissionsKpiCard from "./MissionsKpiCard";
import type { TextFunction } from "./missionsTypes";

import { useV1Data } from "@/components/v1/data";
type MissionsKpiCardsProps = {
  text: TextFunction;
};

export default function MissionsKpiCards({ text }: MissionsKpiCardsProps) {
  const { missionKpis } = useV1Data<typeof import("./missionsData")>();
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
