"use client";

import { useMemo, useState } from "react";
import { useLanguage } from "@/components/v1/providers";
import CourseGrid from "./CourseGrid";
import LearningKpiCards from "./LearningKpiCards";
import LearningPathCard from "./LearningPathCard";
import LearningSummaryPanel from "./LearningSummaryPanel";
import LearningTabs from "./LearningTabs";
import UpcomingLearningPanel from "./UpcomingLearningPanel";
import RecommendedFocusPanel from "./RecommendedFocusPanel";
import CertificatesPanel from "./CertificatesPanel";
import type { LearningTab } from "./myLearningTypes";
import { useV1Data, type V1Any } from "@/components/v1/data";

export default function MyLearningPage() {
  const { text } = useLanguage();
  const { initialTab } = useV1Data<V1Any>();
  const [activeTab, setActiveTab] = useState<LearningTab>((initialTab as LearningTab) ?? "my-courses");

  const showPath = activeTab === "path";

  const tabDescription = useMemo(() => {
    if (activeTab === "my-courses") {
      return text({ th: "คอร์ส Learning ที่คุณได้รับมอบหมายหรือกำลังเรียน", en: "Your assigned and active learning courses." });
    }

    if (activeTab === "recommended") {
      return text({ th: "คอร์ส Learning ที่แนะนำจาก Gap และ IDP ของคุณ", en: "Learning courses recommended from your gaps and IDP." });
    }

    if (activeTab === "catalog") {
      return text({ th: "รายการคอร์ส Learning สำหรับดูรายละเอียดหรือขอลงเรียน", en: "Learning course catalog for details or enrollment." });
    }

    return text({ th: "เส้นทาง Learning ที่ช่วยพัฒนาทักษะตามลำดับ", en: "Learning path that develops skills step by step." });
  }, [activeTab, text]);

  return (
    <div className="my-learning-page">
      <LearningKpiCards text={text} />

      <div className="my-learning-layout">
        <main className="my-learning-main">
          <section className="card my-learning-content-card">
            <LearningTabs activeTab={activeTab} onChange={setActiveTab} text={text} />

            <div className="my-learning-section-header">
              <div>
                <h2>
                  {activeTab === "path"
                    ? text({ th: "Learning Path", en: "Learning Path" })
                    : text({ th: "คอร์ส Learning", en: "Learning Courses" })}
                </h2>
                <p>{tabDescription}</p>
              </div>
            </div>

            {showPath ? <LearningPathCard text={text} /> : <CourseGrid activeTab={activeTab} text={text} />}
          </section>

          {!showPath ? <LearningPathCard text={text} /> : null}
        </main>

        <aside className="my-learning-side">
          <LearningSummaryPanel text={text} />
          <UpcomingLearningPanel text={text} />
          <RecommendedFocusPanel text={text} />
          <CertificatesPanel text={text} />
        </aside>
      </div>
    </div>
  );
}
