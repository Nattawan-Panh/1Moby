type LocalizedText = {
  th: string;
  en: string;
};

type TextFunction = (value: LocalizedText | string) => string;

type MissionRewardsPanelProps = {
  text: TextFunction;
};

const rewardItems = [
  {
    id: "available-today",
    label: {
      th: "คะแนนที่รับได้วันนี้",
      en: "Points available today",
    },
    value: 75,
  },
  {
    id: "available-week",
    label: {
      th: "คะแนนที่รับได้สัปดาห์นี้",
      en: "Points available this week",
    },
    value: 200,
  },
  {
    id: "total-balance",
    label: {
      th: "คะแนนสะสมทั้งหมด",
      en: "Total Points Balance",
    },
    value: 1250,
  },
];

export default function MissionRewardsPanel({ text }: MissionRewardsPanelProps) {
  return (
    <section className="card missions-side-card">
      <div className="missions-side-header">
        <h2>
          {text({
            th: "รางวัลภารกิจ",
            en: "Mission Rewards",
          })}
        </h2>
      </div>

      <div className="missions-rewards-list">
        {rewardItems.map((item) => (
          <div key={item.id}>
            <span>{text(item.label)}</span>
            <strong>{item.value.toLocaleString()} pts</strong>
          </div>
        ))}
      </div>

      <div className="missions-milestone-card">
        <div className="missions-milestone-icon">⭐</div>

        <div>
          <span>
            {text({
              th: "รางวัลถัดไป",
              en: "Next Reward Preview",
            })}
          </span>

          <strong>500 pts Milestone</strong>

          <div className="missions-progress-line">
            <i style={{ width: "90%" }} />
          </div>

          <p>450 / 500 pts</p>
        </div>
      </div>
    </section>
  );
}