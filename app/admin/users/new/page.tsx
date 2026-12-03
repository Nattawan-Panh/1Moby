import EditUser from "../[id]/page";
export default function NewUser() {
  return <EditUser params={Promise.resolve({ id: "new" })} />;
}
