"use client";

import { useFormStatus } from "react-dom";
import { passwordLogin, demoLogin, ssoLogin } from "@/app/login/actions";

type TextFunction = (value: { th: string; en: string }) => string;

export type LoginPersona = { email: string; name: string; label: string };

type LoginFormProps = {
  text: TextFunction;
  error: { th: string; en: string } | null;
  domain: string;
  sso: { microsoft: boolean; google: boolean };
  personas: LoginPersona[];
};

function SubmitButton({ text }: { text: TextFunction }) {
  const { pending } = useFormStatus();
  return (
    <button className="login-submit-button" type="submit" disabled={pending}>
      {pending
        ? text({ th: "กำลังเข้าสู่ระบบ...", en: "Signing in..." })
        : text({ th: "เข้าสู่ระบบ", en: "Sign In" })}
    </button>
  );
}

function MicrosoftIcon() {
  return (
    <span className="login-microsoft-icon">
      <span />
      <span />
      <span />
      <span />
    </span>
  );
}

export default function LoginForm({ text, error, domain, sso, personas }: LoginFormProps) {
  const hasSso = sso.microsoft || sso.google;

  return (
    <div className="login-card">
      <div className="login-card-logo">
        <img src="/images/logo-1moby-blue.png" alt="1Moby" />
      </div>

      <div className="login-card-header">
        <h2>{text({ th: "เข้าสู่ระบบ", en: "Sign in to your account" })}</h2>
        <p>
          {text({
            th: `กรุณากรอกอีเมลองค์กร (@${domain}) และรหัสผ่านเพื่อเข้าสู่ระบบ`,
            en: `Please enter your corporate email (@${domain}) and password to continue.`,
          })}
        </p>
      </div>

      <form className="login-form" action={passwordLogin}>
        <div className="login-field">
          <label htmlFor="email">{text({ th: "อีเมล", en: "Email" })}</label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder={`name@${domain}`}
          />
        </div>

        <div className="login-field">
          <div className="login-label-row">
            <label htmlFor="password">{text({ th: "รหัสผ่าน", en: "Password" })}</label>
          </div>
          <input
            id="password"
            name="password"
            type="password"
            required
            autoComplete="current-password"
            placeholder={text({ th: "กรอกรหัสผ่าน", en: "Enter password" })}
          />
          <a href="mailto:it-support@1moby.co.th?subject=Reset%20password" className="login-forgot-link">
            {text({ th: "ลืมรหัสผ่าน?", en: "Forgot password?" })}
          </a>
        </div>

        {error ? <p className="login-error-message">{text(error)}</p> : null}

        <SubmitButton text={text} />
      </form>

      {hasSso ? (
        <>
          <div className="login-divider">
            <span />
            <p>{text({ th: "หรือเข้าสู่ระบบด้วย", en: "or continue with" })}</p>
            <span />
          </div>

          <form action={ssoLogin} className="login-sso-list">
            {sso.microsoft ? (
              <button className="login-microsoft-button" type="submit" name="provider" value="microsoft-entra-id">
                <MicrosoftIcon />
                {text({ th: "เข้าสู่ระบบด้วย Microsoft", en: "Sign in with Microsoft" })}
              </button>
            ) : null}
            {sso.google ? (
              <button className="login-microsoft-button" type="submit" name="provider" value="google">
                <b className="login-google-icon">G</b>
                {text({ th: "เข้าสู่ระบบด้วย Google", en: "Sign in with Google" })}
              </button>
            ) : null}
          </form>
        </>
      ) : null}

      {personas.length ? (
        <>
          <div className="login-divider">
            <span />
            <p>{text({ th: "โหมดเดโม — เลือกผู้ใช้", en: "Demo mode — sign in as" })}</p>
            <span />
          </div>
          <div className="login-persona-list">
            {personas.map((p) => (
              <form action={demoLogin} key={p.email}>
                <input type="hidden" name="email" value={p.email} />
                <button type="submit" className="login-persona-button">
                  <b>{p.name}</b>
                  <span>{p.label}</span>
                </button>
              </form>
            ))}
          </div>
        </>
      ) : null}

      <p className="login-support-text">
        {text({ th: "พบปัญหาในการเข้าสู่ระบบ?", en: "Having trouble signing in?" })}{" "}
        <a href="mailto:it-support@1moby.co.th">{text({ th: "ติดต่อ IT Support", en: "Contact IT Support" })}</a>
      </p>
    </div>
  );
}
