"use client";

import { Suspense } from "react";
import PageContent from "./PageContent";
import { useLanguage } from "@/providers/LanguageProvider";

export default function Page() {
  const { text } = useLanguage();
  return (
    <Suspense fallback={<div style={{ padding: 40 }}>{text({ th: "กำลังโหลด...", en: "Loading..." })}</div>}>
      <PageContent />
    </Suspense>
  );
}
