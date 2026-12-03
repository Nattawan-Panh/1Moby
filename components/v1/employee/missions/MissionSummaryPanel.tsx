import { useV1Data, type V1Bag, type V1Any } from "@/components/v1/data";
type LocalizedText = {
  th: string;
  en: string;
};

type TextFunction = (value: LocalizedText | string) => string;

type MissionSummaryPanelProps = {
  text: TextFunction;
};



export default function MissionSummaryPanel({ text }: MissionSummaryPanelProps) {
  const { summaryItems } = useV1Data<V1Bag>();
  return (
    <section className="card missions-side-card">
      <div className="missions-side-header">
        <h2>
          {text({
            th: "สรุปภารกิจ",
            en: "Mission Summary",
          })}
        </h2>
      </div>

      <div className="missions-summary-list">
        {summaryItems.map((item) => (
          <div key={item.id}>
            <span>{text(item.label)}</span>
            <strong>{typeof item.value === "string" ? item.value : text(item.value)}</strong>
          </div>
        ))}
      </div>

      <a className="missions-side-primary-button" href="/me/points">
        {text({
          th: "ดูคะแนน",
          en: "View Points",
        })}
      </a>
    </section>
  );
}