"use client";

import { Suspense } from "react";
import LessonPlayerContent from "./LessonPlayerContent";
import { useLanguage } from "@/providers/LanguageProvider";

export default function LessonPlayerPage() {
  const { text } = useLanguage();
  return (
    <Suspense
      fallback={
        <div
          style={{
            padding: "40px",
            textAlign: "center",
          }}
        >
          {text({ th: "กำลังโหลดบทเรียน...", en: "Loading lesson..." })}
        </div>
      }
    >
      <LessonPlayerContent />
    </Suspense>
  );
}