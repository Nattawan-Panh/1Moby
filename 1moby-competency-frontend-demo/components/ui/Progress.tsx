export function Progress({ value }: { value: number }) { return <div className="progress-line"><span style={{ width: `${value}%` }} /></div>; }
