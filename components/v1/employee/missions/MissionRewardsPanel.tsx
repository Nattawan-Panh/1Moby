import { useV1Data, type V1Bag, type V1Any } from "@/components/v1/data";
type LocalizedText = {
  th: string;
  en: string;
};

type TextFunction = (value: LocalizedText | string) => string;

type MissionRewardsPanelProps = {
  text: TextFunction;
};



export default function MissionRewardsPanel({ text }: MissionRewardsPanelProps) {
  const { rewardItems, nextReward } = useV1Data<V1Any>();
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
        {(rewardItems as { id: string; label: LocalizedText; value: number }[]).map((item) => (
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

          <strong>{text(nextReward.title)}</strong>

          <div className="missions-progress-line">
            <i style={{ width: `${nextReward.progress}%` }} />
          </div>

          <p>{nextReward.progressText}</p>
        </div>
      </div>
    </section>
  );
}