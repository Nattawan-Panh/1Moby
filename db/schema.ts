import { relations } from "drizzle-orm";
import {
  pgTable, pgEnum, text, integer, boolean, timestamp, real, jsonb, uniqueIndex, index, primaryKey, customType,
} from "drizzle-orm/pg-core";

const id = () => text("id").primaryKey().$defaultFn(() => crypto.randomUUID());
const created = () => timestamp("created_at", { withTimezone: true }).defaultNow().notNull();
const bytea = customType<{ data: Buffer }>({ dataType: () => "bytea" });

export const roleEnum = pgEnum("role", ["EMPLOYEE", "MANAGER", "ADMIN"]);
export const levelEnum = pgEnum("job_level", [
  "EXECUTIVE", "SENIOR", "TEAM_LEAD", "MANAGER", "DIRECTOR", "SPECIALIST", "SPECIALIST_LEAD", "EXPERTISE",
]);
export const groupEnum = pgEnum("competency_group", ["CORE", "MANAGERIAL", "FUNCTIONAL"]);
export const cycleStatusEnum = pgEnum("cycle_status", ["DRAFT", "ACTIVE", "CLOSED"]);
export const assessmentStatusEnum = pgEnum("assessment_status", [
  "NOT_STARTED", "SELF_IN_PROGRESS", "SELF_SUBMITTED", "MANAGER_IN_PROGRESS", "COMPLETED",
]);
export const goalStatusEnum = pgEnum("goal_status", ["NOT_STARTED", "IN_PROGRESS", "COMPLETED"]);
export const activityTypeEnum = pgEnum("activity_type", ["ONLINE_COURSE", "COACHING", "OJT", "SELF_LEARNING", "OTHER"]);
export const evidenceStatusEnum = pgEnum("evidence_status", ["PENDING", "APPROVED", "REJECTED"]);
export const lessonTypeEnum = pgEnum("lesson_type", ["VIDEO", "PDF"]);
export const enrollmentStatusEnum = pgEnum("enrollment_status", ["ENROLLED", "IN_PROGRESS", "COMPLETED", "LOCKED"]);
export const redemptionStatusEnum = pgEnum("redemption_status", ["PENDING", "APPROVED", "READY", "PICKED_UP", "REJECTED"]);

export type Role = (typeof roleEnum.enumValues)[number];
export type JobLevel = (typeof levelEnum.enumValues)[number];
export type CompetencyGroup = (typeof groupEnum.enumValues)[number];

// ---------- Organization ----------
export const functionalTracks = pgTable("functional_tracks", {
  id: id(),
  code: text("code").notNull().unique(),
  name: text("name").notNull(),
});

export const users = pgTable("users", {
  id: id(),
  employeeCode: text("employee_code").notNull().unique(),
  prefix: text("prefix"),
  firstName: text("first_name").notNull(),
  lastName: text("last_name").notNull(),
  nickname: text("nickname"),
  email: text("email").notNull().unique(),
  position: text("position").notNull(),
  level: levelEnum("level").notNull(),
  role: roleEnum("role").notNull().default("EMPLOYEE"),
  businessUnit: text("business_unit"),
  department: text("department").notNull(),
  division: text("division"),
  remark: text("remark"),
  managerId: text("manager_id"),
  functionalTrackId: text("functional_track_id").references(() => functionalTracks.id),
  active: boolean("active").notNull().default(true),
  passwordHash: text("password_hash"),
  lastLoginAt: timestamp("last_login_at", { withTimezone: true }),
  createdAt: created(),
}, (t) => [index("users_manager_idx").on(t.managerId)]);

// ---------- Competency framework ----------
export const competencies = pgTable("competencies", {
  id: id(),
  code: text("code").notNull().unique(),
  group: groupEnum("group").notNull(),
  nameEn: text("name_en").notNull(),
  nameTh: text("name_th").notNull(),
  definition: text("definition").notNull(),
  order: integer("order").notNull().default(0),
  active: boolean("active").notNull().default(true),
  trackId: text("track_id").references(() => functionalTracks.id),
});

export const behavioralIndicators = pgTable("behavioral_indicators", {
  id: id(),
  competencyId: text("competency_id").notNull().references(() => competencies.id, { onDelete: "cascade" }),
  subCompetency: text("sub_competency"),
  score: integer("score").notNull(),
  levelDescription: text("level_description").notNull(),
  behaviors: text("behaviors").notNull(),
  example: text("example"),
});

