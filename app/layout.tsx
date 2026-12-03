import type { Metadata } from "next";
import { Suspense } from "react";
import "./globals.css";
import { Flash } from "@/components/client";
import { getLang } from "@/lib/session";

export const metadata: Metadata = {
  title: "1Moby Competency Assessment & LMS Engagement System",
  description: "Competency assessment, IDP and gamified LMS for 1Moby",
  icons: { icon: "/favicon.svg" },
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const lang = await getLang();
  return (
    <html lang={lang}>
      <body>
        {children}
        <Suspense><Flash /></Suspense>
      </body>
    </html>
  );
}
