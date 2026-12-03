import { redirect } from "next/navigation";
import { currentUser } from "@/lib/session";

export default async function Home() {
  const u = await currentUser();
  if (!u) redirect("/login");
  redirect(u.role === "ADMIN" ? "/admin/dashboard" : "/me/dashboard");
}
