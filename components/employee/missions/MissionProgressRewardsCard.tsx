type LocalizedText = {
  th: string;
  en: string;
};

type TextFunction = (value: LocalizedText | string) => string;

type MissionProgressRewardsCardProps = {
  text: TextFunction;
};

const progressOverview = [
  {
    id: "daily-progress",
    title: {
      th: "ภารกิจประจำวัน",
      en: "Daily Missions",
    },
    detail: {
      th: "สำเร็จแล้ว 2 จาก 3 ภารกิจ",
      en: "2 of 3 completed",
    },
    value: "67%",
    progress: 67,
    tone: "blue",
  },
  {
    id: "weekly-progress",
    title: {
      th: "ภารกิจประจำสัปดาห์",
      en: "Weekly Missions",
    },
    detail: {
      th: "สำเร็จแล้ว 1 จาก 2 ภารกิจ",
      en: "1 of 2 completed",
    },
    value: "50%",
    progress: 50,
    tone: "purple",
  },
];

const upcomingRewards = [
  {
    id: "points-milestone",
    icon: "⭐",
    title: {
      th: "500 pts Milestone",
      en: "500 pts Milestone",
    },
    detail: {
      th: "รางวัลคะแนนสะสม",
      en: "Points Milestone",
    },
    progressText: "450 / 500 pts",
    progress: 90,
  },
  {
    id: "streak-badge",
    icon: "🛡️",
    title: {
      th: "3-Day Streak",
      en: "3-Day Streak",
    },
    detail: {
      th: "Badge",
      en: "Badge",
    },
    progressText: "7 / 3 days",
    progress: 100,
  },
  {
    id: "weekly-achiever",
    icon: "🏆",
    title: {
      th: "Weekly Achiever",
      en: "Weekly Achiever",
    },
    detail: {
      th: "Badge",
      en: "Badge",
    },
    progressText: "1 / 2 completed",
    progress: 50,
  },
];

export default function MissionProgressRewardsCard({
  text,
}: MissionProgressRewardsCardProps) {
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