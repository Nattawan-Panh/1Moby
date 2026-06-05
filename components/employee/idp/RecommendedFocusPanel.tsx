import type { TextFunction } from "./myIDPTypes";

type RecommendedFocusPanelProps = {
  text: TextFunction;
};

export default function RecommendedFocusPanel({ text }: RecommendedFocusPanelProps) {
  return (
    <section className="card my-idp-recommended-card">
      <div className="my-idp-side-card-header">
        <h2>✦ {text({ th: "Recommended Focus", en: "Recommended Focus" })}</h2>
      </div>

      <p>
        {text({
          th: "Focus on improving Technical Design and Leadership skills first because these are the highest priority gaps and directly support your career growth.",
          en: "Focus on improving Technical Design and Leadership skills first because these are the highest priority gaps and directly support your career growth.",
        })}
      </p>

      <div className="my-idp-bot-visual">🤖</div>
    </section>
  );
}
