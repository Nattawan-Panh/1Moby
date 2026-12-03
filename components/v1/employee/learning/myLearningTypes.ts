export type LocalizedText = {
  th: string;
  en: string;
};

export type TextFunction = (value: LocalizedText | string) => string;

export type LearningTone = "blue" | "orange" | "green" | "purple" | "gray";

export type LearningTab = "my-courses" | "recommended" | "catalog" | "path";

export type LearningStatus =
  | "Not Started"
  | "In Progress"
  | "Completed"
  | "Pending"
  | "Passed"
  | "Not Available";

export type CourseItem = {
  id: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  source: "Learning";
  category: LocalizedText;
  imageLabel: string;
  tags: LocalizedText[];
  competencyTags: LocalizedText[];
  skillTags: LocalizedText[];
  courseProgress: number;
  lessonCompleted: number;
  lessonTotal: number;
  quizStatus: LearningStatus;
  postTestStatus: LearningStatus;
  certificateStatus: LearningStatus;
  isEnrolled: boolean;
  isRecommended: boolean;
  canViewCertificate: boolean;
  actionHref: string;
  detailHref: string;
  certificateHref: string;
  tone: LearningTone;
};

export type LearningPathStep = {
  order: number;
  title: LocalizedText;
  completedCourses: number;
  totalCourses: number;
  status: LearningStatus;
};
