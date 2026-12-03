export type NavItem = { href: string; icon: string; th: string; en: string; subTh?: string; subEn?: string; badge?: "notifications" | "approvals" };
export type NavGroup = { title?: { th: string; en: string }; items: NavItem[] };

export const personalNav: NavItem[] = [
  { href: "/me/dashboard", icon: "grid", th: "แดชบอร์ด", en: "Dashboard", subTh: "ติดตามสมรรถนะ การเรียน IDP ภารกิจ และรางวัลของคุณ", subEn: "Track your competency, learning progress, IDP, missions, and rewards." },
  { href: "/me/assessment", icon: "clipboard", th: "การประเมินของฉัน", en: "My Assessment", subTh: "ทำแบบประเมินสมรรถนะและติดตามสถานะการประเมิน", subEn: "Complete your competency assessments and track your assessment progress." },
  { href: "/me/profile", icon: "user", th: "โปรไฟล์สมรรถนะ", en: "My Competency Profile", subTh: "สรุปผลสมรรถนะ จุดแข็ง Gap และแผนพัฒนาที่แนะนำ", subEn: "A summary of your competency results, strengths, gaps and recommended development actions." },
  { href: "/me/idp", icon: "map", th: "IDP ของฉัน", en: "My IDP", subTh: "ติดตามแผนพัฒนารายบุคคล เป้าหมาย และความคืบหน้า", subEn: "Track your individual development plan, goals, progress, and next learning actions." },
  { href: "/me/learning", icon: "book", th: "การเรียนของฉัน", en: "My Learning", subTh: "คอร์ส เส้นทางการเรียนรู้ และใบประกาศของคุณ", subEn: "Your courses, learning paths and certificates." },
  { href: "/me/missions", icon: "target", th: "ภารกิจ", en: "Missions", subTh: "ทำภารกิจรายวัน/รายสัปดาห์เพื่อสะสมแต้ม", subEn: "Complete daily and weekly missions to earn points." },
  { href: "/me/points", icon: "star", th: "แต้มและเหรียญ", en: "Points & Badges", subTh: "แต้มสะสม ประวัติ และเหรียญรางวัล", subEn: "Your points, history and badges." },
  { href: "/me/leaderboard", icon: "trophy", th: "Top Learner", en: "Leaderboard", subTh: "อันดับผู้เรียนรู้ยอดเยี่ยม", subEn: "Top learners ranking." },
  { href: "/me/rewards", icon: "gift", th: "รางวัล", en: "Rewards", subTh: "แลกของรางวัลด้วยแต้มสะสม", subEn: "Redeem rewards with your points." },
  { href: "/me/notifications", icon: "bell", th: "การแจ้งเตือน", en: "Notifications", badge: "notifications", subTh: "การแจ้งเตือนทั้งหมดของคุณ", subEn: "All your notifications." },
];

export const teamNav: NavItem[] = [
  { href: "/team/dashboard", icon: "grid", th: "แดชบอร์ดทีม", en: "Team Dashboard", subTh: "ภาพรวมการประเมิน Gap IDP และการเรียนของทีม", subEn: "Overview of your team's assessment, competency gaps, IDP progress, and learning." },
  { href: "/team/members", icon: "users", th: "สมาชิกทีม", en: "Team Members", subTh: "รายชื่อและโปรไฟล์สมาชิกในทีม", subEn: "Your team members and their profiles." },
  { href: "/team/assessment", icon: "clipboard", th: "ประเมินทีม", en: "Team Assessment", subTh: "ประเมินลูกทีมและติดตามความครบถ้วน", subEn: "Evaluate your team and track completion." },
  { href: "/team/competency", icon: "user", th: "สมรรถนะทีม", en: "Team Competency Profile", subTh: "Heatmap สมรรถนะของทีมเทียบระดับคาดหวัง", subEn: "Team competency heatmap vs expected levels." },
  { href: "/team/idp", icon: "map", th: "IDP ทีม", en: "Team IDP", subTh: "ติดตามและกำหนดเป้าหมายพัฒนาของลูกทีม", subEn: "Track and set development goals for your team." },
  { href: "/team/learning", icon: "book", th: "การเรียนของทีม", en: "Team Learning", subTh: "ความคืบหน้าการเรียนของทีม", subEn: "Your team's learning progress." },
];

