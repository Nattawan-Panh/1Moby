export function Breadcrumbs({ items }: { items: string[] }) {
  return <div className="breadcrumbs">{items.map((item, index) => <span key={`${item}-${index}`}>{index ? "/ " : ""}{item}</span>)}</div>;
}