export const expectedLevels = pgTable("expected_levels", {
  id: id(),
  competencyId: text("competency_id").notNull().references(() => competencies.id, { onDelete: "cascade" }),
  level: levelEnum("level").notNull(),
  expected: integer("expected").notNull(),
}, (t) => [uniqueIndex("expected_comp_level").on(t.competencyId, t.level)]);

export const weightSettings = pgTable("weight_settings", {
  level: levelEnum("level").primaryKey(),
  kpiWeight: integer("kpi_weight").notNull().default(50),
  competencyWeight: integer("competency_weight").notNull().default(50),
  coreWeight: integer("core_weight").notNull().default(40),
  managerialWeight: integer("managerial_weight").notNull().default(30),
  functionalWeight: integer("functional_weight").notNull().default(30),
});

// ---------- Assessment ----------
export const cycles = pgTable("assessment_cycles", {
  id: id(),
  name: text("name").notNull(),
  description: text("description"),
  startDate: timestamp("start_date", { withTimezone: true }).notNull(),
  endDate: timestamp("end_date", { withTimezone: true }).notNull(),
  selfDueDate: timestamp("self_due_date", { withTimezone: true }).notNull(),
  managerDueDate: timestamp("manager_due_date", { withTimezone: true }).notNull(),
  status: cycleStatusEnum("status").notNull().default("DRAFT"),
  createdAt: created(),
});

