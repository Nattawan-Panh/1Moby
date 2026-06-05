import IDPKpiCard from "./IDPKpiCard";
import { idpKpis } from "./myIDPData";
import type { TextFunction } from "./myIDPTypes";

type IDPKpiCardsProps = {
  text: TextFunction;
};

export default function IDPKpiCards({ text }: IDPKpiCardsProps) {
  return (
    <section className="my-idp-kpi-grid">
      {idpKpis.map((item) => (
        <IDPKpiCard
          key={item.title.en}
          title={text(item.title)}
          value={item.value}
          detail={text(item.detail)}
          icon={item.icon}
          tone={item.tone}
          progress={item.progress}
        />
      ))}
    </section>
  );
}
