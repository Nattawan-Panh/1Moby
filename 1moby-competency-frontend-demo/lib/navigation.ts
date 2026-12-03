import type { LocalizedText } from "@/providers/LanguageProvider";

export type NavItem = { label: LocalizedText; href: string };
export type NavGroup = { title: LocalizedText; items: NavItem[] };
export type Role = "employee" | "manager" | "admin";

export const navigation: Record<Role, NavGroup[]> = {
  "employee": [
    {
      "title": {
        "th": "Main",
        "en": "Main"
      },
      "items": [
        {
          "label": {
            "en": "Dashboard",
            "th": "แดชบอร์ด"
          },
          "href": "/employee/dashboard"
        },
        {
          "label": {
            "en": "My Assessment",
            "th": "การประเมินของฉัน"
          },
          "href": "/employee/my-assessment"
        },
        {
          "label": {
            "en": "My Competency Profile",
            "th": "โปรไฟล์สมรรถนะ"
          },
          "href": "/employee/my-competency-profile"
        },
        {
          "label": {
            "en": "My IDP",
            "th": "IDP ของฉัน"
          },
          "href": "/employee/my-idp"
        },
        {
          "label": {
            "en": "My Learning",
            "th": "การเรียนของฉัน"
          },
          "href": "/employee/my-learning"
        },
        {
          "label": {
            "en": "Missions",
            "th": "ภารกิจ"
          },
          "href": "/employee/missions"
        },
        {
          "label": {
            "en": "Points & Badges",
            "th": "คะแนนและเหรียญตรา"
          },
          "href": "/employee/points-badges"
        },
        {
          "label": {
            "en": "Rewards",
            "th": "รางวัล"
          },
          "href": "/employee/rewards"
        },
        {
          "label": {
            "en": "Notifications",
            "th": "แจ้งเตือน"
          },
          "href": "/employee/notifications"
        }
      ]
    }
  ],
  "manager": [
    {
      "title": {
        "th": "My Workspace",
        "en": "My Workspace"
      },
      "items": [
        {
          "label": {
            "en": "Manager Dashboard",
            "th": "แดชบอร์ดผู้จัดการ"
          },
          "href": "/manager/dashboard"
        },
        {
          "label": {
            "en": "My Assessment",
            "th": "การประเมินของฉัน"
          },
          "href": "/manager/my-assessment"
        },
        {
          "label": {
            "en": "My Competency Profile",
            "th": "โปรไฟล์สมรรถนะ"
          },
          "href": "/manager/my-competency-profile"
        },
        {
          "label": {
            "en": "My IDP",
            "th": "IDP ของฉัน"
          },
          "href": "/manager/my-idp"
        },
        {
          "label": {
            "en": "My Learning",
            "th": "การเรียนของฉัน"
          },
          "href": "/manager/my-learning"
        },
        {
          "label": {
            "en": "Missions",
            "th": "ภารกิจ"
          },
          "href": "/manager/missions"
        },
        {
          "label": {
            "en": "Points & Badges",
            "th": "คะแนนและเหรียญตรา"
          },
          "href": "/manager/points-badges"
        },
        {
          "label": {
            "en": "Rewards",
            "th": "รางวัล"
          },
          "href": "/manager/rewards"
        },
        {
          "label": {
            "en": "Notifications",
            "th": "แจ้งเตือน"
          },
          "href": "/manager/notifications"
        }
      ]
    },
    {
      "title": {
        "th": "Team",
        "en": "Team"
      },
      "items": [
        {
          "label": {
            "en": "Team Dashboard",
            "th": "แดชบอร์ดทีม"
          },
          "href": "/manager/team-dashboard"
        },
        {
          "label": {
            "en": "Team Assessment",
            "th": "การประเมินทีม"
          },
          "href": "/manager/team-assessment"
        },
        {
          "label": {
            "en": "Team Competency",
            "th": "สมรรถนะทีม"
          },
          "href": "/manager/team-competency"
        },
        {
          "label": {
            "en": "Team IDP",
            "th": "IDP ของทีม"
          },
          "href": "/manager/team-idp"
        },
        {
          "label": {
            "en": "Team Learning",
            "th": "การเรียนของทีม"
          },
          "href": "/manager/team-learning"
        }
      ]
    }
  ],
  "admin": [
    {
      "title": {
        "th": "Administration",
        "en": "Administration"
      },
      "items": [
        {
          "label": {
            "en": "Admin Dashboard",
            "th": "แดชบอร์ดผู้ดูแลระบบ"
          },
          "href": "/admin/dashboard"
        },
        {
          "label": {
            "en": "User Management",
            "th": "จัดการผู้ใช้"
          },
          "href": "/admin/user-management"
        },
        {
          "label": {
            "en": "Role & Permission",
            "th": "บทบาทและสิทธิ์"
          },
          "href": "/admin/role-permission"
        },
        {
          "label": {
            "en": "Competency Management",
            "th": "จัดการสมรรถนะ"
          },
          "href": "/admin/competency-management"
        },
        {
          "label": {
            "en": "Assessment Management",
            "th": "จัดการการประเมิน"
          },
          "href": "/admin/assessment-management"
        },
        {
          "label": {
            "en": "IDP Management",
            "th": "จัดการ IDP"
          },
          "href": "/admin/idp-management"
        },
        {
          "label": {
            "en": "Course Management",
            "th": "จัดการคอร์ส"
          },
          "href": "/admin/course-management"
        },
        {
          "label": {
            "en": "Mission Management",
            "th": "จัดการภารกิจ"
          },
          "href": "/admin/mission-management"
        },
        {
          "label": {
            "en": "Points Rule",
            "th": "กติกาคะแนน"
          },
          "href": "/admin/points-rule"
        },
        {
          "label": {
            "en": "Rewards Management",
            "th": "จัดการรางวัล"
          },
          "href": "/admin/rewards-management"
        },
        {
          "label": {
            "en": "Reports",
            "th": "รายงาน"
          },
          "href": "/admin/reports"
        },
        {
          "label": {
            "en": "Notification Management",
            "th": "จัดการแจ้งเตือน"
          },
          "href": "/admin/notification-management"
        },
        {
          "label": {
            "en": "System Settings",
            "th": "ตั้งค่าระบบ"
          },
          "href": "/admin/system-settings"
        }
      ]
    }
  ]
};
