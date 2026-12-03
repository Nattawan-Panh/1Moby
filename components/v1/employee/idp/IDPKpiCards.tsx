import IDPKpiCard from "./IDPKpiCard";
import type { TextFunction } from "./myIDPTypes";

import { useV1Data } from "@/components/v1/data";
type IDPKpiCardsProps = {
  text: TextFunction;
};

export default function IDPKpiCards({ text }: IDPKpiCardsProps) {
  const { idpKpis } = useV1Data<typeof import("./myIDPData")>();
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
