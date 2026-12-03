import { useV1Data, type V1Any } from "@/components/v1/data";
import type { TextFunction } from "./myCompetencyProfileTypes";

type GapSummaryCardProps = {
  text: TextFunction;
};

export default function GapSummaryCard({ text }: GapSummaryCardProps) {
  const { gapSummary } = useV1Data<V1Any>();
  const { total, high, focus, next } = gapSummary as { total: number; high: number; focus: string[]; next: string[] };
  const join = (xs: string[], and: string) => (xs.length > 1 ? `${xs.slice(0, -1).join(", ")} ${and} ${xs[xs.length - 1]}` : xs[0] ?? "");

  return (
    <section className="card competency-profile-card competency-summary-card">
      <div className="competency-profile-card-header">
        <h2>🎯 {text({ th: "Gap Summary", en: "Gap Summary" })}</h2>
      </div>

      {total === 0 ? (
        <p>
          {text({
            th: "ไม่มี Gap — ทุกสมรรถนะตรงหรือสูงกว่าระดับที่คาดหวัง",
            en: "No gaps — every competency meets or exceeds the expected level.",
          })}
        </p>
      ) : (
        <>
          <p>
            {text({
              th: `คุณมี ${total} Development Areas โดยมี ${high} รายการที่เป็น High Priority Gap และควรได้รับการพัฒนาเป็นลำดับแรก`,
              en: `You have ${total} development areas with ${high} high-priority gaps that need attention.`,
            })}
          </p>
          <p>
            {text({ th: "ควรโฟกัสที่", en: "Focus on improving" })}{" "}
            <strong>{join(focus, text({ th: "และ", en: "and" }))}</strong>{" "}
            {next.length
              ? text({
                  th: `ก่อน จากนั้นจึงพัฒนา ${join(next, "และ")} ต่อไป`,
                  en: `first, followed by ${join(next, "and")}.`,
                })
              : text({ th: "เป็นลำดับแรก", en: "first." })}
          </p>
        </>
      )}
    </section>
  );
}