export const assessments = pgTable("assessments", {
  id: id(),
  cycleId: text("cycle_id").notNull().references(() => cycles.id, { onDelete: "cascade" }),
  employeeId: text("employee_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  managerId: text("manager_id").references(() => users.id),
  status: assessmentStatusEnum("status").notNull().default("NOT_STARTED"),
  levelSnapshot: levelEnum("level_snapshot").notNull(),
  selfSubmittedAt: timestamp("self_submitted_at", { withTimezone: true }),
  managerSubmittedAt: timestamp("manager_submitted_at", { withTimezone: true }),
  kpiScore: real("kpi_score"),
  competencyScore: real("competency_score"),
  finalScore: real("final_score"),
  managerComment: text("manager_comment"),
  createdAt: created(),
}, (t) => [uniqueIndex("assessment_cycle_emp").on(t.cycleId, t.employeeId)]);

export const assessmentScores = pgTable("assessment_scores", {
  id: id(),
  assessmentId: text("assessment_id").notNull().references(() => assessments.id, { onDelete: "cascade" }),
  competencyId: text("competency_id").notNull().references(() => competencies.id),
  expected: integer("expected").notNull(),
  selfScore: integer("self_score"),
  managerScore: integer("manager_score"),
  gap: integer("gap"),
  selfComment: text("self_comment"),
  managerComment: text("manager_comment"),
}, (t) => [uniqueIndex("score_assessment_comp").on(t.assessmentId, t.competencyId)]);

export const kpiItems = pgTable("kpi_items", {
  id: id(),
  assessmentId: text("assessment_id").notNull().references(() => assessments.id, { onDelete: "cascade" }),
  title: text("title").notNull(),
  target: text("target").notNull(),
  actual: text("actual"),
  weight: integer("weight").notNull().default(100),
  selfScore: integer("self_score"),
  managerScore: integer("manager_score"),
});

// ---------- IDP ----------
export const idps = pgTable("idps", {
  id: id(),
  userId: text("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  title: text("title").notNull(),
  startDate: timestamp("start_date", { withTimezone: true }).notNull(),
  endDate: timestamp("end_date", { withTimezone: true }).notNull(),
  status: text("status").notNull().default("ACTIVE"),
  aiGenerated: boolean("ai_generated").notNull().default(false),
  createdAt: created(),
});

export const idpGoals = pgTable("idp_goals", {
  id: id(),
  idpId: text("idp_id").notNull().references(() => idps.id, { onDelete: "cascade" }),
  competencyId: text("competency_id").references(() => competencies.id),
  title: text("title").notNull(),
  description: text("description"),
  currentLevel: integer("current_level"),
  targetLevel: integer("target_level"),
  startDate: timestamp("start_date", { withTimezone: true }).notNull(),
  dueDate: timestamp("due_date", { withTimezone: true }).notNull(),
  status: goalStatusEnum("status").notNull().default("NOT_STARTED"),
  createdById: text("created_by_id").references(() => users.id),
  closedAt: timestamp("closed_at", { withTimezone: true }),
});

export const idpActivities = pgTable("idp_activities", {
  id: id(),
  goalId: text("goal_id").notNull().references(() => idpGoals.id, { onDelete: "cascade" }),
  type: activityTypeEnum("type").notNull(),
  title: text("title").notNull(),
  courseId: text("course_id").references(() => courses.id),
  dueDate: timestamp("due_date", { withTimezone: true }),
  status: goalStatusEnum("status").notNull().default("NOT_STARTED"),
  progress: integer("progress").notNull().default(0),
  note: text("note"),
});

export const files = pgTable("files", {
  id: id(),
  name: text("name").notNull(),
  mime: text("mime").notNull(),
  size: integer("size").notNull(),
  data: bytea("data").notNull(),
  createdAt: created(),
});

export const evidence = pgTable("evidence", {
  id: id(),
  activityId: text("activity_id").notNull().references(() => idpActivities.id, { onDelete: "cascade" }),
  fileId: text("file_id").references(() => files.id),
  url: text("url"),
  note: text("note"),
  status: evidenceStatusEnum("status").notNull().default("PENDING"),
  reviewerId: text("reviewer_id").references(() => users.id),
  reviewNote: text("review_note"),
  createdAt: created(),
  reviewedAt: timestamp("reviewed_at", { withTimezone: true }),
});

// ---------- LMS ----------
export const courses = pgTable("courses", {
  id: id(),
  code: text("code").notNull().unique(),
  title: text("title").notNull(),
  titleTh: text("title_th"),
  description: text("description").notNull(),
  category: text("category").notNull(),
  difficulty: text("difficulty").notNull().default("Beginner"),
  durationMin: integer("duration_min").notNull().default(60),
  coverColor: text("cover_color").notNull().default("#006BFF"),
  instructor: text("instructor"),
  passingScore: integer("passing_score").notNull().default(70),
  pretestEnabled: boolean("pretest_enabled").notNull().default(true),
  published: boolean("published").notNull().default(true),
  createdAt: created(),
});

export const courseCompetencies = pgTable("course_competencies", {
  courseId: text("course_id").notNull().references(() => courses.id, { onDelete: "cascade" }),
  competencyId: text("competency_id").notNull().references(() => competencies.id, { onDelete: "cascade" }),
}, (t) => [primaryKey({ columns: [t.courseId, t.competencyId] })]);

export const lessons = pgTable("lessons", {
  id: id(),
  courseId: text("course_id").notNull().references(() => courses.id, { onDelete: "cascade" }),
  order: integer("order").notNull(),
  title: text("title").notNull(),
  type: lessonTypeEnum("type").notNull(),
  contentUrl: text("content_url"),
  fileId: text("file_id").references(() => files.id),
  durationMin: integer("duration_min").notNull().default(10),
  summary: text("summary"),
});

export const questions = pgTable("questions", {
  id: id(),
  courseId: text("course_id").notNull().references(() => courses.id, { onDelete: "cascade" }),
  lessonId: text("lesson_id").references(() => lessons.id, { onDelete: "cascade" }),
  kind: text("kind").notNull(), // QUIZ | TEST
  text: text("text").notNull(),
  options: jsonb("options").$type<string[]>().notNull(),
  correctIndex: integer("correct_index").notNull(),
});

export const enrollments = pgTable("enrollments", {
  id: id(),
  userId: text("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  courseId: text("course_id").notNull().references(() => courses.id, { onDelete: "cascade" }),
  status: enrollmentStatusEnum("status").notNull().default("ENROLLED"),
  source: text("source").notNull().default("SELF"),
  progress: integer("progress").notNull().default(0),
  dueDate: timestamp("due_date", { withTimezone: true }),
  pretestScore: integer("pretest_score"),
  posttestAttempts: integer("posttest_attempts").notNull().default(0),
  posttestBest: integer("posttest_best"),
  lockedAt: timestamp("locked_at", { withTimezone: true }),
  startedAt: timestamp("started_at", { withTimezone: true }),
  completedAt: timestamp("completed_at", { withTimezone: true }),
  createdAt: created(),
}, (t) => [uniqueIndex("enrollment_user_course").on(t.userId, t.courseId)]);

export const lessonProgress = pgTable("lesson_progress", {
  id: id(),
  enrollmentId: text("enrollment_id").notNull().references(() => enrollments.id, { onDelete: "cascade" }),
  lessonId: text("lesson_id").notNull().references(() => lessons.id, { onDelete: "cascade" }),
  completedAt: timestamp("completed_at", { withTimezone: true }),
  quizScore: integer("quiz_score"),
  quizPoints: integer("quiz_points"),
}, (t) => [uniqueIndex("lp_enrollment_lesson").on(t.enrollmentId, t.lessonId)]);

export const testAttempts = pgTable("test_attempts", {
  id: id(),
  enrollmentId: text("enrollment_id").notNull().references(() => enrollments.id, { onDelete: "cascade" }),
  type: text("type").notNull(), // PRE | POST
  attemptNo: integer("attempt_no").notNull(),
  score: integer("score").notNull(),
  total: integer("total").notNull(),
  passed: boolean("passed").notNull(),
  answers: jsonb("answers"),
  createdAt: created(),
});

export const certificates = pgTable("certificates", {
  id: id(),
  code: text("code").notNull().unique(),
  userId: text("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  courseId: text("course_id").notNull().references(() => courses.id, { onDelete: "cascade" }),
  issuedAt: timestamp("issued_at", { withTimezone: true }).defaultNow().notNull(),
}, (t) => [uniqueIndex("cert_user_course").on(t.userId, t.courseId)]);

export const learningPaths = pgTable("learning_paths", {
  id: id(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  audience: text("audience").notNull().default("ALL"),
});

export const learningPathCourses = pgTable("learning_path_courses", {
  pathId: text("path_id").notNull().references(() => learningPaths.id, { onDelete: "cascade" }),
  courseId: text("course_id").notNull().references(() => courses.id, { onDelete: "cascade" }),
  order: integer("order").notNull(),
}, (t) => [primaryKey({ columns: [t.pathId, t.courseId] })]);

// ---------- Engagement ----------
export const pointTransactions = pgTable("point_transactions", {
  id: id(),
  userId: text("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  amount: integer("amount").notNull(),
  reason: text("reason").notNull(),
  sourceType: text("source_type").notNull(),
  sourceId: text("source_id"),
  expiresAt: timestamp("expires_at", { withTimezone: true }),
  createdAt: created(),
}, (t) => [index("points_user_idx").on(t.userId, t.createdAt)]);

export const pointRules = pgTable("point_rules", {
  key: text("key").primaryKey(),
  label: text("label").notNull(),
  points: integer("points").notNull(),
  description: text("description"),
  active: boolean("active").notNull().default(true),
});

export const badges = pgTable("badges", {
  id: id(),
  code: text("code").notNull().unique(),
  name: text("name").notNull(),
  description: text("description").notNull(),
  icon: text("icon").notNull().default("award"),
  color: text("color").notNull().default("#FFA400"),
  criteria: text("criteria").notNull(),
});

export const userBadges = pgTable("user_badges", {
  userId: text("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  badgeId: text("badge_id").notNull().references(() => badges.id, { onDelete: "cascade" }),
  awardedAt: timestamp("awarded_at", { withTimezone: true }).defaultNow().notNull(),
}, (t) => [primaryKey({ columns: [t.userId, t.badgeId] })]);

export const missions = pgTable("missions", {
  id: id(),
  title: text("title").notNull(),
  titleTh: text("title_th"),
  description: text("description"),
  period: text("period").notNull(), // DAILY | WEEKLY | SPECIAL
  metric: text("metric").notNull(),
  target: integer("target").notNull().default(1),
  points: integer("points").notNull().default(10),
  active: boolean("active").notNull().default(true),
});

export const missionProgress = pgTable("mission_progress", {
  id: id(),
  userId: text("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  missionId: text("mission_id").notNull().references(() => missions.id, { onDelete: "cascade" }),
  periodKey: text("period_key").notNull(),
  progress: integer("progress").notNull().default(0),
  completedAt: timestamp("completed_at", { withTimezone: true }),
}, (t) => [uniqueIndex("mission_user_period").on(t.userId, t.missionId, t.periodKey)]);

export const rewards = pgTable("rewards", {
  id: id(),
  name: text("name").notNull(),
  nameTh: text("name_th"),
  description: text("description").notNull(),
  tier: text("tier").notNull(),
  pointsCost: integer("points_cost").notNull(),
  stock: integer("stock").notNull().default(10),
  color: text("color").notNull().default("#FC4C02"),
  active: boolean("active").notNull().default(true),
});

export const redemptions = pgTable("redemptions", {
  id: id(),
  userId: text("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  rewardId: text("reward_id").notNull().references(() => rewards.id),
  points: integer("points").notNull(),
  status: redemptionStatusEnum("status").notNull().default("PENDING"),
  note: text("note"),
  createdAt: created(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
  pickedUpAt: timestamp("picked_up_at", { withTimezone: true }),
});

// ---------- Notifications & logs ----------
export const notifications = pgTable("notifications", {
  id: id(),
  userId: text("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  type: text("type").notNull(),
  title: text("title").notNull(),
  body: text("body").notNull(),
  link: text("link"),
  readAt: timestamp("read_at", { withTimezone: true }),
  createdAt: created(),
}, (t) => [index("notif_user_idx").on(t.userId, t.createdAt)]);

export const notificationTemplates = pgTable("notification_templates", {
  key: text("key").primaryKey(),
  name: text("name").notNull(),
  subject: text("subject").notNull(),
  body: text("body").notNull(),
  email: boolean("email").notNull().default(true),
  inApp: boolean("in_app").notNull().default(true),
});

export const emailLogs = pgTable("email_logs", {
  id: id(),
  to: text("to").notNull(),
  subject: text("subject").notNull(),
  template: text("template"),
  status: text("status").notNull(),
  error: text("error"),
  createdAt: created(),
});

export const systemSettings = pgTable("system_settings", {
  key: text("key").primaryKey(),
  value: jsonb("value").notNull(),
});

export const activityLogs = pgTable("activity_logs", {
  id: id(),
  userId: text("user_id").references(() => users.id, { onDelete: "set null" }),
  module: text("module").notNull(),
  action: text("action").notNull(),
  detail: text("detail"),
  createdAt: created(),
}, (t) => [index("activity_created_idx").on(t.createdAt)]);

export const auditTrail = pgTable("audit_trail", {
  id: id(),
  actorId: text("actor_id").references(() => users.id, { onDelete: "set null" }),
  entity: text("entity").notNull(),
  entityId: text("entity_id"),
  action: text("action").notNull(),
  before: jsonb("before"),
  after: jsonb("after"),
  createdAt: created(),
}, (t) => [index("audit_created_idx").on(t.createdAt)]);

// ---------- Relations ----------
export const usersRelations = relations(users, ({ one, many }) => ({
  manager: one(users, { fields: [users.managerId], references: [users.id], relationName: "reports" }),
  reports: many(users, { relationName: "reports" }),
  track: one(functionalTracks, { fields: [users.functionalTrackId], references: [functionalTracks.id] }),
  enrollments: many(enrollments),
  idps: many(idps),
}));
export const competenciesRelations = relations(competencies, ({ many, one }) => ({
  indicators: many(behavioralIndicators),
  expected: many(expectedLevels),
  track: one(functionalTracks, { fields: [competencies.trackId], references: [functionalTracks.id] }),
}));
export const indicatorsRelations = relations(behavioralIndicators, ({ one }) => ({
  competency: one(competencies, { fields: [behavioralIndicators.competencyId], references: [competencies.id] }),
}));
export const expectedRelations = relations(expectedLevels, ({ one }) => ({
  competency: one(competencies, { fields: [expectedLevels.competencyId], references: [competencies.id] }),
}));
export const assessmentsRelations = relations(assessments, ({ one, many }) => ({
  cycle: one(cycles, { fields: [assessments.cycleId], references: [cycles.id] }),
  employee: one(users, { fields: [assessments.employeeId], references: [users.id] }),
  scores: many(assessmentScores),
  kpis: many(kpiItems),
}));
export const scoresRelations = relations(assessmentScores, ({ one }) => ({
  assessment: one(assessments, { fields: [assessmentScores.assessmentId], references: [assessments.id] }),
  competency: one(competencies, { fields: [assessmentScores.competencyId], references: [competencies.id] }),
}));
export const kpiRelations = relations(kpiItems, ({ one }) => ({
  assessment: one(assessments, { fields: [kpiItems.assessmentId], references: [assessments.id] }),
}));
export const idpsRelations = relations(idps, ({ one, many }) => ({
  user: one(users, { fields: [idps.userId], references: [users.id] }),
  goals: many(idpGoals),
}));
export const goalsRelations = relations(idpGoals, ({ one, many }) => ({
  idp: one(idps, { fields: [idpGoals.idpId], references: [idps.id] }),
  competency: one(competencies, { fields: [idpGoals.competencyId], references: [competencies.id] }),
  activities: many(idpActivities),
}));
export const activitiesRelations = relations(idpActivities, ({ one, many }) => ({
  goal: one(idpGoals, { fields: [idpActivities.goalId], references: [idpGoals.id] }),
  course: one(courses, { fields: [idpActivities.courseId], references: [courses.id] }),
  evidence: many(evidence),
}));
export const evidenceRelations = relations(evidence, ({ one }) => ({
  activity: one(idpActivities, { fields: [evidence.activityId], references: [idpActivities.id] }),
  file: one(files, { fields: [evidence.fileId], references: [files.id] }),
}));
export const coursesRelations = relations(courses, ({ many }) => ({
  lessons: many(lessons),
  competencies: many(courseCompetencies),
  questions: many(questions),
  enrollments: many(enrollments),
}));
export const courseCompRelations = relations(courseCompetencies, ({ one }) => ({
  course: one(courses, { fields: [courseCompetencies.courseId], references: [courses.id] }),
  competency: one(competencies, { fields: [courseCompetencies.competencyId], references: [competencies.id] }),
}));
export const lessonsRelations = relations(lessons, ({ one, many }) => ({
  course: one(courses, { fields: [lessons.courseId], references: [courses.id] }),
  questions: many(questions),
}));
export const questionsRelations = relations(questions, ({ one }) => ({
  course: one(courses, { fields: [questions.courseId], references: [courses.id] }),
  lesson: one(lessons, { fields: [questions.lessonId], references: [lessons.id] }),
}));
export const enrollmentsRelations = relations(enrollments, ({ one, many }) => ({
  user: one(users, { fields: [enrollments.userId], references: [users.id] }),
  course: one(courses, { fields: [enrollments.courseId], references: [courses.id] }),
  lessons: many(lessonProgress),
  attempts: many(testAttempts),
}));
export const lessonProgressRelations = relations(lessonProgress, ({ one }) => ({
  enrollment: one(enrollments, { fields: [lessonProgress.enrollmentId], references: [enrollments.id] }),
}));
export const attemptsRelations = relations(testAttempts, ({ one }) => ({
  enrollment: one(enrollments, { fields: [testAttempts.enrollmentId], references: [enrollments.id] }),
}));
export const certificatesRelations = relations(certificates, ({ one }) => ({
  user: one(users, { fields: [certificates.userId], references: [users.id] }),
  course: one(courses, { fields: [certificates.courseId], references: [courses.id] }),
}));
export const pathsRelations = relations(learningPaths, ({ many }) => ({ courses: many(learningPathCourses) }));
export const pathCoursesRelations = relations(learningPathCourses, ({ one }) => ({
  path: one(learningPaths, { fields: [learningPathCourses.pathId], references: [learningPaths.id] }),
  course: one(courses, { fields: [learningPathCourses.courseId], references: [courses.id] }),
}));
export const redemptionsRelations = relations(redemptions, ({ one }) => ({
  user: one(users, { fields: [redemptions.userId], references: [users.id] }),
  reward: one(rewards, { fields: [redemptions.rewardId], references: [rewards.id] }),
}));
export const userBadgesRelations = relations(userBadges, ({ one }) => ({
  badge: one(badges, { fields: [userBadges.badgeId], references: [badges.id] }),
  user: one(users, { fields: [userBadges.userId], references: [users.id] }),
}));
export const missionProgressRelations = relations(missionProgress, ({ one }) => ({
  mission: one(missions, { fields: [missionProgress.missionId], references: [missions.id] }),
}));
export const activityLogsRelations = relations(activityLogs, ({ one }) => ({
  user: one(users, { fields: [activityLogs.userId], references: [users.id] }),
}));
export const auditRelations = relations(auditTrail, ({ one }) => ({
  actor: one(users, { fields: [auditTrail.actorId], references: [users.id] }),
}));
