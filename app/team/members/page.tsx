import { requireRole } from "@/lib/session";
import { v1TeamData } from "@/lib/v1team";
import { TeamMembersPage } from "@/components/v1/nested/TeamPages";

export default async function TeamMembers() {
  const me = await requireRole("MANAGER", "ADMIN");
  return <TeamMembersPage data={await v1TeamData(me)} />;
}
