import { redirect } from "next/navigation";
import { eq } from "drizzle-orm";
import { providerIds } from "@/auth";
import { db, schema } from "@/db";
import { currentUser } from "@/lib/session";
import { ALLOWED_DOMAIN, levelLabel } from "@/lib/constants";
import LoginPage from "@/components/v1/login/LoginPage";
import type { LoginPersona } from "@/components/v1/login/LoginForm";

const ERRORS: Record<string, { th: string; en: string }> = {
  domain: { th: `ใช้ได้เฉพาะอีเมล @${ALLOWED_DOMAIN} เท่านั้น`, en: `Only @${ALLOWED_DOMAIN} accounts are allowed` },
  not_registered: { th: "ไม่พบบัญชีนี้ในระบบ กรุณาติดต่อ HR/Admin", en: "This account is not registered. Please contact HR/Admin" },
  invalid: { th: "อีเมลหรือรหัสผ่านไม่ถูกต้อง กรุณาลองใหม่อีกครั้ง", en: "Invalid email or password. Please try again." },
  AccessDenied: { th: "ไม่มีสิทธิ์เข้าใช้งาน", en: "Access denied" },
  OAuthSignin: { th: "เชื่อมต่อ SSO ไม่สำเร็จ กรุณาลองใหม่หรือติดต่อ IT", en: "Could not start SSO sign-in. Try again or contact IT." },
  OAuthCallbackError: { th: "SSO ส่งข้อมูลกลับมาไม่ถูกต้อง กรุณาลองใหม่หรือติดต่อ IT", en: "SSO sign-in failed. Try again or contact IT." },
  OAuthAccountNotLinked: { th: "บัญชีนี้ผูกกับวิธีเข้าสู่ระบบอื่นแล้ว", en: "This account is linked to another sign-in method." },
  Configuration: { th: "ระบบเข้าสู่ระบบตั้งค่าไม่ครบ กรุณาติดต่อผู้ดูแลระบบ", en: "Sign-in is not configured correctly. Please contact the administrator." },
};

export default async function Login({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  if (await currentUser()) redirect("/");
  const { error } = await searchParams;

  let personas: LoginPersona[] = [];
  if (providerIds.demo) {
    const emp = await db.query.users.findFirst({ where: eq(schema.users.employeeCode, "8542") });
    const mgr = await db.query.users.findFirst({ where: eq(schema.users.employeeCode, "8539") });
    const adm = await db.query.users.findFirst({ where: eq(schema.users.role, "ADMIN") });
    personas = [
      emp && { email: emp.email, name: `${emp.firstName} ${emp.lastName[0]}.`, label: `Employee · ${levelLabel(emp.level)}` },
      mgr && { email: mgr.email, name: `${mgr.firstName} ${mgr.lastName[0]}.`, label: "Manager" },
      adm && { email: adm.email, name: "HR Admin", label: "Admin" },
    ].filter(Boolean) as LoginPersona[];
  }

  return (
    <LoginPage
      error={error ? ERRORS[error] ?? ERRORS.invalid : null}
      domain={ALLOWED_DOMAIN}
      sso={{ microsoft: !!providerIds.microsoft, google: !!providerIds.google }}
      personas={personas}
    />
  );
}
