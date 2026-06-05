import CompetencyProfileKpiCard from "./CompetencyProfileKpiCard";
import { competencyProfileKpis } from "./myCompetencyProfileData";
import type { TextFunction } from "./myCompetencyProfileTypes";

type CompetencyProfileKpiCardsProps = {
  text: TextFunction;
};

export default function CompetencyProfileKpiCards({ text }: CompetencyProfileKpiCardsProps) {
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
