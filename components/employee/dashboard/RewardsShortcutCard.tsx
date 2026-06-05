import Link from "next/link";
import type { TextFunction } from "./dashboardTypes";

type RewardsShortcutCardProps = {
  text: TextFunction;
};

export default function RewardsShortcutCard({ text }: RewardsShortcutCardProps) {
  return (
    <section className="employee-reward-card">
      <div className="employee-side-card-header">
        <h2>🎁 {text({ th: "รางวัล", en: "Rewards" })}</h2>
      </div>

      <div className="employee-reward-preview">
        <div className="employee-reward-hero">
          <span>🎁</span>
          <strong>{text({ th: "ของรางวัลพิเศษ", en: "Special Reward" })}</strong>
        </div>

        <div className="employee-reward-content">
          <strong>1,250 pts available</strong>
          <p>
            {text({
              th: "แลกรางวัลด้วยคะแนนสะสม",
              en: "Redeem rewards with your points.",
            })}
          </p>
        </div>
      </div>

      <Link className="employee-reward-button" href="/employee/rewards/catalog">
        {text({ th: "เลือกดูรางวัล", en: "Browse Rewards" })} →
      </Link>
    </section>
  );
}
