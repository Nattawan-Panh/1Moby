import type { LocalizedText, TextFunction } from "./myIDPTypes";
import { useV1Data, type V1Any } from "@/components/v1/data";

type RecommendedFocusPanelProps = {
  text: TextFunction;
};

export default function RecommendedFocusPanel({ text }: RecommendedFocusPanelProps) {
  const { recommendedFocusText } = useV1Data<V1Any>();
  return (
    <section className="card my-idp-recommended-card">
      <div className="my-idp-side-card-header">
        <h2>✦ {text({ th: "Recommended Focus", en: "Recommended Focus" })}</h2>
      </div>

      <p>
        {text(recommendedFocusText as LocalizedText)}
      </p>

      <div className="my-idp-bot-visual">🤖</div>
    </section>
  );
}
