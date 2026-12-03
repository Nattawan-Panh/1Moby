import type { Lang } from "@/lib/session";
import { RATING_SCALE } from "@/lib/constants";
import { GroupTag } from "./ui";

type Indicator = { score: number; subCompetency: string | null; levelDescription: string; behaviors: string };
type Comp = { id: string; nameEn: string; nameTh: string; definition: string; group: string; indicators: Indicator[] };

export function RatingInput({ name, value, lang, disabled, compact }: { name: string; value: number | null | undefined; lang: Lang; disabled?: boolean; compact?: boolean }) {
  return (
    <div className={`rating ${compact ? "compact" : ""}`}>
      {[...RATING_SCALE].reverse().map((r) => (
        <label key={r.score} style={disabled ? { pointerEvents: "none", opacity: value === r.score ? 1 : 0.55 } : undefined}>
          <input type="radio" name={name} value={r.score} defaultChecked={value === r.score} disabled={disabled} />
          <b>{r.score}</b>
          {!compact && <span>{lang === "th" ? r.th : r.en}</span>}
        </label>
      ))}
    </div>
  );
}

export function CompetencyHeader({ comp, lang, expected }: { comp: Comp; lang: Lang; expected?: number }) {
  return (
    <div className="row between" style={{ alignItems: "flex-start" }}>
      <div>
        <div className="row"><GroupTag group={comp.group} /><h3 style={{ fontSize: 16, fontWeight: 800 }}>{comp.nameEn}</h3>{lang === "th" && comp.nameTh !== comp.nameEn && <span className="muted small">({comp.nameTh})</span>}</div>
        <p className="muted small mt8">{comp.definition}</p>
      </div>
      {expected !== undefined && <span className="pill nowrap">Expected: {expected}</span>}
    </div>
  );
}

export function IndicatorDetails({ comp, lang }: { comp: Comp; lang: Lang }) {
  const subs = [...new Set(comp.indicators.map((i) => i.subCompetency ?? ""))];
  return (
    <details className="bi">
      <summary>{lang === "th" ? "ดูพฤติกรรมชี้วัด (Behavioral Indicators)" : "View Behavioral Indicators"}</summary>
      {subs.map((s) => (
        <div key={s}>
          {s && <div className="small bold mt12">{s}</div>}
          <div className="bi-grid">
            {[4, 3, 2, 1].map((score) => {
              const ind = comp.indicators.find((i) => i.score === score && (i.subCompetency ?? "") === s);
              return ind ? <div key={score}><b>{score} – {RATING_SCALE.find((r) => r.score === score)?.en}</b>{ind.levelDescription}</div> : null;
            })}
          </div>
        </div>
      ))}
    </details>
  );
}
