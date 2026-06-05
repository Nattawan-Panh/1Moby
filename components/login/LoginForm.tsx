"use client";

import Link from "next/link";
import type { FormEvent } from "react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  authenticateUser,
  getDashboardPathByRole,
  saveCurrentUser,
} from "@/lib/auth";

type TextFunction = (value: { th: string; en: string }) => string;

type LoginFormProps = {
  text: TextFunction;
};

export default function LoginForm({ text }: LoginFormProps) {
  const router = useRouter();
  const [errorMessage, setErrorMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setErrorMessage("");
    setIsSubmitting(true);

    const formData = new FormData(event.currentTarget);
    const email = String(formData.get("email") || "").trim().toLowerCase();
    const password = String(formData.get("password") || "");

    const user = authenticateUser(email, password);

    if (!user) {
      setIsSubmitting(false);
      setErrorMessage(
        text({
          th: "อีเมลหรือรหัสผ่านไม่ถูกต้อง กรุณาลองใหม่อีกครั้ง",
          en: "Invalid email or password. Please try again.",
        })
      );
      return;
    }

    saveCurrentUser(user);

    const dashboardPath = getDashboardPathByRole(user.role);
    router.push(dashboardPath);
  }

  function handleMicrosoftSignIn() {
    /*
      สำหรับ Demo:
      จำลอง Microsoft SSO เป็น employee@1moby.com

      สำหรับระบบจริง:
      ให้เปลี่ยนเป็น Microsoft SSO flow แล้วให้ Backend ตรวจสอบว่า user นี้มี role อะไร
      จากนั้นค่อย redirect ตาม role ที่ Admin กำหนดไว้
    */
    const user = authenticateUser("employee@1moby.com", "em.password");

    if (!user) {
      setErrorMessage(
        text({
          th: "ไม่สามารถเข้าสู่ระบบด้วย Microsoft ได้",
          en: "Unable to sign in with Microsoft.",
        })
      );
      return;
    }

    saveCurrentUser(user);

    const dashboardPath = getDashboardPathByRole(user.role);
    router.push(dashboardPath);
  }

  return (
    <div className="login-card">
      <div className="login-card-logo">
        <img src="/images/logo-1moby-blue.png" alt="1Moby" />
      </div>

      <div className="login-card-header">
        <h2>
          {text({
            th: "เข้าสู่ระบบ",
            en: "Sign in to your account",
          })}
        </h2>

        <p>
          {text({
            th: "กรุณากรอกอีเมลองค์กรและรหัสผ่านเพื่อเข้าสู่ระบบ",
            en: "Please enter your corporate email and password to continue.",
          })}
        </p>
      </div>

      <form className="login-form" onSubmit={handleSubmit}>
        <div className="login-field">
          <label htmlFor="email">
            {text({
              th: "อีเมล",
              en: "Email",
            })}
          </label>

          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder={text({
              th: "กรอกอีเมลล์",
              en: "Enter Email",
            })}
            defaultValue=""
          />
        </div>

        <div className="login-field">
          <div className="login-label-row">
            <label htmlFor="password">
              {text({
                th: "รหัสผ่าน",
                en: "Password",
              })}
            </label>
          </div>

          <input
            id="password"
            name="password"
            type="password"
            autoComplete="current-password"
            placeholder={text({
              th: "กรอกรหัสผ่าน",
              en: "Enter password",
            })}
            defaultValue=""
          />

          <Link href="/forgot-password" className="login-forgot-link">
            {text({
              th: "ลืมรหัสผ่าน?",
              en: "Forgot password?",
            })}
          </Link>
        </div>

        {errorMessage ? (
          <p className="login-error-message">{errorMessage}</p>
        ) : null}

        <button className="login-submit-button" type="submit" disabled={isSubmitting}>
          {isSubmitting
            ? text({
                th: "กำลังเข้าสู่ระบบ...",
                en: "Signing in...",
              })
            : text({
                th: "เข้าสู่ระบบ",
                en: "Sign In",
              })}
        </button>
      </form>

      <div className="login-divider">
        <span />
        <p>
          {text({
            th: "หรือเข้าสู่ระบบด้วย",
            en: "or continue with",
          })}
        </p>
        <span />
      </div>

      <button
        className="login-microsoft-button"
        type="button"
        onClick={handleMicrosoftSignIn}
      >
        <span className="login-microsoft-icon">
          <span />
          <span />
          <span />
          <span />
        </span>

        {text({
          th: "เข้าสู่ระบบด้วย Microsoft",
          en: "Sign in with Microsoft",
        })}
      </button>

      <p className="login-support-text">
        {text({
          th: "พบปัญหาในการเข้าสู่ระบบ?",
          en: "Having trouble signing in?",
        })}{" "}

        <Link href="/contact-it-support">
          {text({
            th: "ติดต่อ IT Support",
            en: "Contact IT Support",
          })}
        </Link>
      </p>
    </div>
  );
}