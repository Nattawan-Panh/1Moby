import type {
  AssessmentHistoryItem,
  AssessmentItem,
  CompletedAssessmentItem,
} from "./myAssessmentTypes";

export const currentCycle = {
  title: "Annual Assessment 2026",
  period: "1 Apr 2026 - 31 May 2026",
  timeRemainingDays: 26,
  cycleProgress: 65,
};

export const pendingAssessments: AssessmentItem[] = [
  {
    id: "core-assessment",
    categoryTitle: {
      th: "Core Assessment",
      en: "Core Assessment",
    },
    categoryDescription: {
      th: "Organization core competencies",
      en: "Organization core competencies",
    },
    icon: "◎",
    iconTone: "blue",
    title: {
      th: "Core Assessment",
      en: "Core Assessment",
    },
    description: {
      th: "ประเมิน 4 สมรรถนะหลักขององค์กร",
      en: "Assess 4 core competencies",
    },
    competencyCount: 4,
    competencies: [
      { th: "Create Impact", en: "Create Impact" },
      { th: "Take Ownership", en: "Take Ownership" },
      { th: "Adaptive", en: "Adaptive" },
      { th: "Collaboration", en: "Collaboration" },
    ],
    dueDate: "5 May 2026",
    status: "pending",
    href: "/employee/my-assessment/assessment-form",
  },
  {
    id: "managerial-assessment",
    categoryTitle: {
      th: "Managerial Assessment",
      en: "Managerial Assessment",
    },
    categoryDescription: {
      th: "Management competencies",
      en: "Management competencies",
    },
    icon: "♙",
    iconTone: "purple",
    title: {
      th: "People Assessment",
      en: "People Assessment",
    },
    description: {
      th: "ประเมิน 4 สมรรถนะด้านการบริหารจัดการ",
      en: "Assess 4 managerial competencies",
    },
    competencyCount: 4,
    competencies: [
      { th: "Process", en: "Process" },
      { th: "Purpose", en: "Purpose" },
      { th: "People", en: "People" },
      { th: "Result", en: "Result" },
    ],
    dueDate: "5 May 2026",
    status: "pending",
    href: "/employee/my-assessment/assessment-form",
  },
  {
    id: "functional-assessment",
    categoryTitle: {
      th: "Functional Assessment",
      en: "Functional Assessment",
    },
    categoryDescription: {
      th: "Role-specific competencies",
      en: "Role-specific competencies",
    },
    icon: "</>",
    iconTone: "orange",
    title: {
      th: "Functional For SE Assessment",
      en: "Functional For SE Assessment",
    },
    description: {
      th: "ประเมินสมรรถนะเฉพาะตำแหน่ง Software Engineer",
      en: "Assess role-specific competencies for Software Engineer",
    },
    competencyCount: 5,
    competencies: [
      { th: "Technical Skill", en: "Technical Skill" },
      { th: "Problem Solving", en: "Problem Solving" },
      { th: "Project Execution", en: "Project Execution" },
      { th: "Communication", en: "Communication" },
      { th: "Quality Delivery", en: "Quality Delivery" },
    ],
    dueDate: "5 May 2026",
    status: "pending",
    href: "/employee/my-assessment/assessment-form",
  },
];

export const completedAssessments: CompletedAssessmentItem[] = [
  {
    id: "submitted-core-2026",
    title: {
      th: "Core Assessment",
      en: "Core Assessment",
    },
    type: "Core",
    submittedOn: "28 Apr 2026",
    status: "submitted",
    result: {
      th: "รอประกาศผล",
      en: "Waiting for result",
    },
    href: "/employee/my-assessment/assessment-submitted",
  },
  {
    id: "submitted-learning-2026",
    title: {
      th: "Functional Assessment",
      en: "Functional Assessment",
    },
    type: "Functional",
    submittedOn: "29 Apr 2026",
    status: "result-ready",
    result: {
      th: "พร้อมดูผล",
      en: "Available",
    },
    href: "/employee/my-assessment/result",
  },
];

export const assessmentHistory: AssessmentHistoryItem[] = [
  {
    id: "annual-2025",
    cycle: "Annual Assessment 2025",
    period: "1 Apr 2025 - 31 May 2025",
    type: "Core, Managerial, Functional",
    status: "result-ready",
    submittedOn: "28 May 2025",
    result: {
      th: "Available",
      en: "Available",
    },
    href: "/employee/my-assessment/result",
  },
  {
    id: "mid-year-2025",
    cycle: "Mid-Year Assessment 2025",
    period: "1 Oct 2024 - 31 Oct 2024",
    type: "Core, Functional",
    status: "submitted",
    submittedOn: "30 Oct 2024",
    result: {
      th: "-",
      en: "-",
    },
    href: "/employee/my-assessment/assessment-submitted",
  },
  {
    id: "annual-2024",
    cycle: "Annual Assessment 2024",
    period: "1 Apr 2024 - 31 May 2024",
    type: "Core, Managerial, Functional",
    status: "submitted",
    submittedOn: "27 May 2024",
    result: {
      th: "-",
      en: "-",
    },
    href: "/employee/my-assessment/assessment-submitted",
  },
  {
    id: "mid-year-2024",
    cycle: "Mid-Year Assessment 2024",
    period: "1 Oct 2023 - 31 Oct 2023",
    type: "Core, Functional",
    status: "result-ready",
    submittedOn: "29 Oct 2023",
    result: {
      th: "Available",
      en: "Available",
    },
    href: "/employee/my-assessment/result",
  },
];

export const statusGuide = [
  {
    status: "pending",
    title: {
      th: "Pending",
      en: "Pending",
    },
    description: {
      th: "ยังไม่ได้เริ่มทำแบบประเมิน",
      en: "Not started yet",
    },
  },
  {
    status: "in-progress",
    title: {
      th: "In Progress",
      en: "In Progress",
    },
    description: {
      th: "เริ่มทำแล้วแต่ยังไม่ได้ส่ง",
      en: "You have started but not submitted",
    },
  },
  {
    status: "submitted",
    title: {
      th: "Submitted",
      en: "Submitted",
    },
    description: {
      th: "ส่งแบบประเมินแล้ว",
      en: "Assessment submitted",
    },
  },
  {
    status: "result-ready",
    title: {
      th: "Result Ready",
      en: "Result Ready",
    },
    description: {
      th: "ผลประเมินพร้อมให้ดูแล้ว",
      en: "Assessment result available",
    },
  },
  {
    status: "overdue",
    title: {
      th: "Overdue",
      en: "Overdue",
    },
    description: {
      th: "เลยกำหนดส่งแล้ว",
      en: "Past due date",
    },
  },
] as const;
