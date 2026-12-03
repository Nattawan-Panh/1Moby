import type { Metadata } from "next";
import { Suspense } from "react";
import "./globals.css";
import "./v1.css";
import "./v1-team.css";
import { cookies } from "next/headers";
import { AppProviders } from "@/components/v1/providers";
import { Flash } from "@/components/client";
import { getLang } from "@/lib/session";

export const metadata: Metadata = {
  title: "1Moby Competency Assessment & LMS Engagement System",
  description: "Competency assessment, IDP and gamified LMS for 1Moby",
  icons: { icon: "/favicon.svg" },
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const lang = await getLang();
  const theme = (await cookies()).get("theme")?.value === "dark" ? "dark" : "light";
  return (
    <html lang={lang} data-theme={theme} suppressHydrationWarning>
      <body>
        <AppProviders lang={lang} theme={theme}>{children}</AppProviders>
        <Suspense><Flash /></Suspense>
      </body>
    </html>
  );
}
