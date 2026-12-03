import type {
  IDPActivity,
  IDPGoal,
  IDPStatus,
  IDPTab,
  IDPTimelineItem,
  LearningResource,
  LocalizedText,
} from "./myIDPTypes";

export const idpTabs: Array<{
  id: IDPTab;
  label: LocalizedText;
}> = [
  {
    id: "goals",
    label: {
      th: "Goals & Progress",
      en: "Goals & Progress",
    },
  },
  {
    id: "activities",
    label: {
      th: "Development Activities",
      en: "Development Activities",
    },
  },
  {
    id: "resources",
    label: {
      th: "Learning Resources",
      en: "Learning Resources",
    },
  },
  {
    id: "timeline",
    label: {
      th: "Timeline",
      en: "Timeline",
    },
  },
];

export const idpKpis = [
  {
    title: {
      th: "ความคืบหน้า IDP",
      en: "Overall IDP Progress",
    },
    value: "62%",
    detail: {
      th: "เพิ่มขึ้น 8% จากเดือนก่อน",
      en: "8% from last month",
    },
    icon: "◎",
    tone: "blue",
    progress: 62,
  },
  {
    title: {
      th: "Active IDP",
      en: "Active IDP",
    },
    value: "1",
    detail: {
      th: "2025 IDP",
      en: "2025 IDP",
    },
    icon: "▣",
    tone: "orange",
    progress: 100,
  },
  {
    title: {
      th: "เป้าหมายที่สำเร็จ",
      en: "Completed Goals",
    },
    value: "4 / 9",
    detail: {
      th: "สำเร็จแล้ว 44%",
      en: "44% completed",
    },
    icon: "☑",
    tone: "green",
    progress: 44,
  },
  {
    title: {
      th: "เป้าหมายสิ้นสุด",
      en: "Target Completion",
    },
    value: "30 Nov 2025",
    detail: {
      th: "เหลือ 178 วัน",
      en: "178 days left",
    },
    icon: "▦",
    tone: "purple",
    progress: 70,
  },
  {
    title: {
      th: "กิจกรรมเกินกำหนด",
      en: "Overdue Activities",
    },
    value: "2",
    detail: {
      th: "ต้องดำเนินการ",
      en: "Requires attention",
    },
    icon: "!",
    tone: "red",
    progress: 22,
  },
];

export const activeIDP: {
  title: LocalizedText; period: LocalizedText; owner: string; relatedTo: LocalizedText; badge: LocalizedText; about: LocalizedText; href?: string;
} = {
  title: {
    th: "2025 Individual Development Plan",
    en: "2025 Individual Development Plan",
  },
  period: {
    th: "1 Jan 2025 - 30 Nov 2025",
    en: "1 Jan 2025 - 30 Nov 2025",
  },
  owner: "One.Moby",
  relatedTo: {
    th: "Performance & Competency Gap",
    en: "Performance & Competency Gap",
  },
  badge: {
    th: "Recommended IDP",
    en: "Recommended IDP",
  },
  about: {
    th: "แผนนี้แนะนำจากช่องว่างสมรรถนะล่าสุดและเส้นทางการพัฒนาของคุณ",
    en: "This plan is recommended based on your latest competency gaps and development path.",
  },
};

export const idpGoals: IDPGoal[] = [
  {
    id: "goal-1",
    title: {
      th: "Improve System Design Skills",
      en: "Improve System Design Skills",
    },
    relatedGap: {
      th: "Technical Design",
      en: "Technical Design",
    },
    gapScore: 2,
    activityType: {
      th: "Learning",
      en: "Learning",
    },
    progress: 75,
    status: "In Progress",
    targetDate: "30 Jun 2025",
    managerFeedback: {
      th: "Good progress, keep going!",
      en: "Good progress, keep going!",
    },
  },
  {
    id: "goal-2",
    title: {
      th: "Enhance Leadership & People Management",
      en: "Enhance Leadership & People Management",
    },
    relatedGap: {
      th: "Leadership",
      en: "Leadership",
    },
    gapScore: 2,
    activityType: {
      th: "Learning",
      en: "Learning",
    },
    progress: 40,
    status: "In Progress",
    targetDate: "31 Aug 2025",
    managerFeedback: {
      th: "Need to take more ownership.",
      en: "Need to take more ownership.",
    },
  },
  {
    id: "goal-3",
    title: {
      th: "Improve Communication Skills",
      en: "Improve Communication Skills",
    },
    relatedGap: {
      th: "Communication",
      en: "Communication",
    },
    gapScore: 2,
    activityType: {
      th: "Learning",
      en: "Learning",
    },
    progress: 100,
    status: "Completed",
    targetDate: "28 Feb 2025",
    managerFeedback: {
      th: "Well done!",
      en: "Well done!",
    },
  },
  {
    id: "goal-4",
    title: {
      th: "Advanced Coding Best Practices",
      en: "Advanced Coding Best Practices",
    },
    relatedGap: {
      th: "Coding Standards",
      en: "Coding Standards",
    },
    gapScore: 1,
    activityType: {
      th: "Learning",
      en: "Learning",
    },
    progress: 60,
    status: "In Progress",
    targetDate: "31 May 2025",
    managerFeedback: {
      th: "-",
      en: "-",
    },
  },
  {
    id: "goal-5",
    title: {
      th: "Project Management Fundamentals",
      en: "Project Management Fundamentals",
    },
    relatedGap: {
      th: "Project Management",
      en: "Project Management",
    },
    gapScore: 1,
    activityType: {
      th: "Learning",
      en: "Learning",
    },
    progress: 100,
    status: "Completed",
    targetDate: "15 Apr 2025",
    managerFeedback: {
      th: "Excellent!",
      en: "Excellent!",
    },
  },
];