export const adminNav: NavGroup[] = [
  { items: [{ href: "/admin/dashboard", icon: "home", th: "แดชบอร์ด", en: "Dashboard", subTh: "ภาพรวมองค์กร การประเมิน สมรรถนะ IDP การเรียน และกิจกรรม", subEn: "Overview of organization, assessment, competency, IDP, learning, engagement, rewards, and system activity." }] },
  { title: { th: "องค์กร", en: "Organization" }, items: [
    { href: "/admin/users", icon: "users", th: "ผู้ใช้และองค์กร", en: "User & Organization", subTh: "จัดการผู้ใช้ บทบาท และโครงสร้างองค์กร", subEn: "Manage users, roles, and organization structure." },
    { href: "/admin/roles", icon: "shield", th: "บทบาทและสิทธิ์", en: "Role & Permission", subTh: "กำหนดบทบาทผู้ใช้และสิทธิ์การเข้าถึง", subEn: "Assign user roles and review access rights." },
  ] },
  { title: { th: "สมรรถนะและการประเมิน", en: "Competency & Assessment" }, items: [
    { href: "/admin/competency", icon: "shieldcheck", th: "Competency Framework", en: "Competency", subTh: "กลุ่มสมรรถนะ BI ระดับคาดหวัง และน้ำหนักคะแนน", subEn: "Competency groups, behavioral indicators, expected levels and weighting." },
    { href: "/admin/cycles", icon: "clipboard", th: "รอบการประเมิน", en: "Assessment", subTh: "สร้างรอบประเมิน มอบหมาย และติดตาม", subEn: "Create cycles, assign and monitor assessments." },
    { href: "/admin/results", icon: "chart", th: "ผลและการวิเคราะห์", en: "Result & Analytics", subTh: "ผลประเมินและ Gap ทั้งบริษัท/รายทีม", subEn: "Company and team results & gap analysis." },
    { href: "/admin/idp", icon: "map", th: "IDP", en: "IDP", subTh: "ติดตาม IDP ตรวจหลักฐาน และตั้งค่า AI Recommendation", subEn: "Track IDPs, review evidence and configure AI recommendations." },
  ] },
  { title: { th: "การเรียนรู้และ Engagement", en: "Learning & Engagement" }, items: [
    { href: "/admin/lms", icon: "book", th: "LMS", en: "LMS", subTh: "คอร์ส บทเรียน คลังข้อสอบ Learning Path และใบประกาศ", subEn: "Courses, lessons, question bank, learning paths and certificates." },
    { href: "/admin/engagement", icon: "zap", th: "Engagement", en: "Engagement", subTh: "ภารกิจ กฎแต้ม และเหรียญรางวัล", subEn: "Missions, point rules and badges." },
    { href: "/admin/rewards", icon: "gift", th: "รางวัล", en: "Rewards", badge: "approvals", subTh: "จัดการรางวัล อนุมัติการแลก และการรับของ", subEn: "Manage rewards, approve redemptions and pickups." },
  ] },
  { title: { th: "ระบบ", en: "System" }, items: [
    { href: "/admin/reports", icon: "file", th: "รายงาน", en: "Reports", subTh: "รายงานและ Export Excel", subEn: "Reports and Excel export." },
    { href: "/admin/notifications", icon: "bell", th: "การแจ้งเตือน", en: "Notifications", subTh: "Template อีเมล การเตือน และประวัติการส่ง", subEn: "Email templates, reminders and sent log." },
    { href: "/admin/settings", icon: "settings", th: "ตั้งค่าระบบ", en: "Settings", subTh: "SSO ความปลอดภัย Activity Log และ Audit Trail", subEn: "SSO, security, activity log and audit trail." },
  ] },
];

export const allNavItems = [...personalNav, ...teamNav, ...adminNav.flatMap((g) => g.items)];
