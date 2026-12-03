import { redirect } from "next/navigation";
import { eq } from "drizzle-orm";
import { CircleCheck, CalendarCheck, Users, Mail, Lock } from "lucide-react";
import { providerIds } from "@/auth";
import { db, schema } from "@/db";
import { currentUser, getLang } from "@/lib/session";
import { tr } from "@/lib/i18n";
import { Submit, LangToggle } from "@/components/client";
import { ALLOWED_DOMAIN, levelLabel } from "@/lib/constants";
import { passwordLogin, demoLogin, ssoLogin } from "./actions";

const ERRORS: Record<string, [string, string]> = {
  domain: [`ใช้ได้เฉพาะอีเมล @${ALLOWED_DOMAIN} เท่านั้น`, `Only @${ALLOWED_DOMAIN} accounts are allowed`],
  not_registered: ["ไม่พบบัญชีนี้ในระบบ กรุณาติดต่อ HR/Admin", "This account is not registered. Please contact HR/Admin"],
  invalid: ["อีเมลหรือรหัสผ่านไม่ถูกต้อง", "Invalid e-mail or password"],
  AccessDenied: ["ไม่มีสิทธิ์เข้าใช้งาน", "Access denied"],
};

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  if (await currentUser()) redirect("/");
  const lang = await getLang();
  const t = tr(lang);
  const { error } = await searchParams;
  const err = error ? ERRORS[error] ?? ERRORS.invalid : null;

  let personas: { email: string; name: string; label: string }[] = [];
  if (providerIds.demo) {
    const pick = async (where: Parameters<typeof db.query.users.findFirst>[0]) => db.query.users.findFirst(where);
    const emp = await pick({ where: eq(schema.users.employeeCode, "8542") });
    const mgr = await pick({ where: eq(schema.users.employeeCode, "8539") });
    const adm = await pick({ where: eq(schema.users.role, "ADMIN") });
    personas = [
      emp && { email: emp.email, name: `${emp.firstName} ${emp.lastName[0]}.`, label: `Employee · ${levelLabel(emp.level)}` },
      mgr && { email: mgr.email, name: `${mgr.firstName} ${mgr.lastName[0]}.`, label: "Manager" },
      adm && { email: adm.email, name: "HR Admin", label: "Admin" },
    ].filter(Boolean) as typeof personas;
  }

  return (
    <div className="login">
      <div className="login-left">
        <img src="/logo-1moby-white.png" alt="1MOBY" style={{ width: 220 }} />
        <h1>Welcome to 1Moby</h1>
        <p style={{ fontSize: 18, opacity: 0.85 }}>Competency Assessment &<br />LMS Engagement System</p>
        <div className="sep" />
        <p style={{ opacity: 0.8 }}>Empower people. Develop skills.<br />Drive growth together.</p>
        <div className="stack" style={{ marginTop: 12 }}>
          {[
            [CircleCheck, "Assess Competency", "ประเมินศักยภาพอย่างเป็นระบบ"],
            [CalendarCheck, "Plan Development", "วางแผนพัฒนารายบุคคล (IDP)"],
            [Users, "Grow Together", "เรียนรู้ พัฒนา และเติบโตไปด้วยกัน"],
          ].map(([Icon, a, b]) => {
            const I = Icon as typeof Users;
            return (
              <div className="login-feature" key={a as string}>
                <span className="icon-tile"><I /></span>
                <div><b style={{ fontSize: 16 }}>{a as string}</b><div className="small" style={{ opacity: 0.75 }}>{b as string}</div></div>
              </div>
            );
          })}
        </div>
        <p className="small" style={{ marginTop: "auto", opacity: 0.6 }}>© {new Date().getFullYear()} 1Moby Co., Ltd.</p>
      </div>
      <div className="login-right">
        <div className="login-card">
          <div className="row between">
            <img src="/logo-1moby-blue.png" alt="1MOBY" style={{ width: 150, margin: "-14px 0 -14px -14px" }} />
            <LangToggle lang={lang} />
          </div>
          <h2>{t("เข้าสู่ระบบ", "Sign in to your account")}</h2>
          <p className="center muted small" style={{ marginBottom: 18 }}>{t(`ใช้อีเมลบริษัท @${ALLOWED_DOMAIN}`, `Use your company e-mail @${ALLOWED_DOMAIN}`)}</p>
          {err && <div className="alert alert-error" style={{ marginBottom: 12 }}>{t(err[0], err[1])}</div>}

          {(providerIds.microsoft || providerIds.google) && (
            <form action={ssoLogin} className="stack" style={{ gap: 8 }}>
              {providerIds.microsoft && (
                <Submit name="provider" value="microsoft-entra-id" className="btn btn-outline btn-block">
                  <svg width="16" height="16" viewBox="0 0 21 21"><rect width="10" height="10" fill="#F25022" /><rect x="11" width="10" height="10" fill="#7FBA00" /><rect y="11" width="10" height="10" fill="#00A4EF" /><rect x="11" y="11" width="10" height="10" fill="#FFB900" /></svg>
                  {t("เข้าสู่ระบบด้วย Microsoft", "Sign in with Microsoft")}
                </Submit>
              )}
              {providerIds.google && (
                <Submit name="provider" value="google" className="btn btn-outline btn-block">G&nbsp; {t("เข้าสู่ระบบด้วย Google", "Sign in with Google")}</Submit>
              )}
            </form>
          )}
          {(providerIds.microsoft || providerIds.google) && <div className="or">{t("หรือใช้อีเมลและรหัสผ่าน", "or continue with e-mail")}</div>}

          <form action={passwordLogin} className="form">
            <div className="field">
              <label>{t("อีเมล", "Email Address")}</label>
              <div className="row" style={{ position: "relative" }}>
                <Mail size={16} style={{ position: "absolute", left: 12, color: "#9aa3b2" }} />
                <input className="input" name="email" type="email" required placeholder={`name@${ALLOWED_DOMAIN}`} style={{ paddingLeft: 36 }} />
              </div>
            </div>
            <div className="field">
              <label>{t("รหัสผ่าน", "Password")}</label>
              <div className="row" style={{ position: "relative" }}>
                <Lock size={16} style={{ position: "absolute", left: 12, color: "#9aa3b2" }} />
                <input className="input" name="password" type="password" required placeholder={t("กรอกรหัสผ่าน", "Enter your password")} style={{ paddingLeft: 36 }} />
              </div>
            </div>
            <Submit className="btn btn-primary btn-block" pendingText={t("กำลังเข้าสู่ระบบ…", "Signing in…")}>{t("เข้าสู่ระบบ", "Sign In")}</Submit>
          </form>

          {personas.length > 0 && (
            <>
              <div className="or">{t("โหมดเดโม — เลือกผู้ใช้", "Demo mode — sign in as")}</div>
              <div className="persona">
                {personas.map((p) => (
                  <form action={demoLogin} key={p.email}>
                    <input type="hidden" name="email" value={p.email} />
                    <button type="submit" style={{ width: "100%" }}><b>{p.name}</b><span className="muted">{p.label}</span></button>
                  </form>
                ))}
              </div>
            </>
          )}
          <p className="center small muted mt16">{t("ต้องการความช่วยเหลือ?", "Need help?")} <a className="link" href="mailto:it-support@1moby.co.th">{t("ติดต่อ IT Support", "Contact IT Support")}</a></p>
        </div>
      </div>
    </div>
  );
}
