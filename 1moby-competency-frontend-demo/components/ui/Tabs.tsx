export function Tabs({ items }: { items: string[] }) { return <div className="btn-row">{items.map((item) => <button className="btn secondary" key={item}>{item}</button>)}</div>; }
