export type DemoUser = {
  id: string;
  name: string;
  role: "employee" | "manager" | "admin";
  department: string;
  jobTitle: string;
  managerId?: string;
  team: string;
  competencyScore?: number;
  idpStatus?: "In Progress" | "Completed" | "Not Started";
  idpAreas?: string[];
  idpGap?: number;
  idpProgress?: number;
  idpMilestone?: string;
  idpDue?: string;
  idpUpdated?: string;
  learningProgress?: number;
  learningCourses?: number;
  nextCourse?: string;
  learningDue?: string;
  learningStatus?: "On Track" | "At Risk" | "Behind" | "Not Started";
};

export const mockUsers: DemoUser[] = [
  { id: "E001", name: "Nattawat J.", role: "employee", department: "Engineering", jobTitle: "Backend Developer", team: "Backend Team", managerId: "M001", competencyScore: 3.2, idpStatus: "In Progress", idpAreas: ["System Design", "API Security"], idpGap: 28, idpProgress: 65, idpMilestone: "Complete: System Design Course", idpDue: "Jun 15, 2025", idpUpdated: "May 30, 2025", learningProgress: 65, learningCourses: 2, nextCourse: "System Design Course", learningDue: "Jun 15, 2025", learningStatus: "At Risk" },
  { id: "E002", name: "Kanyarat S.", role: "employee", department: "Engineering", jobTitle: "Backend Developer", team: "Backend Team", managerId: "M001", idpStatus: "In Progress", idpAreas: ["Database Optimization", "SQL Advanced"], idpGap: 24, idpProgress: 40, idpMilestone: "Practice SQL Optimization", idpDue: "Jun 10, 2025", idpUpdated: "May 29, 2025", learningProgress: 40, learningCourses: 2, nextCourse: "SQL Optimization", learningDue: "Jun 10, 2025", learningStatus: "At Risk" },
  { id: "E003", name: "Pongsakorn T.", role: "employee", department: "Engineering", jobTitle: "Senior Developer", team: "Backend Team", managerId: "M001", idpStatus: "Completed", idpAreas: ["System Architecture", "Leadership"], idpGap: 12, idpProgress: 100, idpMilestone: "All milestones completed", idpDue: "", idpUpdated: "May 28, 2025", learningProgress: 100, learningCourses: 2, nextCourse: "System Architecture", learningDue: "May 28, 2025", learningStatus: "On Track" },
  { id: "E004", name: "Supreeya M.", role: "employee", department: "Engineering", jobTitle: "Backend Developer", team: "Backend Team", managerId: "M001", idpStatus: "In Progress", idpAreas: ["API Design", "Testing"], idpGap: 22, idpProgress: 55, idpMilestone: "Complete: API Design Module", idpDue: "Jun 12, 2025", idpUpdated: "May 27, 2025", learningProgress: 55, learningCourses: 2, nextCourse: "API Design Module", learningDue: "Jun 12, 2025", learningStatus: "At Risk" },
  { id: "E005", name: "Teerapat L.", role: "employee", department: "Engineering", jobTitle: "Backend Developer", team: "Backend Team", managerId: "M001", idpStatus: "Not Started", idpAreas: ["Cloud Computing", "DevOps"], idpGap: 31, idpProgress: 0, idpMilestone: "Start: Cloud Fundamentals", idpDue: "Jun 20, 2025", idpUpdated: "—", learningProgress: 15, learningCourses: 1, nextCourse: "Cloud Fundamentals", learningDue: "Jun 20, 2025", learningStatus: "Behind" },
  { id: "E006", name: "Chutima P.", role: "employee", department: "Engineering", jobTitle: "Backend Developer", team: "Backend Team", managerId: "M001", idpStatus: "Completed", idpAreas: ["Performance Tuning", "Caching"], idpGap: 15, idpProgress: 100, idpMilestone: "All milestones completed", idpDue: "", idpUpdated: "May 26, 2025", learningProgress: 88, learningCourses: 3, nextCourse: "Performance Tuning", learningDue: "May 26, 2025", learningStatus: "On Track" },
  { id: "E007", name: "Worachai R.", role: "employee", department: "Engineering", jobTitle: "Backend Developer", team: "Backend Team", managerId: "M001", idpStatus: "Not Started", idpAreas: ["Microservices", "Monitoring"], idpGap: 26, idpProgress: 0, idpMilestone: "Start: Microservices Basics", idpDue: "Jun 18, 2025", idpUpdated: "—", learningProgress: 0, learningCourses: 0, nextCourse: "Microservices Basics", learningDue: "Jun 18, 2025", learningStatus: "Not Started" },
  { id: "M001", name: "Somchai K.", role: "manager", department: "Product", jobTitle: "Engineering Manager", team: "Backend Team", competencyScore: 3.6, idpStatus: "In Progress", idpAreas: ["Leadership", "Strategic Planning"], idpGap: 18, idpProgress: 45, idpMilestone: "Complete: Leadership Essentials", idpDue: "Dec 15, 2026", idpUpdated: "Oct 28, 2026", learningProgress: 72, learningCourses: 3, nextCourse: "Leadership Essentials", learningDue: "Nov 15, 2026", learningStatus: "On Track" },
  { id: "A001", name: "Admin 1Moby", role: "admin", department: "HR", jobTitle: "System Administrator", team: "Administration" },
];
