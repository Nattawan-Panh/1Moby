import { requireRole } from "@/lib/session";
import { v1TeamData } from "@/lib/v1team";
import { TeamLearningPage } from "@/components/v1/nested/TeamPages";

export default async function TeamLearning() {
  const me = await requireRole("MANAGER", "ADMIN");
  return <TeamLearningPage data={await v1TeamData(me)} />;
}