export const idpActivities: IDPActivity[] = [
  {
    id: "activity-1",
    title: {
      th: "Complete System Design Learning Path",
      en: "Complete System Design Learning Path",
    },
    description: {
      th: "เรียนบทเรียนที่เกี่ยวข้องกับ system design และ architecture decision",
      en: "Complete lessons related to system design and architecture decisions.",
    },
    relatedGoal: {
      th: "Improve System Design Skills",
      en: "Improve System Design Skills",
    },
    activityType: {
      th: "Learning",
      en: "Learning",
    },
    progress: 75,
    status: "In Progress",
    targetDate: "30 Jun 2025",
    evidenceStatus: {
      th: "Pending Evidence",
      en: "Pending Evidence",
    },
  },
  {
    id: "activity-2",
    title: {
      th: "Complete Leadership Essentials Course",
      en: "Complete Leadership Essentials Course",
    },
    description: {
      th: "เรียนคอร์ส Leadership Essentials และทำ post-test ให้ผ่าน",
      en: "Complete Leadership Essentials and pass the post-test.",
    },
    relatedGoal: {
      th: "Enhance Leadership & People Management",
      en: "Enhance Leadership & People Management",
    },
    activityType: {
      th: "Learning",
      en: "Learning",
    },
    progress: 40,
    status: "In Progress",
    targetDate: "31 Aug 2025",
    evidenceStatus: {
      th: "Not Uploaded",
      en: "Not Uploaded",
    },
  },
  {
    id: "activity-3",
    title: {
      th: "Complete Communication for Collaboration",
      en: "Complete Communication for Collaboration",
    },
    description: {
      th: "เรียนคอร์ส communication และแนบ certificate หลังเรียนจบ",
      en: "Complete communication course and upload certificate after completion.",
    },
    relatedGoal: {
      th: "Improve Communication Skills",
      en: "Improve Communication Skills",
    },
    activityType: {
      th: "Learning",
      en: "Learning",
    },
    progress: 100,
    status: "Completed",
    targetDate: "28 Feb 2025",
    evidenceStatus: {
      th: "Approved",
      en: "Approved",
    },
  },
];

export const learningResources: LearningResource[] = [
  {
    id: "course-1",
    title: {
      th: "System Design Foundation",
      en: "System Design Foundation",
    },
    provider: "1Moby LMS",
    relatedGap: {
      th: "Technical Design",
      en: "Technical Design",
    },
    progress: 75,
    status: "In Progress",
  },
  {
    id: "course-2",
    title: {
      th: "Leadership Essentials",
      en: "Leadership Essentials",
    },
    provider: "1Moby LMS",
    relatedGap: {
      th: "Leadership",
      en: "Leadership",
    },
    progress: 40,
    status: "In Progress",
  },
  {
    id: "course-3",
    title: {
      th: "Communication for Collaboration",
      en: "Communication for Collaboration",
    },
    provider: "1Moby LMS",
    relatedGap: {
      th: "Communication",
      en: "Communication",
    },
    progress: 100,
    status: "Completed",
  },
];

export const idpTimeline: IDPTimelineItem[] = [
  {
    id: "timeline-1",
    date: "1 Jan 2025",
    title: {
      th: "IDP Created",
      en: "IDP Created",
    },
    description: {
      th: "ระบบสร้างแผนพัฒนาจาก Gap Analysis",
      en: "IDP created from competency gap analysis.",
    },
    status: "Completed",
  },
  {
    id: "timeline-2",
    date: "15 Mar 2025",
    title: {
      th: "Progress Updated",
      en: "Progress Updated",
    },
    description: {
      th: "อัปเดตความคืบหน้ากิจกรรม Learning",
      en: "Updated learning activity progress.",
    },
    status: "Completed",
  },
  {
    id: "timeline-3",
    date: "30 Jun 2025",
    title: {
      th: "System Design Review",
      en: "System Design Review",
    },
    description: {
      th: "กำหนดตรวจหลักฐานและ feedback จาก Manager",
      en: "Target date for evidence review and manager feedback.",
    },
    status: "In Progress",
  },
];

export const strengths = [
  {
    name: {
      th: "Analytical Thinking",
      en: "Analytical Thinking",
    },
    score: 4,
  },
  {
    name: {
      th: "Problem Solving",
      en: "Problem Solving",
    },
    score: 4,
  },
  {
    name: {
      th: "Adaptability",
      en: "Adaptability",
    },
    score: 4,
  },
  {
    name: {
      th: "Collaboration",
      en: "Collaboration",
    },
    score: 4,
  },
  {
    name: {
      th: "Time Management",
      en: "Time Management",
    },
    score: 4,
  },
];

export const topDevelopmentAreas = [
  {
    name: {
      th: "Technical Design",
      en: "Technical Design",
    },
    gap: 2,
  },
  {
    name: {
      th: "Leadership",
      en: "Leadership",
    },
    gap: 2,
  },
  {
    name: {
      th: "Communication",
      en: "Communication",
    },
    gap: 2,
  },
  {
    name: {
      th: "Coding Standards",
      en: "Coding Standards",
    },
    gap: 1,
  },
  {
    name: {
      th: "Project Management",
      en: "Project Management",
    },
    gap: 1,
  },
];

export function getStatusClass(status: IDPStatus) {
  const statusClass: Record<IDPStatus, string> = {
    "In Progress": "status-in-progress",
    Completed: "status-completed",
    "Pending Review": "status-pending-review",
    Overdue: "status-overdue",
  };

  return statusClass[status];
}
