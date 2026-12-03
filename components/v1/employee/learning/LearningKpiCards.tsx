import LearningKpiCard from "./LearningKpiCard";
import type { TextFunction } from "./myLearningTypes";

import { useV1Data } from "@/components/v1/data";
type LearningKpiCardsProps = {
  text: TextFunction;
};

export default function LearningKpiCards({ text }: LearningKpiCardsProps) {
  const { learningKpis } = useV1Data<typeof import("./myLearningData")>();
  return (
    <section className="my-learning-kpi-grid">
      {learningKpis.map((item) => (
        <LearningKpiCard
          key={item.title.en}
          title={text(item.title)}
          value={item.value}
          detail={text(item.detail)}
          progress={item.progress}
          icon={item.icon}
          tone={item.tone}
        />
      ))}
    </section>
  );
}
