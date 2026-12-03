import { desc, eq } from "drizzle-orm";
import { db, schema } from "@/db";
import { getLang, requireUser } from "@/lib/session";
import { pointBalance, expiringSoon } from "@/lib/services/gamification";
import { missionsFor } from "@/lib/queries";
import { fmtDate } from "@/components/ui";
import PointsBadgesPage, { type PointsBadge } from "@/components/v1/nested/PointsBadges";

const EMOJI: Record<string, string> = { clipboard: "📋", check: "✅", book: "📚", award: "🏆", target: "🎯", zap: "⚡", star: "⭐" };
const TH: Record<string, [string, string]> = {
  SELF_STARTER: ["เริ่มต้นด้วยตัวเอง", "ส่งแบบประเมินตนเองครั้งแรก"],
  ASSESSED: ["ประเมินครบรอบ", "ผ่านการประเมินครบทั้งรอบ"],
  FIRST_COURSE: ["นักเรียนรู้ไว", "เรียนจบคอร์สแรก"],
  FIVE_COURSES: ["ผู้แสวงหาความรู้", "เรียนจบ 5 คอร์ส"],
  GOAL_GETTER: ["พิชิตเป้าหมาย", "ปิดเป้าหมาย IDP สำเร็จ"],
  MISSION_PRO: ["มือโปรภารกิจ", "ทำภารกิจสำเร็จ 10 ครั้ง"],
  PERFECT: ["คะแนนเต็ม", "ตอบ Quiz ถูกทุกข้อ"],
};

export default async function Points() {
  const user = await requireUser();
  const lang = await getLang();
  const balance = await pointBalance(user.id);
  const expiring = await expiringSoon(user.id, 60);
  const tx = await db.query.pointTransactions.findMany({ where: eq(schema.pointTransactions.userId, user.id), orderBy: [desc(schema.pointTransactions.createdAt)] });
  const earned = tx.filter((x) => x.amount > 0 && x.sourceType !== "REFUND").reduce((a, x) => a + x.amount, 0);
  const redeemed = Math.max(0, -tx.filter((x) => x.sourceType === "REDEEM").reduce((a, x) => a + x.amount, 0));
  const all = await db.query.badges.findMany();
  const mine = await db.query.userBadges.findMany({ where: eq(schema.userBadges.userId, user.id) });
  const ms = await missionsFor(user.id);

  const badges: PointsBadge[] = all
    .map((b) => {
      const got = mine.find((m) => m.badgeId === b.id);
      return {
        id: b.id,
        name: b.name,
        nameTh: TH[b.code]?.[0],
        icon: EMOJI[b.icon] ?? "🏅",
        description: b.description,
        descriptionTh: TH[b.code]?.[1],
        color: `${b.color}22`,
        unlocked: !!got,
        awardedOn: got ? fmtDate(got.awardedAt, lang) : null,
      };
    })
    .sort((a, b) => Number(b.unlocked) - Number(a.unlocked));

  return (
    <PointsBadgesPage
      badges={badges}
      summary={{ totalXP: earned, balance, redeemed, expiring, missionsDone: ms.filter((m) => m.completed).length, missionsTotal: ms.length }}
    />
  );
}
