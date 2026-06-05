import LearningKpiCard from "./LearningKpiCard";
import { learningKpis } from "./myLearningData";
import type { TextFunction } from "./myLearningTypes";

type LearningKpiCardsProps = {
  text: TextFunction;
};

export default function LearningKpiCards({ text }: LearningKpiCardsProps) {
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
