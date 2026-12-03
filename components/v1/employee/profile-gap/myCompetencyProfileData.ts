import type { CompetencyGapRow, CompetencyProfileKpi, DevelopmentFocus } from "./myCompetencyProfileTypes";

export const competencyProfileKpis: CompetencyProfileKpi[] = [
  {
    label: { th: "คะแนนสมรรถนะ", en: "Competency Score" },
    value: "3.00",
    suffix: "/ 4.00",
    detail: { th: "คะแนนเฉลี่ยจากรอบประเมินล่าสุด", en: "Average score from latest assessment" },
    progress: 78,
    icon: "◎",
    tone: "blue",
  },
  {
    label: { th: "สมรรถนะทั้งหมด", en: "All Competencies" },
    value: "12",
    detail: { th: "Core, Managerial และ Functional", en: "Core, Managerial, and Functional" },
    progress: 100,
    icon: "👥",
    tone: "blue",
  },
  {
    label: { th: "Development Areas", en: "Development Areas" },
    value: "4",
    detail: { th: "รายการที่ควรพัฒนาต่อ", en: "Competencies to improve" },
    progress: 64,
    icon: "↗",
    tone: "orange",
  },
  {
    label: { th: "Active IDP", en: "Active IDP" },
    value: "3",
    suffix: "activities",
    detail: { th: "กิจกรรมพัฒนาที่กำลังดำเนินการ", en: "Development activities in progress" },
    progress: 58,
    icon: "▯",
    tone: "green",
  },
];

export const competencyGapRows: CompetencyGapRow[] = [
  {
    competency: { th: "Create Impact", en: "Create Impact" },
    type: { th: "Core", en: "Core" },
    expectedLevel: 3,
    actualScore: 2,
    gapScore: 1,
    priority: "Medium",
  },
  {
    competency: { th: "Take Ownership", en: "Take Ownership" },
    type: { th: "Core", en: "Core" },
    expectedLevel: 3,
    actualScore: 3,
    gapScore: 0,
    priority: "No Gap",
  },
  {
    competency: { th: "Adaptive", en: "Adaptive" },
    type: { th: "Core", en: "Core" },
    expectedLevel: 3,
    actualScore: 3,
    gapScore: 0,
    priority: "No Gap",
  },
  {
    competency: { th: "Collaboration", en: "Collaboration" },
    type: { th: "Core", en: "Core" },
    expectedLevel: 4,
    actualScore: 4,
    gapScore: 0,
    priority: "No Gap",
  },
  {
    competency: { th: "Technical Skill", en: "Technical Skill" },
    type: { th: "Functional", en: "Functional" },
    expectedLevel: 4,
    actualScore: 2,
    gapScore: 2,
    priority: "High",
  },
  {
    competency: { th: "Communication", en: "Communication" },
    type: { th: "Functional", en: "Functional" },
    expectedLevel: 3,
    actualScore: 3,
    gapScore: 0,
    priority: "No Gap",
  },
  {
    competency: { th: "Quality Delivery", en: "Quality Delivery" },
    type: { th: "Functional", en: "Functional" },
    expectedLevel: 3,
    actualScore: 2,
    gapScore: 1,
    priority: "Medium",
  },
  {
    competency: { th: "Problem Solving", en: "Problem Solving" },
    type: { th: "Functional", en: "Functional" },
    expectedLevel: 4,
    actualScore: 2,
    gapScore: 2,
    priority: "High",
  },
];

export const strengths = [
  { th: "Collaboration", en: "Collaboration" },
  { th: "Take Ownership", en: "Take Ownership" },
  { th: "Communication", en: "Communication" },
];

export const developmentAreas = [
  { th: "Technical Skill", en: "Technical Skill" },
  { th: "Problem Solving", en: "Problem Solving" },
  { th: "Quality Delivery", en: "Quality Delivery" },
  { th: "Create Impact", en: "Create Impact" },
];

export const recommendedDevelopmentFocus: DevelopmentFocus[] = [
  {
    title: { th: "Online Course", en: "Online Course" },
    description: { th: "เรียนรู้พื้นฐานและแนวทางปฏิบัติที่เกี่ยวข้อง", en: "Build knowledge and skills through structured lessons" },
    icon: "🎓",
  },
  {
    title: { th: "Coaching", en: "Coaching" },
    description: { th: "รับคำแนะนำจากหัวหน้างานหรือผู้เชี่ยวชาญ", en: "Get guidance from manager or expert" },
    icon: "💬",
  },
  {
    title: { th: "OJT", en: "OJT" },
    description: { th: "ฝึกปฏิบัติจากงานจริงและโปรเจกต์จริง", en: "Apply and practice in real work" },
    icon: "🧩",
  },
  {
    title: { th: "Self Learning", en: "Self Learning" },
    description: { th: "เรียนรู้ด้วยตนเองจากแหล่งความรู้ที่แนะนำ", en: "Learn at your own pace" },
    icon: "📗",
  },
  {
    title: { th: "Mentoring", en: "Mentoring" },
    description: { th: "เรียนรู้จากพี่เลี้ยงหรือผู้มีประสบการณ์", en: "Learn from experienced mentor" },
    icon: "🤝",
  },
];
