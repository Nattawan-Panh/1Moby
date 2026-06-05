type LocalizedText = {
  th: string;
  en: string;
};

type TextFunction = (value: LocalizedText | string) => string;

type MissionSummaryPanelProps = {
  text: TextFunction;
};

const summaryItems = [
  {
    id: "daily-completed",
    label: {
      th: "ภารกิจประจำวันสำเร็จ",
      en: "Daily Completed",
    },
    value: "2 / 3",
  },
  {
    id: "weekly-completed",
    label: {
      th: "ภารกิจประจำสัปดาห์สำเร็จ",
      en: "Weekly Completed",
    },
    value: "1 / 2",
  },
  {
    id: "next-daily-reset",
    label: {
      th: "รีเซ็ตรายวันครั้งถัดไป",
      en: "Next Daily Reset",
    },
    value: "05:00",
  },
  {
    id: "next-weekly-reset",
    label: {
      th: "รีเซ็ตรายสัปดาห์ครั้งถัดไป",
      en: "Next Weekly Reset",
    },
    value: {
      th: "วันอาทิตย์ 05:00",
      en: "Sunday 05:00",
    },
  },
];

export default function MissionSummaryPanel({ text }: MissionSummaryPanelProps) {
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

      <a className="missions-side-primary-button" href="/employee/points">
        {text({
          th: "ดูคะแนน",
          en: "View Points",
        })}
      </a>
    </section>
  );
}