import CompetencyProfileKpiCard from "./CompetencyProfileKpiCard";
import type { TextFunction } from "./myCompetencyProfileTypes";

import { useV1Data } from "@/components/v1/data";
type CompetencyProfileKpiCardsProps = {
  text: TextFunction;
};

export default function CompetencyProfileKpiCards({ text }: CompetencyProfileKpiCardsProps) {
  const { competencyProfileKpis } = useV1Data<typeof import("./myCompetencyProfileData")>();
  return (
    <section className="competency-profile-kpi-grid">
      {competencyProfileKpis.map((item) => (
        <CompetencyProfileKpiCard
          key={item.label.en}
          label={text(item.label)}
          value={item.value}
          suffix={item.suffix}
          detail={text(item.detail)}
          progress={item.progress}
          icon={item.icon}
          tone={item.tone}
        />
      ))}
    </section>
  );
}
