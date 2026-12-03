import { requireRole } from "@/lib/session";
import { v1TeamData } from "@/lib/v1team";
import { TeamCompetencyPage } from "@/components/v1/nested/TeamPages";

export default async function TeamCompetency() {
  const me = await requireRole("MANAGER", "ADMIN");
  return <TeamCompetencyPage data={await v1TeamData(me)} />;
}
