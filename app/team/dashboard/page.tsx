import { requireRole } from "@/lib/session";
import { v1TeamData } from "@/lib/v1team";
import { TeamDashboard } from "@/components/v1/nested/TeamDashboard";

export default async function TeamDashboardPage() {
  const me = await requireRole("MANAGER", "ADMIN");
  return <TeamDashboard data={await v1TeamData(me)} />;
}
