import EmployeeKpiCard from "./EmployeeKpiCard";
import type { TextFunction, Tone } from "./dashboardTypes";

import { useV1Data, type V1Bag, type V1Any } from "@/components/v1/data";
type EmployeeKpiCardsProps = {
  text: TextFunction;
};

type KpiItem = {
  title: { th: string; en: string };
  value: string;
  detail: { th: string; en: string };
  progress: number;
  progressLabel: string;
  icon: string;
  tone: Tone;
  href: string;
  action: { th: string; en: string };
};



export default function EmployeeKpiCards({ text }: EmployeeKpiCardsProps) {
  const { kpiItems } = useV1Data<V1Bag>();
  return (
    <section className="employee-kpi-grid">
      {kpiItems.map((item) => (
        <EmployeeKpiCard
          key={item.title.en}
          title={text(item.title)}
          value={item.value}
          detail={text(item.detail)}
          progress={item.progress}
          progressLabel={item.progressLabel}
          icon={item.icon}
          tone={item.tone}
          href={item.href}
          action={text(item.action)}
        />
      ))}
    </section>
  );
}
