import CycleDetail from "../[id]/page";
export default function NewCycle() {
  return <CycleDetail params={Promise.resolve({ id: "new" })} searchParams={Promise.resolve({})} />;
}
