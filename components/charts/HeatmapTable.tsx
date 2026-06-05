export function HeatmapTable() { return <div className="heatmap">{Array.from({length:10}).map((_,i)=><div className="heat-cell" key={i}>OK</div>)}</div>; }
