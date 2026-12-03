import EditCompetency from "../[id]/page";
export default function NewCompetency() {
  return <EditCompetency params={Promise.resolve({ id: "new" })} />;
}
