"use client";

import type { AssessmentTab, TextFunction } from "./myAssessmentTypes";

type AssessmentTabsProps = {
  text: TextFunction;
  activeTab: AssessmentTab;
  onChange: (tab: AssessmentTab) => void;
  counts: Record<AssessmentTab, number>;
};

const tabs: Array<{
  id: AssessmentTab;
  label: {
    th: string;
    en: string;
  };
}> = [
  {
    id: "pending",
    label: {
      th: "Pending",
      en: "Pending",
    },
  },
  {
    id: "completed",
    label: {
      th: "Completed",
      en: "Completed",
    },
  },
  {
    id: "history",
    label: {
      th: "History",
      en: "History",
    },
  },
];

export default function AssessmentTabs({
  text,
  activeTab,
  onChange,
  counts,
}: AssessmentTabsProps) {
  return (
    <div className="my-assessment-tabs" role="tablist" aria-label="Assessment tabs">
      {tabs.map((tab) => {
        const active = activeTab === tab.id;

        return (
          <button
            key={tab.id}
            className={active ? "active" : ""}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(tab.id)}
          >
            <span>{text(tab.label)}</span>
            <b>{counts[tab.id]}</b>
          </button>
        );
      })}
    </div>
  );
}
