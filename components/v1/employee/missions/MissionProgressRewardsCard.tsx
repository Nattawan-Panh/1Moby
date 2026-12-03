import { useV1Data, type V1Bag, type V1Any } from "@/components/v1/data";
type LocalizedText = {
  th: string;
  en: string;
};

type TextFunction = (value: LocalizedText | string) => string;

type MissionProgressRewardsCardProps = {
  text: TextFunction;
};





export default function MissionProgressRewardsCard({
  text,
}: MissionProgressRewardsCardProps) {
  const { progressOverview, upcomingRewards } = useV1Data<V1Bag>();
  return (
    <section className="card missions-progress-rewards-card">
      <div className="missions-card-header">
        <h2>
          {text({
            th: "ความคืบหน้าและรางวัลภารกิจ",
            en: "Mission Progress & Rewards",
          })}
        </h2>

        <p>
          {text({
            th: "ดูภาพรวมความคืบหน้าของภารกิจ และรางวัลที่กำลังจะได้รับ",
            en: "Track mission progress and upcoming rewards.",
          })}
        </p>
      </div>

      <div className="missions-progress-rewards-grid">
        <div className="missions-progress-overview">
          <h3>
            {text({
              th: "ภาพรวมความคืบหน้า",
              en: "Progress Overview",
            })}
          </h3>

          {progressOverview.map((item) => (
            <div key={item.id} className="missions-progress-row">
              <div>
                <strong>{text(item.title)}</strong>
                <span>{text(item.detail)}</span>
              </div>

              <b>{item.value}</b>

              <div
                className={
                  item.tone === "purple"
                    ? "missions-progress-line purple"
                    : "missions-progress-line"
                }
              >
                <i style={{ width: `${item.progress}%` }} />
              </div>
            </div>
          ))}
        </div>

        <div className="missions-upcoming-rewards">
          <h3>
            {text({
              th: "รางวัลที่กำลังจะได้รับ",
              en: "Upcoming Rewards",
            })}
          </h3>

          <div className="missions-reward-grid">
            {upcomingRewards.map((reward) => (
              <article key={reward.id} className="missions-reward-card">
                <div className="missions-reward-icon">{reward.icon}</div>

                <strong>{text(reward.title)}</strong>

                <p>{text(reward.detail)}</p>

                <span>{reward.progressText}</span>

                <div className="missions-progress-line">
                  <i style={{ width: `${reward.progress}%` }} />
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}