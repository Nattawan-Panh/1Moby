import type { TextFunction } from "./myCompetencyProfileTypes";

type GapSummaryCardProps = {
  text: TextFunction;
};

export default function GapSummaryCard({ text }: GapSummaryCardProps) {
  return (
    <section className="card competency-profile-card competency-summary-card">
      <div className="competency-profile-card-header">
        <h2>🎯 {text({ th: "Gap Summary", en: "Gap Summary" })}</h2>
      </div>

      <p>
        {text({
          th: "คุณมี 4 Development Areas โดยมี 2 รายการที่เป็น High Priority Gap และควรได้รับการพัฒนาเป็นลำดับแรก",
          en: "You have 4 development areas with 2 high-priority gaps that need attention.",
        })}
      </p>

      <p>
        {text({ th: "ควรโฟกัสที่", en: "Focus on improving" })}{" "}
        <strong>Technical Skill</strong> {text({ th: "และ", en: "and" })}{" "}
        <strong>Problem Solving</strong>{" "}
        {text({
          th: "ก่อน จากนั้นจึงพัฒนา Create Impact และ Quality Delivery ต่อไป",
          en: "first, followed by Create Impact and Quality Delivery.",
        })}
      </p>
    </section>
  );
}
