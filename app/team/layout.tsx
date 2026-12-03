import { AppShell } from "@/components/app-shell";
import { requireRole } from "@/lib/session";
export default async function Layout({ children }: { children: React.ReactNode }) {
  await requireRole("MANAGER", "ADMIN");
  return <AppShell area="me">{children}</AppShell>;
}
