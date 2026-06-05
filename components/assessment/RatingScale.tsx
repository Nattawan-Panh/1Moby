export function RatingScale() { return <div className="choice-grid">{[1,2,3,4].map(n=><div className="choice-card" key={n}>{n}</div>)}</div>; }
