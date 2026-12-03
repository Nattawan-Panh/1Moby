import { desc, eq } from "drizzle-orm";
import { db, schema } from "@/db";
import { requireUser } from "@/lib/session";
import { pointBalance, expiringSoon } from "@/lib/services/gamification";
import PointTransactionHistoryPage, { type PointTransaction } from "@/components/v1/nested/PointHistory";

const SOURCE: Record<string, { th: string; en: string }> = {
  QUIZ: { th: "Quiz ในบทเรียน", en: "In-lesson quiz" },
  POSTTEST: { th: "สอบผ่าน Post-test", en: "Passed post-test" },
  COURSE: { th: "เรียนจบคอร์ส", en: "Course completed" },
  IDP: { th: "ปิดเป้าหมาย IDP", en: "IDP goal closed" },
  MISSION: { th: "ภารกิจสำเร็จ", en: "Mission completed" },
  REDEEM: { th: "แลกรางวัล", en: "Reward redemption" },
  REFUND: { th: "คืนแต้ม", en: "Points refunded" },
  EXPIRE: { th: "แต้มหมดอายุ", en: "Points expired" },
  ADJUST: { th: "ปรับปรุงแต้มโดย Admin", en: "Adjusted by admin" },
};

export default async function PointHistory() {
  const user = await requireUser();
  const tx = await db.query.pointTransactions.findMany({ where: eq(schema.pointTransactions.userId, user.id), orderBy: [desc(schema.pointTransactions.createdAt)] });
  const transactions: PointTransaction[] = tx.map((x) => ({
    id: x.id,
    title: x.reason,
    description: `${(SOURCE[x.sourceType] ?? { en: x.sourceType }).en}${x.amount > 0 && x.expiresAt ? ` · exp ${x.expiresAt.toISOString().slice(0, 10)}` : ""}`,
    points: x.amount,
    type: x.sourceType === "REDEEM" ? "Redeemed" : x.amount > 0 && x.sourceType !== "REFUND" && x.sourceType !== "ADJUST" ? "Earned" : "Adjusted",
    date: x.createdAt.toISOString(),
  }));
  return (
    <PointTransactionHistoryPage
      transactions={transactions}
      totals={{
        available: await pointBalance(user.id),
        earned: tx.filter((x) => x.amount > 0 && x.sourceType !== "REFUND").reduce((a, x) => a + x.amount, 0),
        spent: Math.max(0, -tx.filter((x) => x.sourceType === "REDEEM").reduce((a, x) => a + x.amount, 0)),
        expiring: await expiringSoon(user.id, 60),
      }}
    />
  );
}
