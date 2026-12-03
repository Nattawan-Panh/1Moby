import type { LearningTab, TextFunction } from "./myLearningTypes";

type LearningTabsProps = {
  activeTab: LearningTab;
  onChange: (tab: LearningTab) => void;
  text: TextFunction;
};

const tabs: Array<{ id: LearningTab; label: { th: string; en: string } }> = [
  { id: "my-courses", label: { th: "คอร์สของฉัน", en: "My Courses" } },
  { id: "recommended", label: { th: "แนะนำ", en: "Recommended" } },
  { id: "catalog", label: { th: "Course Catalog", en: "Course Catalog" } },
  { id: "path", label: { th: "Learning Path", en: "Learning Path" } },
];

export default function LearningTabs({ activeTab, onChange, text }: LearningTabsProps) {
  return (
    <div className="my-learning-tabs" role="tablist" aria-label="Learning sections">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          className={activeTab === tab.id ? "active" : ""}
          type="button"
          role="tab"
          aria-selected={activeTab === tab.id}
          onClick={() => onChange(tab.id)}
        >
          {text(tab.label)}
        </button>
      ))}
    </div>
  );
}
