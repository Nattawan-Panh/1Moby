import { redirect } from "next/navigation";
export default async function History({ searchParams }: { searchParams: Promise<Record<string, string>> }) {
  const sp = new URLSearchParams(await searchParams);
  sp.set("tab", "history");
  redirect(`/me/rewards?${sp}`);
}
