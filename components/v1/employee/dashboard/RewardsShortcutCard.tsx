import Link from "next/link";
import type { TextFunction } from "./dashboardTypes";
import { useV1Data, type V1Bag, type V1Any } from "@/components/v1/data";

type RewardsShortcutCardProps = {
  text: TextFunction;
};

export default function RewardsShortcutCard({ text }: RewardsShortcutCardProps) {
  const { points } = useV1Data<V1Any>();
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
          <strong>{points.balance.toLocaleString()} pts available</strong>
          <p>
            {text({
              th: "แลกรางวัลด้วยคะแนนสะสม",
              en: "Redeem rewards with your points.",
            })}
          </p>
        </div>
      </div>

      <Link className="employee-reward-button" href="/me/rewards">
        {text({ th: "เลือกดูรางวัล", en: "Browse Rewards" })} →
      </Link>
    </section>
  );
}
