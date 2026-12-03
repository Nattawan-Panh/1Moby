import type { LocalizedText } from "@/providers/LanguageProvider";

export type Kpi = { label: LocalizedText; value: string; trend: string };
export type PageAction = { label: LocalizedText; href: string };
export type PageRow = { name: string; status: string; owner: string; progress: string };
export type PageSection = { title: LocalizedText; body: LocalizedText; items: LocalizedText[] };
export type PageDefinition = {
  id: string;
  role: "employee" | "manager" | "admin";
  path: string;
  title: LocalizedText;
  description: LocalizedText;
  kpis: Kpi[];
  sections: PageSection[];
  rows: PageRow[];
  actions: PageAction[];
  tags: string[];
};

export const pageDefinitions: Record<string, PageDefinition> = {
  "employee-dashboard": {
    "id": "employee-dashboard",
    "role": "employee",
    "path": "/employee/dashboard",
    "title": {
      "th": "แดชบอร์ด",
      "en": "Dashboard"
    },
    "description": {
      "th": "หน้าแดชบอร์ดสำหรับ Employee ใช้ดูข้อมูล ทำรายการ และเชื่อมต่อไปยัง Workflow ที่เกี่ยวข้องในระบบ",
      "en": "Dashboard page for employees to review information, perform actions, and continue the related workflow."
    },
    "kpis": [
      {
        "label": {
          "th": "การประเมินที่เสร็จสิ้น",
          "en": "Assessment Completion"
        },
        "value": "86%",
        "trend": "+12%"
      },
      {
        "label": {
          "th": "คะแนนสมรรถนะ",
          "en": "Competency Score"
        },
        "value": "3.2/4",
        "trend": "+0.3"
      },
      {
        "label": {
          "th": "ความคืบหน้าแผนพัฒนารายบุคคล",
          "en": "IDP Progress"
        },
        "value": "68%",
        "trend": "+18%"
      },
      {
        "label": {
          "th": "ความคืบหน้าการเรียนรู้",
          "en": "Learning Progress"
        },
        "value": "74%",
        "trend": "+9%"
      }
    ],
    "sections": [
      {
        "title": {
          "th": "ภาพรวมหน้า",
          "en": "Page Overview"
        },
        "body": {
          "th": "หน้านี้ออกแบบเป็น card-based layout ตามโครง prototype ใช้สำหรับดูข้อมูลภาพรวม พร้อมปุ่มเชื่อมต่อไปยังขั้นตอนถัดไป",
          "en": "This page uses the card-based prototype layout to show overview information and continue to the next workflow."
        },
        "items": [
          {
            "th": "แสดง KPI cards ด้านบนเพื่อสรุปสถานะสำคัญ",
            "en": "Top KPI cards summarize important status values."
          },
          {
            "th": "ใช้ตารางหรือการ์ดรายการสำหรับข้อมูลหลัก",
            "en": "Tables or list cards display the main records."
          },
          {
            "th": "มีปุ่ม Action เพื่อกดไปหน้าถัดไปใน Demo",
            "en": "Action buttons navigate to related demo pages."
          }
        ]
      },
      {
        "title": {
          "th": "ข้อมูลตัวอย่างสำหรับ Demo",
          "en": "Demo Data"
        },
        "body": {
          "th": "ข้อมูลทั้งหมดเป็น mock data เพื่อใช้ทดสอบ flow ก่อนเชื่อมต่อ backend จริง",
          "en": "All information is mock data for testing the workflow before backend integration."
        },
        "items": [
          {
            "th": "รองรับภาษาไทยและอังกฤษผ่านปุ่มใน Topbar",
            "en": "Thai and English are supported from the Topbar toggle."
          },
          {
            "th": "รองรับธีมสว่างและมืดผ่าน Theme Toggle",
            "en": "Light and dark themes are supported from the Theme Toggle."
          },
          {
            "th": "Sidebar และปุ่มในหน้าเชื่อมต่อ route จริงทุกหน้า",
            "en": "Sidebar and page buttons connect to real demo routes."
          }
        ]
      }
    ],
    "rows": [
      {
        "name": "Create Impact",
        "status": "Active",
        "owner": "System",
        "progress": "Ready"
      },
      {
        "name": "Adaptive Learning",
        "status": "Pending",
        "owner": "AI",
        "progress": "In review"
      },
      {
        "name": "Reward Pickup",
        "status": "Completed",
        "owner": "Admin",
        "progress": "Closed"
      }
    ],
    "actions": [
      {
        "label": {
          "th": "เริ่มประเมิน",
          "en": "Start Assessment"
        },
        "href": "/employee/my-assessment/assessment-form"
      },
      {
        "label": {
          "th": "ดูคอร์สแนะนำ",
          "en": "View AI Courses"
        },
        "href": "/employee/my-learning"
      },
      {
        "label": {
          "th": "ดูรางวัล",
          "en": "Browse Rewards"
        },
        "href": "/employee/rewards"
      }
    ],
    "tags": [
      "overview"
    ]
  },
  "employee-my-assessment": {
    "id": "employee-my-assessment",
    "role": "employee",
    "path": "/employee/my-assessment",
    "title": {
      "th": "การประเมินของฉัน",
      "en": "My Assessment"
    },
    "description": {
      "th": "หน้าการประเมินของฉันสำหรับ Employee ใช้ดูข้อมูล ทำรายการ และเชื่อมต่อไปยัง Workflow ที่เกี่ยวข้องในระบบ โดย Admin เป็นผู้ assign เฉพาะ Assessment",
      "en": "My Assessment page for employees to review information, perform actions, and continue the related workflow. Assessment assignment is controlled by Admin."
    },
    "kpis": [
      {
        "label": {
          "th": "รอบปัจจุบัน",
          "en": "Active Cycle"
        },
        "value": "Q2/2026",
        "trend": "Active"
      },
      {
        "label": {
          "th": "ทำเสร็จแล้ว",
          "en": "Completed"
        },
        "value": "18",
        "trend": "+4"
      },
      {
        "label": {
          "th": "รอดำเนินการ",
          "en": "Pending"
        },
        "value": "6",
        "trend": "Due soon"
      },
      {
        "label": {
          "th": "เกินกำหนด",
          "en": "Overdue"
        },
        "value": "2",
        "trend": "Alert"
      }
    ],
    "sections": [
      {
        "title": {
          "th": "ภาพรวมหน้า",
          "en": "Page Overview"
        },
        "body": {
          "th": "หน้านี้ออกแบบเป็น card-based layout ตามโครง prototype ใช้สำหรับดูข้อมูลการประเมิน พร้อมปุ่มเชื่อมต่อไปยังขั้นตอนถัดไป",
          "en": "This page uses the card-based prototype layout to show assessment information and continue to the next workflow."
        },
        "items": [
          {
            "th": "แสดง KPI cards ด้านบนเพื่อสรุปสถานะสำคัญ",
            "en": "Top KPI cards summarize important status values."
          },
          {
            "th": "ใช้ตารางหรือการ์ดรายการสำหรับข้อมูลหลัก",
            "en": "Tables or list cards display the main records."
          },
          {
            "th": "มีปุ่ม Action เพื่อกดไปหน้าถัดไปใน Demo",
            "en": "Action buttons navigate to related demo pages."
          }
        ]
      },
      {
        "title": {
          "th": "ข้อมูลตัวอย่างสำหรับ Demo",
          "en": "Demo Data"
        },
        "body": {
          "th": "ข้อมูลทั้งหมดเป็น mock data เพื่อใช้ทดสอบ flow ก่อนเชื่อมต่อ backend จริง",
          "en": "All information is mock data for testing the workflow before backend integration."
        },
        "items": [
          {
            "th": "รองรับภาษาไทยและอังกฤษผ่านปุ่มใน Topbar",
            "en": "Thai and English are supported from the Topbar toggle."
          },
          {
            "th": "รองรับธีมสว่างและมืดผ่าน Theme Toggle",
            "en": "Light and dark themes are supported from the Theme Toggle."
          },
          {
            "th": "Sidebar และปุ่มในหน้าเชื่อมต่อ route จริงทุกหน้า",
            "en": "Sidebar and page buttons connect to real demo routes."
          }
        ]
      }
    ],
    "rows": [
      {
        "name": "Core Competency Assessment",
        "status": "In Progress",
        "owner": "Nattawan",
        "progress": "60%"
      },
      {
        "name": "Functional Skill Assessment",
        "status": "Pending",
        "owner": "Somchai",
        "progress": "0%"
      },
      {
        "name": "Manager Evaluation",
        "status": "Completed",
        "owner": "Manager",
        "progress": "100%"
      }
    ],
    "actions": [
      {
        "label": {
          "th": "เริ่มทำแบบประเมิน",
          "en": "Start Assessment"
        },
        "href": "/employee/my-assessment/assessment-form"
      },
      {
        "label": {
          "th": "ประวัติการประเมิน",
          "en": "Assessment History"
        },
        "href": "/employee/my-assessment/history"
      }
    ],
    "tags": [
      "assessment"
    ]
  },
  "employee-my-assessment-assessment-form": {
    "id": "employee-my-assessment-assessment-form",
    "role": "employee",
    "path": "/employee/my-assessment/assessment-form",
    "title": {
      "th": "แบบฟอร์มประเมิน",
      "en": "Assessment Form"
    },
    "description": {
      "th": "หน้าแบบฟอร์มประเมินสำหรับ Employee ใช้ดูข้อมูล ทำรายการ และเชื่อมต่อไปยัง Workflow ที่เกี่ยวข้องในระบบ โดย Admin เป็นผู้ assign เฉพาะ Assessment",
      "en": "Assessment Form page for employees to review information, perform actions, and continue the related workflow. Assessment assignment is controlled by Admin."
    },
    "kpis": [
      {
        "label": {
          "th": "รอบปัจจุบัน",
          "en": "Active Cycle"
        },
        "value": "Q2/2026",
        "trend": "Active"
      },
      {
        "label": {
          "th": "ทำเสร็จแล้ว",
          "en": "Completed"
        },
        "value": "18",
        "trend": "+4"
      },
      {
        "label": {
          "th": "รอดำเนินการ",
          "en": "Pending"
        },
        "value": "6",
        "trend": "Due soon"
      },
      {
        "label": {
          "th": "เกินกำหนด",
          "en": "Overdue"
        },
        "value": "2",
        "trend": "Alert"
      }
    ],
    "sections": [
      {
        "title": {
          "th": "ภาพรวมหน้า",
          "en": "Page Overview"
        },
        "body": {
          "th": "หน้านี้ออกแบบเป็น card-based layout ตามโครง prototype ใช้สำหรับดูข้อมูลการประเมิน พร้อมปุ่มเชื่อมต่อไปยังขั้นตอนถัดไป",
          "en": "This page uses the card-based prototype layout to show assessment information and continue to the next workflow."
        },
        "items": [
          {
            "th": "แสดง KPI cards ด้านบนเพื่อสรุปสถานะสำคัญ",
            "en": "Top KPI cards summarize important status values."
          },
          {
            "th": "ใช้ตารางหรือการ์ดรายการสำหรับข้อมูลหลัก",
            "en": "Tables or list cards display the main records."
          },
          {
            "th": "มีปุ่ม Action เพื่อกดไปหน้าถัดไปใน Demo",
            "en": "Action buttons navigate to related demo pages."
          }
        ]
      },
      {
        "title": {
          "th": "ข้อมูลตัวอย่างสำหรับ Demo",
          "en": "Demo Data"
        },
        "body": {
          "th": "ข้อมูลทั้งหมดเป็น mock data เพื่อใช้ทดสอบ flow ก่อนเชื่อมต่อ backend จริง",
          "en": "All information is mock data for testing the workflow before backend integration."
        },
        "items": [
          {
            "th": "รองรับภาษาไทยและอังกฤษผ่านปุ่มใน Topbar",
            "en": "Thai and English are supported from the Topbar toggle."
          },
          {
            "th": "รองรับธีมสว่างและมืดผ่าน Theme Toggle",
            "en": "Light and dark themes are supported from the Theme Toggle."
          },
          {
            "th": "Sidebar และปุ่มในหน้าเชื่อมต่อ route จริงทุกหน้า",
            "en": "Sidebar and page buttons connect to real demo routes."
          }
        ]
      }
    ],
    "rows": [
      {
        "name": "Core Competency Assessment",
        "status": "In Progress",
        "owner": "Nattawan",
        "progress": "60%"
      },
      {
        "name": "Functional Skill Assessment",
        "status": "Pending",
        "owner": "Somchai",
        "progress": "0%"
      },
      {
        "name": "Manager Evaluation",
        "status": "Completed",
        "owner": "Manager",
        "progress": "100%"
      }
    ],
    "actions": [
      {
        "label": {
          "th": "ส่งแบบประเมิน",
          "en": "Submit Assessment"
        },
        "href": "/employee/my-assessment/assessment-submitted"
      },
      {
        "label": {
          "th": "บันทึกแบบร่าง",
          "en": "Save Draft"
        },
        "href": "/employee/my-assessment"
      }
    ],
    "tags": [
      "assessment"
    ]
  },
  "employee-my-assessment-assessment-submitted": {
    "id": "employee-my-assessment-assessment-submitted",
    "role": "employee",
    "path": "/employee/my-assessment/assessment-submitted",
    "title": {
      "th": "ส่งแบบประเมินแล้ว",
      "en": "Assessment Submitted"
    },
    "description": {
      "th": "หน้าส่งแบบประเมินแล้วสำหรับ Employee ใช้ดูข้อมูล ทำรายการ และเชื่อมต่อไปยัง Workflow ที่เกี่ยวข้องในระบบ โดย Admin เป็นผู้ assign เฉพาะ Assessment",
      "en": "Assessment Submitted page for employees to review information, perform actions, and continue the related workflow. Assessment assignment is controlled by Admin."
    },
    "kpis": [
      {
        "label": {
          "th": "รอบปัจจุบัน",
          "en": "Active Cycle"
        },
        "value": "Q2/2026",
        "trend": "Active"
      },
      {
        "label": {
          "th": "ทำเสร็จแล้ว",
          "en": "Completed"
        },
        "value": "18",
        "trend": "+4"
      },
      {
        "label": {
          "th": "รอดำเนินการ",
          "en": "Pending"
        },
        "value": "6",
        "trend": "Due soon"
      },
      {
        "label": {
          "th": "เกินกำหนด",
          "en": "Overdue"
        },
        "value": "2",
        "trend": "Alert"
      }
    ],
    "sections": [
      {
        "title": {
          "th": "ภาพรวมหน้า",
          "en": "Page Overview"
        },
        "body": {
          "th": "หน้านี้ออกแบบเป็น card-based layout ตามโครง prototype ใช้สำหรับดูข้อมูลการประเมิน พร้อมปุ่มเชื่อมต่อไปยังขั้นตอนถัดไป",
          "en": "This page uses the card-based prototype layout to show assessment information and continue to the next workflow."
        },
        "items": [
          {
            "th": "แสดง KPI cards ด้านบนเพื่อสรุปสถานะสำคัญ",
            "en": "Top KPI cards summarize important status values."
          },
          {
            "th": "ใช้ตารางหรือการ์ดรายการสำหรับข้อมูลหลัก",
            "en": "Tables or list cards display the main records."
          },
          {
            "th": "มีปุ่ม Action เพื่อกดไปหน้าถัดไปใน Demo",
            "en": "Action buttons navigate to related demo pages."
          }
        ]
      },
      {
        "title": {
          "th": "ข้อมูลตัวอย่างสำหรับ Demo",
          "en": "Demo Data"
        },
        "body": {
          "th": "ข้อมูลทั้งหมดเป็น mock data เพื่อใช้ทดสอบ flow ก่อนเชื่อมต่อ backend จริง",
          "en": "All information is mock data for testing the workflow before backend integration."
        },
        "items": [
          {
            "th": "รองรับภาษาไทยและอังกฤษผ่านปุ่มใน Topbar",
            "en": "Thai and English are supported from the Topbar toggle."
          },
          {
            "th": "รองรับธีมสว่างและมืดผ่าน Theme Toggle",
            "en": "Light and dark themes are supported from the Theme Toggle."
          },
          {
            "th": "Sidebar และปุ่มในหน้าเชื่อมต่อ route จริงทุกหน้า",
            "en": "Sidebar and page buttons connect to real demo routes."
          }
        ]
      }
    ],
    "rows": [
      {
        "name": "Core Competency Assessment",
        "status": "In Progress",
        "owner": "Nattawan",
        "progress": "60%"
      },
      {
        "name": "Functional Skill Assessment",
        "status": "Pending",
        "owner": "Somchai",
        "progress": "0%"
      },
      {
        "name": "Manager Evaluation",
        "status": "Completed",
        "owner": "Manager",
        "progress": "100%"
      }
    ],
    "actions": [
      {
        "label": {
          "th": "กลับ Dashboard",
          "en": "Back to Dashboard"
        },
        "href": "/employee/dashboard"
      },
      {
        "label": {
          "th": "ไป Learning",
          "en": "Go to Learning"
        },
        "href": "/employee/my-learning"
      }
    ],
    "tags": [
      "assessment"
    ]
  },
  "employee-my-assessment-history": {
    "id": "employee-my-assessment-history",
    "role": "employee",
    "path": "/employee/my-assessment/history",
    "title": {
      "th": "ประวัติการประเมิน",
      "en": "Assessment History"
    },
    "description": {
      "th": "หน้าประวัติการประเมินสำหรับ Employee ใช้ดูข้อมูล ทำรายการ และเชื่อมต่อไปยัง Workflow ที่เกี่ยวข้องในระบบ โดย Admin เป็นผู้ assign เฉพาะ Assessment",
      "en": "Assessment History page for employees to review information, perform actions, and continue the related workflow. Assessment assignment is controlled by Admin."
    },
    "kpis": [
      {
        "label": {
          "th": "รอบปัจจุบัน",
          "en": "Active Cycle"
        },
        "value": "Q2/2026",
        "trend": "Active"
      },
      {
        "label": {
          "th": "ทำเสร็จแล้ว",
          "en": "Completed"
        },
        "value": "18",
        "trend": "+4"
      },
      {
        "label": {
          "th": "รอดำเนินการ",
          "en": "Pending"
        },
        "value": "6",
        "trend": "Due soon"
      },
      {
        "label": {
          "th": "เกินกำหนด",
          "en": "Overdue"
        },
        "value": "2",
        "trend": "Alert"
      }
    ],
    "sections": [
      {
        "title": {
          "th": "ภาพรวมหน้า",
          "en": "Page Overview"
        },
        "body": {
          "th": "หน้านี้ออกแบบเป็น card-based layout ตามโครง prototype ใช้สำหรับดูข้อมูลการประเมิน พร้อมปุ่มเชื่อมต่อไปยังขั้นตอนถัดไป",
          "en": "This page uses the card-based prototype layout to show assessment information and continue to the next workflow."
        },
        "items": [
          {
            "th": "แสดง KPI cards ด้านบนเพื่อสรุปสถานะสำคัญ",
            "en": "Top KPI cards summarize important status values."
          },
          {
            "th": "ใช้ตารางหรือการ์ดรายการสำหรับข้อมูลหลัก",
            "en": "Tables or list cards display the main records."
          },
          {
            "th": "มีปุ่ม Action เพื่อกดไปหน้าถัดไปใน Demo",
            "en": "Action buttons navigate to related demo pages."
          }
        ]
      },
      {
        "title": {
          "th": "ข้อมูลตัวอย่างสำหรับ Demo",
          "en": "Demo Data"
        },
        "body": {
          "th": "ข้อมูลทั้งหมดเป็น mock data เพื่อใช้ทดสอบ flow ก่อนเชื่อมต่อ backend จริง",
          "en": "All information is mock data for testing the workflow before backend integration."
        },
        "items": [
          {
            "th": "รองรับภาษาไทยและอังกฤษผ่านปุ่มใน Topbar",
            "en": "Thai and English are supported from the Topbar toggle."
          },
          {
            "th": "รองรับธีมสว่างและมืดผ่าน Theme Toggle",
            "en": "Light and dark themes are supported from the Theme Toggle."
          },
          {
            "th": "Sidebar และปุ่มในหน้าเชื่อมต่อ route จริงทุกหน้า",
            "en": "Sidebar and page buttons connect to real demo routes."
          }
        ]
      }
    ],
    "rows": [
      {
        "name": "Core Competency Assessment",
        "status": "In Progress",
        "owner": "Nattawan",
        "progress": "60%"
      },
      {
        "name": "Functional Skill Assessment",
        "status": "Pending",
        "owner": "Somchai",
        "progress": "0%"
      },
      {
        "name": "Manager Evaluation",
        "status": "Completed",
        "owner": "Manager",
        "progress": "100%"
      }
    ],
    "actions": [
      {
        "label": {
          "th": "กลับ Dashboard",
          "en": "Back to Dashboard"
        },
        "href": "/employee/dashboard"
      },
      {
        "label": {
          "th": "ไป Learning",
          "en": "Go to Learning"
        },
        "href": "/employee/my-learning"
      }
    ],
    "tags": [
      "assessment"
    ]
  },
  "employee-my-competency-profile": {
    "id": "employee-my-competency-profile",
    "role": "employee",
    "path": "/employee/my-competency-profile",
    "title": {
      "th": "โปรไฟล์สมรรถนะของฉัน",
      "en": "My Competency Profile"
    },
    "description": {
      "th": "หน้าโปรไฟล์สมรรถนะของฉันสำหรับ Employee ใช้ดูข้อมูล ทำรายการ และเชื่อมต่อไปยัง Workflow ที่เกี่ยวข้องในระบบ",
      "en": "My Competency Profile page for employees to review information, perform actions, and continue the related workflow."
    },
    "kpis": [
      {
        "label": {
          "th": "คะแนนเฉลี่ย",
          "en": "Average Score"
        },
        "value": "3.2",
        "trend": "/4"
      },
      {
        "label": {
          "th": "ช่องว่างระดับสูง",
          "en": "High Gap"
        },
        "value": "2",
        "trend": "Priority"
      },
      {
        "label": {
          "th": "จุดแข็ง",
          "en": "Strengths"
        },
        "value": "4",
        "trend": "Top"
      },
      {
        "label": {
          "th": "ข้อมูลเชิงลึกจาก AI",
          "en": "AI Insights"
        },
        "value": "7",
        "trend": "Ready"
      }
    ],
    "sections": [
      {
        "title": {
          "th": "ภาพรวมหน้า",
          "en": "Page Overview"
        },
        "body": {
          "th": "หน้านี้ออกแบบเป็น card-based layout ตามโครง prototype ใช้สำหรับดูข้อมูลสมรรถนะ พร้อมปุ่มเชื่อมต่อไปยังขั้นตอนถัดไป",
          "en": "This page uses the card-based prototype layout to show competency information and continue to the next workflow."
        },
        "items": [
          {
            "th": "แสดง KPI cards ด้านบนเพื่อสรุปสถานะสำคัญ",
            "en": "Top KPI cards summarize important status values."
          },
          {
            "th": "ใช้ตารางหรือการ์ดรายการสำหรับข้อมูลหลัก",
            "en": "Tables or list cards display the main records."
          },
          {
            "th": "มีปุ่ม Action เพื่อกดไปหน้าถัดไปใน Demo",
            "en": "Action buttons navigate to related demo pages."
          }
        ]
      },
      {
        "title": {
          "th": "ข้อมูลตัวอย่างสำหรับ Demo",
          "en": "Demo Data"
        },
        "body": {
          "th": "ข้อมูลทั้งหมดเป็น mock data เพื่อใช้ทดสอบ flow ก่อนเชื่อมต่อ backend จริง",
          "en": "All information is mock data for testing the workflow before backend integration."
        },
        "items": [
          {
            "th": "รองรับภาษาไทยและอังกฤษผ่านปุ่มใน Topbar",
            "en": "Thai and English are supported from the Topbar toggle."
          },
          {
            "th": "รองรับธีมสว่างและมืดผ่าน Theme Toggle",
            "en": "Light and dark themes are supported from the Theme Toggle."
          },
          {
            "th": "Sidebar และปุ่มในหน้าเชื่อมต่อ route จริงทุกหน้า",
            "en": "Sidebar and page buttons connect to real demo routes."
          }
        ]
      },
      {
        "title": {
          "th": "AI Recommendation Logic",
          "en": "AI Recommendation Logic"
        },
        "body": {
          "th": "หลัง Assessment ระบบจะคำนวณคะแนนและ Gap แล้วใช้ AI แนะนำ IDP และคอร์สที่เหมาะสม โดย Employee สามารถเลือกลงเรียนเองได้",
          "en": "After assessment, the system calculates scores and gaps, then uses AI to recommend suitable IDPs and courses. Employees can self-enroll."
        },
        "items": [
          {
            "th": "Competency Gap → AI Insight → Recommended IDP",
            "en": "Competency Gap → AI Insight → Recommended IDP"
          },
          {
            "th": "Competency-Course Mapping → AI Recommended Courses",
            "en": "Competency-Course Mapping → AI Recommended Courses"
          },
          {
            "th": "Employee Self-enrollment + Manager Tracking",
            "en": "Employee self-enrollment + manager tracking"
          }
        ]
      }
    ],
    "rows": [
      {
        "name": "Create Impact",
        "status": "Strength",
        "owner": "Core",
        "progress": "3.8/4"
      },
      {
        "name": "Take Ownership",
        "status": "Medium Gap",
        "owner": "Core",
        "progress": "2.7/4"
      },
      {
        "name": "Project Execution",
        "status": "High Gap",
        "owner": "Functional",
        "progress": "2.0/4"
      }
    ],
    "actions": [
      {
        "label": {
          "th": "ดู Gap Analysis",
          "en": "View Gap Analysis"
        },
        "href": "/employee/my-competency-profile/gap-analysis"
      },
      {
        "label": {
          "th": "ดู IDP ที่ AI แนะนำ",
          "en": "View AI IDP"
        },
        "href": "/employee/my-idp"
      }
    ],
    "tags": [
      "competency"
    ]
  },
  "employee-my-competency-profile-competency-detail": {
    "id": "employee-my-competency-profile-competency-detail",
    "role": "employee",
    "path": "/employee/my-competency-profile/competency-detail",
    "title": {
      "th": "รายละเอียดสมรรถนะ",
      "en": "Competency Detail"
    },
    "description": {
      "th": "หน้ารายละเอียดสมรรถนะสำหรับ Employee ใช้ดูข้อมูล ทำรายการ และเชื่อมต่อไปยัง Workflow ที่เกี่ยวข้องในระบบ",
      "en": "Competency Detail page for employees to review information, perform actions, and continue the related workflow."
    },
    "kpis": [
      {
        "label": {
          "th": "Average Score",
          "en": "Average Score"
        },
        "value": "3.2",
        "trend": "/4"
      },
      {
        "label": {
          "th": "High Gap",
          "en": "High Gap"
        },
        "value": "2",
        "trend": "Priority"
      },
      {
        "label": {
          "th": "Strengths",
          "en": "Strengths"
        },
        "value": "4",
        "trend": "Top"
      },
      {
        "label": {
          "th": "AI Insights",
          "en": "AI Insights"
        },
        "value": "7",
        "trend": "Ready"
      }
    ],
    "sections": [
      {
        "title": {
          "th": "ภาพรวมหน้า",
          "en": "Page Overview"
        },
        "body": {
          "th": "หน้านี้ออกแบบเป็น card-based layout ตามโครง prototype ใช้สำหรับดูข้อมูลสมรรถนะ พร้อมปุ่มเชื่อมต่อไปยังขั้นตอนถัดไป",
          "en": "This page uses the card-based prototype layout to show competency information and continue to the next workflow."
        },
        "items": [
          {
            "th": "แสดง KPI cards ด้านบนเพื่อสรุปสถานะสำคัญ",
            "en": "Top KPI cards summarize important status values."
          },
          {
            "th": "ใช้ตารางหรือการ์ดรายการสำหรับข้อมูลหลัก",
            "en": "Tables or list cards display the main records."
          },
          {
            "th": "มีปุ่ม Action เพื่อกดไปหน้าถัดไปใน Demo",
            "en": "Action buttons navigate to related demo pages."
          }
        ]
      },
      {
        "title": {
          "th": "ข้อมูลตัวอย่างสำหรับ Demo",
          "en": "Demo Data"
        },
        "body": {
          "th": "ข้อมูลทั้งหมดเป็น mock data เพื่อใช้ทดสอบ flow ก่อนเชื่อมต่อ backend จริง",
          "en": "All information is mock data for testing the workflow before backend integration."
        },
        "items": [
          {
            "th": "รองรับภาษาไทยและอังกฤษผ่านปุ่มใน Topbar",
            "en": "Thai and English are supported from the Topbar toggle."
          },
          {
            "th": "รองรับธีมสว่างและมืดผ่าน Theme Toggle",
            "en": "Light and dark themes are supported from the Theme Toggle."
          },
          {
            "th": "Sidebar และปุ่มในหน้าเชื่อมต่อ route จริงทุกหน้า",
            "en": "Sidebar and page buttons connect to real demo routes."
          }
        ]
      },
      {
        "title": {
          "th": "AI Recommendation Logic",
          "en": "AI Recommendation Logic"
        },
        "body": {
          "th": "หลัง Assessment ระบบจะคำนวณคะแนนและ Gap แล้วใช้ AI แนะนำ IDP และคอร์สที่เหมาะสม โดย Employee สามารถเลือกลงเรียนเองได้",
          "en": "After assessment, the system calculates scores and gaps, then uses AI to recommend suitable IDPs and courses. Employees can self-enroll."
        },
        "items": [
          {
            "th": "Competency Gap → AI Insight → Recommended IDP",
            "en": "Competency Gap → AI Insight → Recommended IDP"
          },
          {
            "th": "Competency-Course Mapping → AI Recommended Courses",
            "en": "Competency-Course Mapping → AI Recommended Courses"
          },
          {
            "th": "Employee Self-enrollment + Manager Tracking",
            "en": "Employee self-enrollment + manager tracking"
          }
        ]
      }
    ],
    "rows": [
      {
        "name": "Create Impact",
        "status": "Strength",
        "owner": "Core",
        "progress": "3.8/4"
      },
      {
        "name": "Take Ownership",
        "status": "Medium Gap",
        "owner": "Core",
        "progress": "2.7/4"
      },
      {
        "name": "Project Execution",
        "status": "High Gap",
        "owner": "Functional",
        "progress": "2.0/4"
      }
    ],
    "actions": [
      {
        "label": {
          "th": "ดู Gap Analysis",
          "en": "View Gap Analysis"
        },
        "href": "/employee/my-competency-profile/gap-analysis"
      },
      {
        "label": {
          "th": "ดู IDP ที่ AI แนะนำ",
          "en": "View AI IDP"
        },
        "href": "/employee/my-idp"
      }
    ],
    "tags": [
      "competency"
    ]
  },
  "employee-my-competency-profile-gap-analysis": {
    "id": "employee-my-competency-profile-gap-analysis",
    "role": "employee",
    "path": "/employee/my-competency-profile/gap-analysis",
    "title": {
      "th": "รายละเอียดการวิเคราะห์ช่องว่าง",
      "en": "Gap Analysis Detail"
    },
    "description": {
      "th": "หน้ารายละเอียดการวิเคราะห์ช่องว่างสำหรับ Employee ใช้ดูข้อมูล ทำรายการ และเชื่อมต่อไปยัง Workflow ที่เกี่ยวข้องในระบบ โดยรองรับ AI วิเคราะห์ Gap และแนะนำ IDP / คอร์สเรียนอัตโนมัติ",
      "en": "Gap Analysis Detail page for employees to review information, perform actions, and continue the related workflow. It includes AI gap analysis and automatic IDP/course recommendations."
    },
    "kpis": [
      {
        "label": {
          "th": "Average Score",
          "en": "Average Score"
        },
        "value": "3.2",
        "trend": "/4"
      },
      {
        "label": {
          "th": "High Gap",
          "en": "High Gap"
        },
        "value": "2",
        "trend": "Priority"
      },
      {
        "label": {
          "th": "Strengths",
          "en": "Strengths"
        },
        "value": "4",
        "trend": "Top"
      },
      {
        "label": {
          "th": "AI Insights",
          "en": "AI Insights"
        },
        "value": "7",
        "trend": "Ready"
      }
    ],
    "sections": [
      {
        "title": {
          "th": "ภาพรวมหน้า",
          "en": "Page Overview"
        },
        "body": {
          "th": "หน้านี้ออกแบบเป็น card-based layout ตามโครง prototype ใช้สำหรับดูข้อมูลสมรรถนะ, ช่องว่างสมรรถนะ พร้อมปุ่มเชื่อมต่อไปยังขั้นตอนถัดไป",
          "en": "This page uses the card-based prototype layout to show competency, competency gap information and continue to the next workflow."
        },
        "items": [
          {
            "th": "แสดง KPI cards ด้านบนเพื่อสรุปสถานะสำคัญ",
            "en": "Top KPI cards summarize important status values."
          },
          {
            "th": "ใช้ตารางหรือการ์ดรายการสำหรับข้อมูลหลัก",
            "en": "Tables or list cards display the main records."
          },
          {
            "th": "มีปุ่ม Action เพื่อกดไปหน้าถัดไปใน Demo",
            "en": "Action buttons navigate to related demo pages."
          }
        ]
      },
      {
        "title": {
          "th": "ข้อมูลตัวอย่างสำหรับ Demo",
          "en": "Demo Data"
        },
        "body": {
          "th": "ข้อมูลทั้งหมดเป็น mock data เพื่อใช้ทดสอบ flow ก่อนเชื่อมต่อ backend จริง",
          "en": "All information is mock data for testing the workflow before backend integration."
        },
        "items": [
          {
            "th": "รองรับภาษาไทยและอังกฤษผ่านปุ่มใน Topbar",
            "en": "Thai and English are supported from the Topbar toggle."
          },
          {
            "th": "รองรับธีมสว่างและมืดผ่าน Theme Toggle",
            "en": "Light and dark themes are supported from the Theme Toggle."
          },
          {
            "th": "Sidebar และปุ่มในหน้าเชื่อมต่อ route จริงทุกหน้า",
            "en": "Sidebar and page buttons connect to real demo routes."
          }
        ]
      },
      {
        "title": {
          "th": "AI Recommendation Logic",
          "en": "AI Recommendation Logic"
        },
        "body": {
          "th": "หลัง Assessment ระบบจะคำนวณคะแนนและ Gap แล้วใช้ AI แนะนำ IDP และคอร์สที่เหมาะสม โดย Employee สามารถเลือกลงเรียนเองได้",
          "en": "After assessment, the system calculates scores and gaps, then uses AI to recommend suitable IDPs and courses. Employees can self-enroll."
        },
        "items": [
          {
            "th": "Competency Gap → AI Insight → Recommended IDP",
            "en": "Competency Gap → AI Insight → Recommended IDP"
          },
          {
            "th": "Competency-Course Mapping → AI Recommended Courses",
            "en": "Competency-Course Mapping → AI Recommended Courses"
          },
          {
            "th": "Employee Self-enrollment + Manager Tracking",
            "en": "Employee self-enrollment + manager tracking"
          }
        ]
      }
    ],
    "rows": [
      {
        "name": "Create Impact",
        "status": "Strength",
        "owner": "Core",
        "progress": "3.8/4"
      },
      {
        "name": "Take Ownership",
        "status": "Medium Gap",
        "owner": "Core",
        "progress": "2.7/4"
      },
      {
        "name": "Project Execution",
        "status": "High Gap",
        "owner": "Functional",
        "progress": "2.0/4"
      }
    ],
    "actions": [
      {
        "label": {
          "th": "ดู Gap Analysis",
          "en": "View Gap Analysis"
        },
        "href": "/employee/my-competency-profile/gap-analysis"
      },
      {
        "label": {
          "th": "ดู IDP ที่ AI แนะนำ",
          "en": "View AI IDP"
        },
        "href": "/employee/my-idp"
      }
    ],
    "tags": [
      "competency",
      "competency gap"
    ]
  },
  "employee-my-idp": {
    "id": "employee-my-idp",
    "role": "employee",
    "path": "/employee/my-idp",
    "title": {
      "th": "แผนพัฒนารายบุคคลของฉัน",
      "en": "My IDP"
    },
    "description": {
      "th": "หน้าแผนพัฒนารายบุคคลของฉันสำหรับ Employee ใช้ดูข้อมูล ทำรายการ และเชื่อมต่อไปยัง Workflow ที่เกี่ยวข้องในระบบ โดยรองรับ AI วิเคราะห์ Gap และแนะนำ IDP / คอร์สเรียนอัตโนมัติ",
      "en": "My IDP page for employees to review information, perform actions, and continue the related workflow. It includes AI gap analysis and automatic IDP/course recommendations."
    },
    "kpis": [
      {
        "label": {
          "th": "AI แนะนำ",
          "en": "AI Recommended"
        },
        "value": "5",
        "trend": "Plans"
      },
      {
        "label": {
          "th": "กำลังดำเนินการ",
          "en": "In Progress"
        },
        "value": "68%",
        "trend": "+15%"
      },
      {
        "label": {
          "th": "หลักฐาน",
          "en": "Evidence"
        },
        "value": "12",
        "trend": "Files"
      },
      {
        "label": {
          "th": "เกินกำหนด",
          "en": "Overdue"
        },
        "value": "1",
        "trend": "Need review"
      }
    ],
    "sections": [
      {
        "title": {
          "th": "ภาพรวมหน้า",
          "en": "Page Overview"
        },
        "body": {
          "th": "หน้านี้ออกแบบเป็น card-based layout ตามโครง prototype ใช้สำหรับดูข้อมูลแผนพัฒนา พร้อมปุ่มเชื่อมต่อไปยังขั้นตอนถัดไป",
          "en": "This page uses the card-based prototype layout to show individual development plan information and continue to the next workflow."
        },
        "items": [
          {
            "th": "แสดง KPI cards ด้านบนเพื่อสรุปสถานะสำคัญ",
            "en": "Top KPI cards summarize important status values."
          },
          {
            "th": "ใช้ตารางหรือการ์ดรายการสำหรับข้อมูลหลัก",
            "en": "Tables or list cards display the main records."
          },
          {
            "th": "มีปุ่ม Action เพื่อกดไปหน้าถัดไปใน Demo",
            "en": "Action buttons navigate to related demo pages."
          }
        ]
      },
      {
        "title": {
          "th": "ข้อมูลตัวอย่างสำหรับ Demo",
          "en": "Demo Data"
        },
        "body": {
          "th": "ข้อมูลทั้งหมดเป็น mock data เพื่อใช้ทดสอบ flow ก่อนเชื่อมต่อ backend จริง",
          "en": "All information is mock data for testing the workflow before backend integration."
        },
        "items": [
          {
            "th": "รองรับภาษาไทยและอังกฤษผ่านปุ่มใน Topbar",
            "en": "Thai and English are supported from the Topbar toggle."
          },
          {
            "th": "รองรับธีมสว่างและมืดผ่าน Theme Toggle",
            "en": "Light and dark themes are supported from the Theme Toggle."
          },
          {
            "th": "Sidebar และปุ่มในหน้าเชื่อมต่อ route จริงทุกหน้า",
            "en": "Sidebar and page buttons connect to real demo routes."
          }
        ]
      },
      {
        "title": {
          "th": "หลักการแนะนำโดย AI",
          "en": "AI Recommendation Logic"
        },
        "body": {
          "th": "หลัง Assessment ระบบจะคำนวณคะแนนและ Gap แล้วใช้ AI แนะนำ IDP และคอร์สที่เหมาะสม โดย Employee สามารถเลือกลงเรียนเองได้",
          "en": "After assessment, the system calculates scores and gaps, then uses AI to recommend suitable IDPs and courses. Employees can self-enroll."
        },
        "items": [
          {
            "th": "Competency Gap → AI Insight → Recommended IDP",
            "en": "Competency Gap → AI Insight → Recommended IDP"
          },
          {
            "th": "Competency-Course Mapping → AI Recommended Courses",
            "en": "Competency-Course Mapping → AI Recommended Courses"
          },
          {
            "th": "Employee Self-enrollment + Manager Tracking",
            "en": "Employee self-enrollment + manager tracking"
          }
        ]
      }
    ],
    "rows": [
      {
        "name": "Project Planning Development",
        "status": "In Progress",
        "owner": "AI Recommended",
        "progress": "65%"
      },
      {
        "name": "Coaching: Take Ownership",
        "status": "Not Started",
        "owner": "Manager",
        "progress": "0%"
      },
      {
        "name": "OJT: Quality Delivery",
        "status": "Completed",
        "owner": "Employee",
        "progress": "100%"
      }
    ],
    "actions": [
      {
        "label": {
          "th": "อัปเดตความคืบหน้า",
          "en": "Update Progress"
        },
        "href": "/employee/my-idp/activity-detail"
      },
      {
        "label": {
          "th": "ดูคอร์สที่เกี่ยวข้อง",
          "en": "View Related Courses"
        },
        "href": "/employee/my-learning"
      }
    ],
    "tags": [
      "individual development plan"
    ]
  },
  "employee-my-idp-idp-detail": {
    "id": "employee-my-idp-idp-detail",
    "role": "employee",
    "path": "/employee/my-idp/idp-detail",
    "title": {
      "th": "รายละเอียด IDP",
      "en": "IDP Detail"
    },
    "description": {
      "th": "หน้ารายละเอียด IDPสำหรับ Employee ใช้ดูข้อมูล ทำรายการ และเชื่อมต่อไปยัง Workflow ที่เกี่ยวข้องในระบบ โดยรองรับ AI วิเคราะห์ Gap และแนะนำ IDP / คอร์สเรียนอัตโนมัติ",
      "en": "IDP Detail page for employees to review information, perform actions, and continue the related workflow. It includes AI gap analysis and automatic IDP/course recommendations."
    },
    "kpis": [
      {
        "label": {
          "th": "AI Recommended",
          "en": "AI Recommended"
        },
        "value": "5",
        "trend": "Plans"
      },
      {
        "label": {
          "th": "In Progress",
          "en": "In Progress"
        },
        "value": "68%",
        "trend": "+15%"
      },
      {
        "label": {
          "th": "Evidence",
          "en": "Evidence"
        },
        "value": "12",
        "trend": "Files"
      },
      {
        "label": {
          "th": "Overdue",
          "en": "Overdue"
        },
        "value": "1",
        "trend": "Need review"
      }
    ],
    "sections": [
      {
        "title": {
          "th": "ภาพรวมหน้า",
          "en": "Page Overview"
        },
        "body": {
          "th": "หน้านี้ออกแบบเป็น card-based layout ตามโครง prototype ใช้สำหรับดูข้อมูลแผนพัฒนา พร้อมปุ่มเชื่อมต่อไปยังขั้นตอนถัดไป",
          "en": "This page uses the card-based prototype layout to show individual development plan information and continue to the next workflow."
        },
        "items": [
          {
            "th": "แสดง KPI cards ด้านบนเพื่อสรุปสถานะสำคัญ",
            "en": "Top KPI cards summarize important status values."
          },
          {
            "th": "ใช้ตารางหรือการ์ดรายการสำหรับข้อมูลหลัก",
            "en": "Tables or list cards display the main records."
          },
          {
            "th": "มีปุ่ม Action เพื่อกดไปหน้าถัดไปใน Demo",
            "en": "Action buttons navigate to related demo pages."
          }
        ]
      },
      {
        "title": {
          "th": "ข้อมูลตัวอย่างสำหรับ Demo",
          "en": "Demo Data"
        },
        "body": {
          "th": "ข้อมูลทั้งหมดเป็น mock data เพื่อใช้ทดสอบ flow ก่อนเชื่อมต่อ backend จริง",
          "en": "All information is mock data for testing the workflow before backend integration."
        },
        "items": [
          {
            "th": "รองรับภาษาไทยและอังกฤษผ่านปุ่มใน Topbar",
            "en": "Thai and English are supported from the Topbar toggle."
          },
          {
            "th": "รองรับธีมสว่างและมืดผ่าน Theme Toggle",
            "en": "Light and dark themes are supported from the Theme Toggle."
          },
          {
            "th": "Sidebar และปุ่มในหน้าเชื่อมต่อ route จริงทุกหน้า",
            "en": "Sidebar and page buttons connect to real demo routes."
          }
        ]
      },
      {
        "title": {
          "th": "AI Recommendation Logic",
          "en": "AI Recommendation Logic"
        },
        "body": {
          "th": "หลัง Assessment ระบบจะคำนวณคะแนนและ Gap แล้วใช้ AI แนะนำ IDP และคอร์สที่เหมาะสม โดย Employee สามารถเลือกลงเรียนเองได้",
          "en": "After assessment, the system calculates scores and gaps, then uses AI to recommend suitable IDPs and courses. Employees can self-enroll."
        },
        "items": [
          {
            "th": "Competency Gap → AI Insight → Recommended IDP",
            "en": "Competency Gap → AI Insight → Recommended IDP"
          },
          {
            "th": "Competency-Course Mapping → AI Recommended Courses",
            "en": "Competency-Course Mapping → AI Recommended Courses"
          },
          {
            "th": "Employee Self-enrollment + Manager Tracking",
            "en": "Employee self-enrollment + manager tracking"
          }
        ]
      }
    ],
    "rows": [
      {
        "name": "Project Planning Development",
        "status": "In Progress",
        "owner": "AI Recommended",
        "progress": "65%"
      },
      {
        "name": "Coaching: Take Ownership",
        "status": "Not Started",
        "owner": "Manager",
        "progress": "0%"
      },
      {
        "name": "OJT: Quality Delivery",
        "status": "Completed",
        "owner": "Employee",
        "progress": "100%"
      }
    ],
    "actions": [
      {
        "label": {
          "th": "อัปเดตความคืบหน้า",
          "en": "Update Progress"
        },
        "href": "/employee/my-idp/activity-detail"
      },
      {
        "label": {
          "th": "ดูคอร์สที่เกี่ยวข้อง",
          "en": "View Related Courses"
        },
        "href": "/employee/my-learning"
      }
    ],
    "tags": [
      "individual development plan"
    ]
  },
  "employee-my-idp-activity-detail": {
    "id": "employee-my-idp-activity-detail",
    "role": "employee",
    "path": "/employee/my-idp/activity-detail",
    "title": {
      "th": "รายละเอียดกิจกรรม IDP",
      "en": "IDP Activity Detail"
    },
    "description": {
      "th": "หน้ารายละเอียดกิจกรรม IDPสำหรับ Employee ใช้ดูข้อมูล ทำรายการ และเชื่อมต่อไปยัง Workflow ที่เกี่ยวข้องในระบบ โดยรองรับ AI วิเคราะห์ Gap และแนะนำ IDP / คอร์สเรียนอัตโนมัติ",
      "en": "IDP Activity Detail page for employees to review information, perform actions, and continue the related workflow. It includes AI gap analysis and automatic IDP/course recommendations."
    },
    "kpis": [
      {
        "label": {
          "th": "AI Recommended",
          "en": "AI Recommended"
        },
        "value": "5",
        "trend": "Plans"
      },
      {
        "label": {
          "th": "In Progress",
          "en": "In Progress"
        },
        "value": "68%",
        "trend": "+15%"
      },
      {
        "label": {
          "th": "Evidence",
          "en": "Evidence"
        },
        "value": "12",
        "trend": "Files"
      },
      {
        "label": {
          "th": "Overdue",
          "en": "Overdue"
        },
        "value": "1",
        "trend": "Need review"
      }
    ],
    "sections": [
      {
        "title": {
          "th": "ภาพรวมหน้า",
          "en": "Page Overview"
        },
        "body": {
          "th": "หน้านี้ออกแบบเป็น card-based layout ตามโครง prototype ใช้สำหรับดูข้อมูลแผนพัฒนา พร้อมปุ่มเชื่อมต่อไปยังขั้นตอนถัดไป",
          "en": "This page uses the card-based prototype layout to show individual development plan information and continue to the next workflow."
        },
        "items": [
          {
            "th": "แสดง KPI cards ด้านบนเพื่อสรุปสถานะสำคัญ",
            "en": "Top KPI cards summarize important status values."
          },
          {
            "th": "ใช้ตารางหรือการ์ดรายการสำหรับข้อมูลหลัก",
            "en": "Tables or list cards display the main records."
          },
          {
            "th": "มีปุ่ม Action เพื่อกดไปหน้าถัดไปใน Demo",
            "en": "Action buttons navigate to related demo pages."
          }
        ]
      },
      {
        "title": {
          "th": "ข้อมูลตัวอย่างสำหรับ Demo",
          "en": "Demo Data"
        },
        "body": {
          "th": "ข้อมูลทั้งหมดเป็น mock data เพื่อใช้ทดสอบ flow ก่อนเชื่อมต่อ backend จริง",
          "en": "All information is mock data for testing the workflow before backend integration."
        },
        "items": [
          {
            "th": "รองรับภาษาไทยและอังกฤษผ่านปุ่มใน Topbar",
            "en": "Thai and English are supported from the Topbar toggle."
          },
          {
            "th": "รองรับธีมสว่างและมืดผ่าน Theme Toggle",
            "en": "Light and dark themes are supported from the Theme Toggle."
          },
          {
            "th": "Sidebar และปุ่มในหน้าเชื่อมต่อ route จริงทุกหน้า",
            "en": "Sidebar and page buttons connect to real demo routes."
          }
        ]
      },
      {
        "title": {
          "th": "AI Recommendation Logic",
          "en": "AI Recommendation Logic"
        },
        "body": {
          "th": "หลัง Assessment ระบบจะคำนวณคะแนนและ Gap แล้วใช้ AI แนะนำ IDP และคอร์สที่เหมาะสม โดย Employee สามารถเลือกลงเรียนเองได้",
          "en": "After assessment, the system calculates scores and gaps, then uses AI to recommend suitable IDPs and courses. Employees can self-enroll."
        },
        "items": [
          {
            "th": "Competency Gap → AI Insight → Recommended IDP",
            "en": "Competency Gap → AI Insight → Recommended IDP"
          },
          {
            "th": "Competency-Course Mapping → AI Recommended Courses",
            "en": "Competency-Course Mapping → AI Recommended Courses"
          },
          {
            "th": "Employee Self-enrollment + Manager Tracking",
            "en": "Employee self-enrollment + manager tracking"
          }
        ]
      }
    ],
    "rows": [
      {
        "name": "Project Planning Development",
        "status": "In Progress",
        "owner": "AI Recommended",
        "progress": "65%"
      },
      {
        "name": "Coaching: Take Ownership",
        "status": "Not Started",
        "owner": "Manager",
        "progress": "0%"
      },
      {
        "name": "OJT: Quality Delivery",
        "status": "Completed",
        "owner": "Employee",
        "progress": "100%"
      }
    ],
    "actions": [
      {
        "label": {
          "th": "อัปเดตความคืบหน้า",
          "en": "Update Progress"
        },
        "href": "/employee/my-idp/activity-detail"
      },
      {
        "label": {
          "th": "ดูคอร์สที่เกี่ยวข้อง",
          "en": "View Related Courses"
        },
        "href": "/employee/my-learning"
      }
    ],
    "tags": [
      "individual development plan"
    ]
  },
  "employee-my-learning": {
    "id": "employee-my-learning",
    "role": "employee",
    "path": "/employee/my-learning",
    "title": {
      "th": "การเรียนของฉัน",
      "en": "My Learning"
    },
    "description": {
      "th": "หน้าการเรียนของฉันสำหรับ Employee ใช้ดูข้อมูล ทำรายการ และเชื่อมต่อไปยัง Workflow ที่เกี่ยวข้องในระบบ โดยรองรับ AI วิเคราะห์ Gap และแนะนำ IDP / คอร์สเรียนอัตโนมัติ",
      "en": "My Learning page for employees to review information, perform actions, and continue the related workflow. It includes AI gap analysis and automatic IDP/course recommendations."
    },
    "kpis": [
      {
        "label": {
          "th": "AI Recommended Courses",
          "en": "AI Recommended Courses"
        },
        "value": "8",
        "trend": "From Gap"
      },
      {
        "label": {
          "th": "Self-Enrolled",
          "en": "Self-Enrolled"
        },
        "value": "4",
        "trend": "Active"
      },
      {
        "label": {
          "th": "Completion",
          "en": "Completion"
        },
        "value": "74%",
        "trend": "+9%"
      },
      {
        "label": {
          "th": "Certificates",
          "en": "Certificates"
        },
        "value": "3",
        "trend": "Issued"
      }
    ],
    "sections": [
      {
        "title": {
          "th": "ภาพรวมหน้า",
          "en": "Page Overview"
        },
        "body": {
          "th": "หน้านี้ออกแบบเป็น card-based layout ตามโครง prototype ใช้สำหรับดูข้อมูลการเรียน พร้อมปุ่มเชื่อมต่อไปยังขั้นตอนถัดไป",
          "en": "This page uses the card-based prototype layout to show learning information and continue to the next workflow."
        },
        "items": [
          {
            "th": "แสดง KPI cards ด้านบนเพื่อสรุปสถานะสำคัญ",
            "en": "Top KPI cards summarize important status values."
          },
          {
            "th": "ใช้ตารางหรือการ์ดรายการสำหรับข้อมูลหลัก",
            "en": "Tables or list cards display the main records."
          },
          {
            "th": "มีปุ่ม Action เพื่อกดไปหน้าถัดไปใน Demo",
            "en": "Action buttons navigate to related demo pages."
          }
        ]
      },
      {
        "title": {
          "th": "ข้อมูลตัวอย่างสำหรับ Demo",
          "en": "Demo Data"
        },
        "body": {
          "th": "ข้อมูลทั้งหมดเป็น mock data เพื่อใช้ทดสอบ flow ก่อนเชื่อมต่อ backend จริง",
          "en": "All information is mock data for testing the workflow before backend integration."
        },
        "items": [
          {
            "th": "รองรับภาษาไทยและอังกฤษผ่านปุ่มใน Topbar",
            "en": "Thai and English are supported from the Topbar toggle."
          },
          {
            "th": "รองรับธีมสว่างและมืดผ่าน Theme Toggle",
            "en": "Light and dark themes are supported from the Theme Toggle."
          },
          {
            "th": "Sidebar และปุ่มในหน้าเชื่อมต่อ route จริงทุกหน้า",
            "en": "Sidebar and page buttons connect to real demo routes."
          }
        ]
      },
      {
        "title": {
          "th": "AI Recommendation Logic",
          "en": "AI Recommendation Logic"
        },
        "body": {
          "th": "หลัง Assessment ระบบจะคำนวณคะแนนและ Gap แล้วใช้ AI แนะนำ IDP และคอร์สที่เหมาะสม โดย Employee สามารถเลือกลงเรียนเองได้",
          "en": "After assessment, the system calculates scores and gaps, then uses AI to recommend suitable IDPs and courses. Employees can self-enroll."
        },
        "items": [
          {
            "th": "Competency Gap → AI Insight → Recommended IDP",
            "en": "Competency Gap → AI Insight → Recommended IDP"
          },
          {
            "th": "Competency-Course Mapping → AI Recommended Courses",
            "en": "Competency-Course Mapping → AI Recommended Courses"
          },
          {
            "th": "Employee Self-enrollment + Manager Tracking",
            "en": "Employee self-enrollment + manager tracking"
          }
        ]
      }
    ],
    "rows": [
      {
        "name": "Effective Team Communication",
        "status": "Continue",
        "owner": "AI Recommended",
        "progress": "72%"
      },
      {
        "name": "Project Planning Foundation",
        "status": "Enrolled",
        "owner": "Self-Enrolled",
        "progress": "35%"
      },
      {
        "name": "Ownership Mindset at Work",
        "status": "Completed",
        "owner": "AI Recommended",
        "progress": "100%"
      }
    ],
    "actions": [
      {
        "label": {
          "th": "ดูคลังคอร์ส",
          "en": "Browse Course Catalog"
        },
        "href": "/employee/my-learning/course-catalog"
      },
      {
        "label": {
          "th": "ไปหน้าเรียน",
          "en": "Open Lesson Player"
        },
        "href": "/employee/my-learning/lesson-player"
      },
      {
        "label": {
          "th": "ทำ Post-test",
          "en": "Take Post-test"
        },
        "href": "/employee/my-learning/post-test"
      }
    ],
    "tags": [
      "learning"
    ]
  },
  "employee-my-learning-course-catalog": {
    "id": "employee-my-learning-course-catalog",
    "role": "employee",
    "path": "/employee/my-learning/course-catalog",
    "title": {
      "th": "คลังคอร์ส",
      "en": "Course Catalog"
    },
    "description": {
      "th": "หน้าคลังคอร์สสำหรับ Employee ใช้ดูข้อมูล ทำรายการ และเชื่อมต่อไปยัง Workflow ที่เกี่ยวข้องในระบบ โดยรองรับ AI วิเคราะห์ Gap และแนะนำ IDP / คอร์สเรียนอัตโนมัติ",
      "en": "Course Catalog page for employees to review information, perform actions, and continue the related workflow. It includes AI gap analysis and automatic IDP/course recommendations."
    },
    "kpis": [
      {
        "label": {
          "th": "AI Recommended Courses",
          "en": "AI Recommended Courses"
        },
        "value": "8",
        "trend": "From Gap"
      },
      {
        "label": {
          "th": "Self-Enrolled",
          "en": "Self-Enrolled"
        },
        "value": "4",
        "trend": "Active"
      },
      {
        "label": {
          "th": "Completion",
          "en": "Completion"
        },
        "value": "74%",
        "trend": "+9%"
      },
      {
        "label": {
          "th": "Certificates",
          "en": "Certificates"
        },
        "value": "3",
        "trend": "Issued"
      }
    ],
    "sections": [
      {
        "title": {
          "th": "ภาพรวมหน้า",
          "en": "Page Overview"
        },
        "body": {
          "th": "หน้านี้ออกแบบเป็น card-based layout ตามโครง prototype ใช้สำหรับดูข้อมูลการเรียน, คอร์สเรียน พร้อมปุ่มเชื่อมต่อไปยังขั้นตอนถัดไป",
          "en": "This page uses the card-based prototype layout to show learning, course information and continue to the next workflow."
        },
        "items": [
          {
            "th": "แสดง KPI cards ด้านบนเพื่อสรุปสถานะสำคัญ",
            "en": "Top KPI cards summarize important status values."
          },
          {
            "th": "ใช้ตารางหรือการ์ดรายการสำหรับข้อมูลหลัก",
            "en": "Tables or list cards display the main records."
          },
          {
            "th": "มีปุ่ม Action เพื่อกดไปหน้าถัดไปใน Demo",
            "en": "Action buttons navigate to related demo pages."
          }
        ]
      },
      {
        "title": {
          "th": "ข้อมูลตัวอย่างสำหรับ Demo",
          "en": "Demo Data"
        },
        "body": {
          "th": "ข้อมูลทั้งหมดเป็น mock data เพื่อใช้ทดสอบ flow ก่อนเชื่อมต่อ backend จริง",
          "en": "All information is mock data for testing the workflow before backend integration."
        },
        "items": [
          {
            "th": "รองรับภาษาไทยและอังกฤษผ่านปุ่มใน Topbar",
            "en": "Thai and English are supported from the Topbar toggle."
          },
          {
            "th": "รองรับธีมสว่างและมืดผ่าน Theme Toggle",
            "en": "Light and dark themes are supported from the Theme Toggle."
          },
          {
            "th": "Sidebar และปุ่มในหน้าเชื่อมต่อ route จริงทุกหน้า",
            "en": "Sidebar and page buttons connect to real demo routes."
          }
        ]
      },
      {
        "title": {
          "th": "AI Recommendation Logic",
          "en": "AI Recommendation Logic"
        },
        "body": {
          "th": "หลัง Assessment ระบบจะคำนวณคะแนนและ Gap แล้วใช้ AI แนะนำ IDP และคอร์สที่เหมาะสม โดย Employee สามารถเลือกลงเรียนเองได้",
          "en": "After assessment, the system calculates scores and gaps, then uses AI to recommend suitable IDPs and courses. Employees can self-enroll."
        },
        "items": [
          {
            "th": "Competency Gap → AI Insight → Recommended IDP",
            "en": "Competency Gap → AI Insight → Recommended IDP"
          },
          {
            "th": "Competency-Course Mapping → AI Recommended Courses",
            "en": "Competency-Course Mapping → AI Recommended Courses"
          },
          {
            "th": "Employee Self-enrollment + Manager Tracking",
            "en": "Employee self-enrollment + manager tracking"
          }
        ]
      }
    ],
    "rows": [
      {
        "name": "Effective Team Communication",
        "status": "Continue",
        "owner": "AI Recommended",
        "progress": "72%"
      },
      {
        "name": "Project Planning Foundation",
        "status": "Enrolled",
        "owner": "Self-Enrolled",
        "progress": "35%"
      },
      {
        "name": "Ownership Mindset at Work",
        "status": "Completed",
        "owner": "AI Recommended",
        "progress": "100%"
      }
    ],
    "actions": [
      {
        "label": {
          "th": "ดูคลังคอร์ส",
          "en": "Browse Course Catalog"
        },
        "href": "/employee/my-learning/course-catalog"
      },
      {
        "label": {
          "th": "ไปหน้าเรียน",
          "en": "Open Lesson Player"
        },
        "href": "/employee/my-learning/lesson-player"
      },
      {
        "label": {
          "th": "ทำ Post-test",
          "en": "Take Post-test"
        },
        "href": "/employee/my-learning/post-test"
      }
    ],
    "tags": [
      "learning",
      "course"
    ]
  },
  "employee-my-learning-course-detail": {
    "id": "employee-my-learning-course-detail",
    "role": "employee",
    "path": "/employee/my-learning/course-detail",
    "title": {
      "th": "รายละเอียดคอร์ส",
      "en": "Course Detail"
    },
    "description": {
      "th": "หน้ารายละเอียดคอร์สสำหรับ Employee ใช้ดูข้อมูล ทำรายการ และเชื่อมต่อไปยัง Workflow ที่เกี่ยวข้องในระบบ โดยรองรับ AI วิเคราะห์ Gap และแนะนำ IDP / คอร์สเรียนอัตโนมัติ",
      "en": "Course Detail page for employees to review information, perform actions, and continue the related workflow. It includes AI gap analysis and automatic IDP/course recommendations."
    },
    "kpis": [
      {
        "label": {
          "th": "AI Recommended Courses",
          "en": "AI Recommended Courses"
        },
        "value": "8",
        "trend": "From Gap"
      },
      {
        "label": {
          "th": "Self-Enrolled",
          "en": "Self-Enrolled"
        },
        "value": "4",
        "trend": "Active"
      },
      {
        "label": {
          "th": "Completion",
          "en": "Completion"
        },
        "value": "74%",
        "trend": "+9%"
      },
      {
        "label": {
          "th": "Certificates",
          "en": "Certificates"
        },
        "value": "3",
        "trend": "Issued"
      }
    ],
    "sections": [
      {
        "title": {
          "th": "ภาพรวมหน้า",
          "en": "Page Overview"
        },
        "body": {
          "th": "หน้านี้ออกแบบเป็น card-based layout ตามโครง prototype ใช้สำหรับดูข้อมูลการเรียน, คอร์สเรียน พร้อมปุ่มเชื่อมต่อไปยังขั้นตอนถัดไป",
          "en": "This page uses the card-based prototype layout to show learning, course information and continue to the next workflow."
        },
        "items": [
          {
            "th": "แสดง KPI cards ด้านบนเพื่อสรุปสถานะสำคัญ",
            "en": "Top KPI cards summarize important status values."
          },
          {
            "th": "ใช้ตารางหรือการ์ดรายการสำหรับข้อมูลหลัก",
            "en": "Tables or list cards display the main records."
          },
          {
            "th": "มีปุ่ม Action เพื่อกดไปหน้าถัดไปใน Demo",
            "en": "Action buttons navigate to related demo pages."
          }
        ]
      },
      {
        "title": {
          "th": "ข้อมูลตัวอย่างสำหรับ Demo",
          "en": "Demo Data"
        },
        "body": {
          "th": "ข้อมูลทั้งหมดเป็น mock data เพื่อใช้ทดสอบ flow ก่อนเชื่อมต่อ backend จริง",
          "en": "All information is mock data for testing the workflow before backend integration."
        },
        "items": [
          {
            "th": "รองรับภาษาไทยและอังกฤษผ่านปุ่มใน Topbar",
            "en": "Thai and English are supported from the Topbar toggle."
          },
          {
            "th": "รองรับธีมสว่างและมืดผ่าน Theme Toggle",
            "en": "Light and dark themes are supported from the Theme Toggle."
          },
          {
            "th": "Sidebar และปุ่มในหน้าเชื่อมต่อ route จริงทุกหน้า",
            "en": "Sidebar and page buttons connect to real demo routes."
          }
        ]
      },
      {
        "title": {
          "th": "AI Recommendation Logic",
          "en": "AI Recommendation Logic"
        },
        "body": {
          "th": "หลัง Assessment ระบบจะคำนวณคะแนนและ Gap แล้วใช้ AI แนะนำ IDP และคอร์สที่เหมาะสม โดย Employee สามารถเลือกลงเรียนเองได้",
          "en": "After assessment, the system calculates scores and gaps, then uses AI to recommend suitable IDPs and courses. Employees can self-enroll."
        },
        "items": [
          {
            "th": "Competency Gap → AI Insight → Recommended IDP",
            "en": "Competency Gap → AI Insight → Recommended IDP"
          },
          {
            "th": "Competency-Course Mapping → AI Recommended Courses",
            "en": "Competency-Course Mapping → AI Recommended Courses"
          },
          {
            "th": "Employee Self-enrollment + Manager Tracking",
            "en": "Employee self-enrollment + manager tracking"
          }
        ]
      }
    ],
    "rows": [
      {
        "name": "Effective Team Communication",
        "status": "Continue",
        "owner": "AI Recommended",
        "progress": "72%"
      },
      {
        "name": "Project Planning Foundation",
        "status": "Enrolled",
        "owner": "Self-Enrolled",
        "progress": "35%"
      },
      {
        "name": "Ownership Mindset at Work",
        "status": "Completed",
        "owner": "AI Recommended",
        "progress": "100%"
      }
    ],
    "actions": [
      {
        "label": {
          "th": "ดูคลังคอร์ส",
          "en": "Browse Course Catalog"
        },
        "href": "/employee/my-learning/course-catalog"
      },
      {
        "label": {
          "th": "ไปหน้าเรียน",
          "en": "Open Lesson Player"
        },
        "href": "/employee/my-learning/lesson-player"
      },
      {
        "label": {
          "th": "ทำ Post-test",
          "en": "Take Post-test"
        },
        "href": "/employee/my-learning/post-test"
      }
    ],
    "tags": [
      "learning",
      "course"
    ]
  },
  "employee-my-learning-lesson-player": {
    "id": "employee-my-learning-lesson-player",
    "role": "employee",
    "path": "/employee/my-learning/lesson-player",
    "title": {
      "th": "หน้าเรียนบทเรียน",
      "en": "Lesson Player"
    },
    "description": {
      "th": "หน้าหน้าเรียนบทเรียนสำหรับ Employee ใช้ดูข้อมูล ทำรายการ และเชื่อมต่อไปยัง Workflow ที่เกี่ยวข้องในระบบ โดยรองรับ AI วิเคราะห์ Gap และแนะนำ IDP / คอร์สเรียนอัตโนมัติ",
      "en": "Lesson Player page for employees to review information, perform actions, and continue the related workflow. It includes AI gap analysis and automatic IDP/course recommendations."
    },
    "kpis": [
      {
        "label": {
          "th": "AI Recommended Courses",
          "en": "AI Recommended Courses"
        },
        "value": "8",
        "trend": "From Gap"
      },
      {
        "label": {
          "th": "Self-Enrolled",
          "en": "Self-Enrolled"
        },
        "value": "4",
        "trend": "Active"
      },
      {
        "label": {
          "th": "Completion",
          "en": "Completion"
        },
        "value": "74%",
        "trend": "+9%"
      },
      {
        "label": {
          "th": "Certificates",
          "en": "Certificates"
        },
        "value": "3",
        "trend": "Issued"
      }
    ],
    "sections": [
      {
        "title": {
          "th": "ภาพรวมหน้า",
          "en": "Page Overview"
        },
        "body": {
          "th": "หน้านี้ออกแบบเป็น card-based layout ตามโครง prototype ใช้สำหรับดูข้อมูลการเรียน, บทเรียน พร้อมปุ่มเชื่อมต่อไปยังขั้นตอนถัดไป",
          "en": "This page uses the card-based prototype layout to show learning, lesson information and continue to the next workflow."
        },
        "items": [
          {
            "th": "แสดง KPI cards ด้านบนเพื่อสรุปสถานะสำคัญ",
            "en": "Top KPI cards summarize important status values."
          },
          {
            "th": "ใช้ตารางหรือการ์ดรายการสำหรับข้อมูลหลัก",
            "en": "Tables or list cards display the main records."
          },
          {
            "th": "มีปุ่ม Action เพื่อกดไปหน้าถัดไปใน Demo",
            "en": "Action buttons navigate to related demo pages."
          }
        ]
      },
      {
        "title": {
          "th": "ข้อมูลตัวอย่างสำหรับ Demo",
          "en": "Demo Data"
        },
        "body": {
          "th": "ข้อมูลทั้งหมดเป็น mock data เพื่อใช้ทดสอบ flow ก่อนเชื่อมต่อ backend จริง",
          "en": "All information is mock data for testing the workflow before backend integration."
        },
        "items": [
          {
            "th": "รองรับภาษาไทยและอังกฤษผ่านปุ่มใน Topbar",
            "en": "Thai and English are supported from the Topbar toggle."
          },
          {
            "th": "รองรับธีมสว่างและมืดผ่าน Theme Toggle",
            "en": "Light and dark themes are supported from the Theme Toggle."
          },
          {
            "th": "Sidebar และปุ่มในหน้าเชื่อมต่อ route จริงทุกหน้า",
            "en": "Sidebar and page buttons connect to real demo routes."
          }
        ]
      },
      {
        "title": {
          "th": "AI Recommendation Logic",
          "en": "AI Recommendation Logic"
        },
        "body": {
          "th": "หลัง Assessment ระบบจะคำนวณคะแนนและ Gap แล้วใช้ AI แนะนำ IDP และคอร์สที่เหมาะสม โดย Employee สามารถเลือกลงเรียนเองได้",
          "en": "After assessment, the system calculates scores and gaps, then uses AI to recommend suitable IDPs and courses. Employees can self-enroll."
        },
        "items": [
          {
            "th": "Competency Gap → AI Insight → Recommended IDP",
            "en": "Competency Gap → AI Insight → Recommended IDP"
          },
          {
            "th": "Competency-Course Mapping → AI Recommended Courses",
            "en": "Competency-Course Mapping → AI Recommended Courses"
          },
          {
            "th": "Employee Self-enrollment + Manager Tracking",
            "en": "Employee self-enrollment + manager tracking"
          }
        ]
      }
    ],
    "rows": [
      {
        "name": "Effective Team Communication",
        "status": "Continue",
        "owner": "AI Recommended",
        "progress": "72%"
      },
      {
        "name": "Project Planning Foundation",
        "status": "Enrolled",
        "owner": "Self-Enrolled",
        "progress": "35%"
      },
      {
        "name": "Ownership Mindset at Work",
        "status": "Completed",
        "owner": "AI Recommended",
        "progress": "100%"
      }
    ],
    "actions": [
      {
        "label": {
          "th": "ดูคลังคอร์ส",
          "en": "Browse Course Catalog"
        },
        "href": "/employee/my-learning/course-catalog"
      },
      {
        "label": {
          "th": "ไปหน้าเรียน",
          "en": "Open Lesson Player"
        },
        "href": "/employee/my-learning/lesson-player"
      },
      {
        "label": {
          "th": "ทำ Post-test",
          "en": "Take Post-test"
        },
        "href": "/employee/my-learning/post-test"
      }
    ],
    "tags": [
      "learning",
      "lesson"
    ]
  },
  "employee-my-learning-quiz": {
    "id": "employee-my-learning-quiz",
    "role": "employee",
    "path": "/employee/my-learning/quiz",
    "title": {
      "th": "แบบทดสอบระหว่างเรียน",
      "en": "Quiz"
    },
    "description": {
      "th": "หน้าแบบทดสอบระหว่างเรียนสำหรับ Employee ใช้ดูข้อมูล ทำรายการ และเชื่อมต่อไปยัง Workflow ที่เกี่ยวข้องในระบบ โดยรองรับ AI วิเคราะห์ Gap และแนะนำ IDP / คอร์สเรียนอัตโนมัติ",
      "en": "Quiz page for employees to review information, perform actions, and continue the related workflow. It includes AI gap analysis and automatic IDP/course recommendations."
    },
    "kpis": [
      {
        "label": {
          "th": "AI Recommended Courses",
          "en": "AI Recommended Courses"
        },
        "value": "8",
        "trend": "From Gap"
      },
      {
        "label": {
          "th": "Self-Enrolled",
          "en": "Self-Enrolled"
        },
        "value": "4",
        "trend": "Active"
      },
      {
        "label": {
          "th": "Completion",
          "en": "Completion"
        },
        "value": "74%",
        "trend": "+9%"
      },
      {
        "label": {
          "th": "Certificates",
          "en": "Certificates"
        },
        "value": "3",
        "trend": "Issued"
      }
    ],
    "sections": [
      {
        "title": {
          "th": "ภาพรวมหน้า",
          "en": "Page Overview"
        },
        "body": {
          "th": "หน้านี้ออกแบบเป็น card-based layout ตามโครง prototype ใช้สำหรับดูข้อมูลการเรียน, Quiz พร้อมปุ่มเชื่อมต่อไปยังขั้นตอนถัดไป",
          "en": "This page uses the card-based prototype layout to show learning, quiz information and continue to the next workflow."
        },
        "items": [
          {
            "th": "แสดง KPI cards ด้านบนเพื่อสรุปสถานะสำคัญ",
            "en": "Top KPI cards summarize important status values."
          },
          {
            "th": "ใช้ตารางหรือการ์ดรายการสำหรับข้อมูลหลัก",
            "en": "Tables or list cards display the main records."
          },
          {
            "th": "มีปุ่ม Action เพื่อกดไปหน้าถัดไปใน Demo",
            "en": "Action buttons navigate to related demo pages."
          }
        ]
      },
      {
        "title": {
          "th": "ข้อมูลตัวอย่างสำหรับ Demo",
          "en": "Demo Data"
        },
        "body": {
          "th": "ข้อมูลทั้งหมดเป็น mock data เพื่อใช้ทดสอบ flow ก่อนเชื่อมต่อ backend จริง",
          "en": "All information is mock data for testing the workflow before backend integration."
        },
        "items": [
          {
            "th": "รองรับภาษาไทยและอังกฤษผ่านปุ่มใน Topbar",
            "en": "Thai and English are supported from the Topbar toggle."
          },
          {
            "th": "รองรับธีมสว่างและมืดผ่าน Theme Toggle",
            "en": "Light and dark themes are supported from the Theme Toggle."
          },
          {
            "th": "Sidebar และปุ่มในหน้าเชื่อมต่อ route จริงทุกหน้า",
            "en": "Sidebar and page buttons connect to real demo routes."
          }
        ]
      },
      {
        "title": {
          "th": "AI Recommendation Logic",
          "en": "AI Recommendation Logic"
        },
        "body": {
          "th": "หลัง Assessment ระบบจะคำนวณคะแนนและ Gap แล้วใช้ AI แนะนำ IDP และคอร์สที่เหมาะสม โดย Employee สามารถเลือกลงเรียนเองได้",
          "en": "After assessment, the system calculates scores and gaps, then uses AI to recommend suitable IDPs and courses. Employees can self-enroll."
        },
        "items": [
          {
            "th": "Competency Gap → AI Insight → Recommended IDP",
            "en": "Competency Gap → AI Insight → Recommended IDP"
          },
          {
            "th": "Competency-Course Mapping → AI Recommended Courses",
            "en": "Competency-Course Mapping → AI Recommended Courses"
          },
          {
            "th": "Employee Self-enrollment + Manager Tracking",
            "en": "Employee self-enrollment + manager tracking"
          }
        ]
      }
    ],
    "rows": [
      {
        "name": "Effective Team Communication",
        "status": "Continue",
        "owner": "AI Recommended",
        "progress": "72%"
      },
      {
        "name": "Project Planning Foundation",
        "status": "Enrolled",
        "owner": "Self-Enrolled",
        "progress": "35%"
      },
      {
        "name": "Ownership Mindset at Work",
        "status": "Completed",
        "owner": "AI Recommended",
        "progress": "100%"
      }
    ],
    "actions": [
      {
        "label": {
          "th": "ดูคลังคอร์ส",
          "en": "Browse Course Catalog"
        },
        "href": "/employee/my-learning/course-catalog"
      },
      {
        "label": {
          "th": "ไปหน้าเรียน",
          "en": "Open Lesson Player"
        },
        "href": "/employee/my-learning/lesson-player"
      },
      {
        "label": {
          "th": "ทำ Post-test",
          "en": "Take Post-test"
        },
        "href": "/employee/my-learning/post-test"
      }
    ],
    "tags": [
      "learning",
      "quiz"
    ]
  },
  "employee-my-learning-post-test": {
    "id": "employee-my-learning-post-test",
    "role": "employee",
    "path": "/employee/my-learning/post-test",
    "title": {
      "th": "แบบทดสอบหลังเรียน",
      "en": "Post-test"
    },
    "description": {
      "th": "หน้าแบบทดสอบหลังเรียนสำหรับ Employee ใช้ดูข้อมูล ทำรายการ และเชื่อมต่อไปยัง Workflow ที่เกี่ยวข้องในระบบ โดยรองรับ AI วิเคราะห์ Gap และแนะนำ IDP / คอร์สเรียนอัตโนมัติ",
      "en": "Post-test page for employees to review information, perform actions, and continue the related workflow. It includes AI gap analysis and automatic IDP/course recommendations."
    },
    "kpis": [
      {
        "label": {
          "th": "AI Recommended Courses",
          "en": "AI Recommended Courses"
        },
        "value": "8",
        "trend": "From Gap"
      },
      {
        "label": {
          "th": "Self-Enrolled",
          "en": "Self-Enrolled"
        },
        "value": "4",
        "trend": "Active"
      },
      {
        "label": {
          "th": "Completion",
          "en": "Completion"
        },
        "value": "74%",
        "trend": "+9%"
      },
      {
        "label": {
          "th": "Certificates",
          "en": "Certificates"
        },
        "value": "3",
        "trend": "Issued"
      }
    ],
    "sections": [
      {
        "title": {
          "th": "ภาพรวมหน้า",
          "en": "Page Overview"
        },
        "body": {
          "th": "หน้านี้ออกแบบเป็น card-based layout ตามโครง prototype ใช้สำหรับดูข้อมูลการเรียน, Post-test พร้อมปุ่มเชื่อมต่อไปยังขั้นตอนถัดไป",
          "en": "This page uses the card-based prototype layout to show learning, post-test information and continue to the next workflow."
        },
        "items": [
          {
            "th": "แสดง KPI cards ด้านบนเพื่อสรุปสถานะสำคัญ",
            "en": "Top KPI cards summarize important status values."
          },
          {
            "th": "ใช้ตารางหรือการ์ดรายการสำหรับข้อมูลหลัก",
            "en": "Tables or list cards display the main records."
          },
          {
            "th": "มีปุ่ม Action เพื่อกดไปหน้าถัดไปใน Demo",
            "en": "Action buttons navigate to related demo pages."
          }
        ]
      },
      {
        "title": {
          "th": "ข้อมูลตัวอย่างสำหรับ Demo",
          "en": "Demo Data"
        },
        "body": {
          "th": "ข้อมูลทั้งหมดเป็น mock data เพื่อใช้ทดสอบ flow ก่อนเชื่อมต่อ backend จริง",
          "en": "All information is mock data for testing the workflow before backend integration."
        },
        "items": [
          {
            "th": "รองรับภาษาไทยและอังกฤษผ่านปุ่มใน Topbar",
            "en": "Thai and English are supported from the Topbar toggle."
          },
          {
            "th": "รองรับธีมสว่างและมืดผ่าน Theme Toggle",
            "en": "Light and dark themes are supported from the Theme Toggle."
          },
          {
            "th": "Sidebar และปุ่มในหน้าเชื่อมต่อ route จริงทุกหน้า",
            "en": "Sidebar and page buttons connect to real demo routes."
          }
        ]
      },
      {
        "title": {
          "th": "AI Recommendation Logic",
          "en": "AI Recommendation Logic"
        },
        "body": {
          "th": "หลัง Assessment ระบบจะคำนวณคะแนนและ Gap แล้วใช้ AI แนะนำ IDP และคอร์สที่เหมาะสม โดย Employee สามารถเลือกลงเรียนเองได้",
          "en": "After assessment, the system calculates scores and gaps, then uses AI to recommend suitable IDPs and courses. Employees can self-enroll."
        },
        "items": [
          {
            "th": "Competency Gap → AI Insight → Recommended IDP",
            "en": "Competency Gap → AI Insight → Recommended IDP"
          },
          {
            "th": "Competency-Course Mapping → AI Recommended Courses",
            "en": "Competency-Course Mapping → AI Recommended Courses"
          },
          {
            "th": "Employee Self-enrollment + Manager Tracking",
            "en": "Employee self-enrollment + manager tracking"
          }
        ]
      }
    ],
    "rows": [
      {
        "name": "Effective Team Communication",
        "status": "Continue",
        "owner": "AI Recommended",
        "progress": "72%"
      },
      {
        "name": "Project Planning Foundation",
        "status": "Enrolled",
        "owner": "Self-Enrolled",
        "progress": "35%"
      },
      {
        "name": "Ownership Mindset at Work",
        "status": "Completed",
        "owner": "AI Recommended",
        "progress": "100%"
      }
    ],
    "actions": [
      {
        "label": {
          "th": "ดูคลังคอร์ส",
          "en": "Browse Course Catalog"
        },
        "href": "/employee/my-learning/course-catalog"
      },
      {
        "label": {
          "th": "ไปหน้าเรียน",
          "en": "Open Lesson Player"
        },
        "href": "/employee/my-learning/lesson-player"
      },
      {
        "label": {
          "th": "ทำ Post-test",
          "en": "Take Post-test"
        },
        "href": "/employee/my-learning/post-test"
      }
    ],
    "tags": [
      "learning",
      "post-test"
    ]
  },
  "employee-my-learning-certificate": {
    "id": "employee-my-learning-certificate",
    "role": "employee",
    "path": "/employee/my-learning/certificate",
    "title": {
      "th": "ใบประกาศนียบัตร",
      "en": "Certificate"
    },
    "description": {
      "th": "หน้าใบประกาศนียบัตรสำหรับ Employee ใช้ดูข้อมูล ทำรายการ และเชื่อมต่อไปยัง Workflow ที่เกี่ยวข้องในระบบ โดยรองรับ AI วิเคราะห์ Gap และแนะนำ IDP / คอร์สเรียนอัตโนมัติ",
      "en": "Certificate page for employees to review information, perform actions, and continue the related workflow. It includes AI gap analysis and automatic IDP/course recommendations."
    },
    "kpis": [
      {
        "label": {
          "th": "AI Recommended Courses",
          "en": "AI Recommended Courses"
        },
        "value": "8",
        "trend": "From Gap"
      },
      {
        "label": {
          "th": "Self-Enrolled",
          "en": "Self-Enrolled"
        },
        "value": "4",
        "trend": "Active"
      },
      {
        "label": {
          "th": "Completion",
          "en": "Completion"
        },
        "value": "74%",
        "trend": "+9%"
      },
      {
        "label": {
          "th": "Certificates",
          "en": "Certificates"
        },
        "value": "3",
        "trend": "Issued"
      }
    ],
    "sections": [
      {
        "title": {
          "th": "ภาพรวมหน้า",
          "en": "Page Overview"
        },
        "body": {
          "th": "หน้านี้ออกแบบเป็น card-based layout ตามโครง prototype ใช้สำหรับดูข้อมูลการเรียน, Certificate พร้อมปุ่มเชื่อมต่อไปยังขั้นตอนถัดไป",
          "en": "This page uses the card-based prototype layout to show learning, certificate information and continue to the next workflow."
        },
        "items": [
          {
            "th": "แสดง KPI cards ด้านบนเพื่อสรุปสถานะสำคัญ",
            "en": "Top KPI cards summarize important status values."
          },
          {
            "th": "ใช้ตารางหรือการ์ดรายการสำหรับข้อมูลหลัก",
            "en": "Tables or list cards display the main records."
          },
          {
            "th": "มีปุ่ม Action เพื่อกดไปหน้าถัดไปใน Demo",
            "en": "Action buttons navigate to related demo pages."
          }
        ]
      },
      {
        "title": {
          "th": "ข้อมูลตัวอย่างสำหรับ Demo",
          "en": "Demo Data"
        },
        "body": {
          "th": "ข้อมูลทั้งหมดเป็น mock data เพื่อใช้ทดสอบ flow ก่อนเชื่อมต่อ backend จริง",
          "en": "All information is mock data for testing the workflow before backend integration."
        },
        "items": [
          {
            "th": "รองรับภาษาไทยและอังกฤษผ่านปุ่มใน Topbar",
            "en": "Thai and English are supported from the Topbar toggle."
          },
          {
            "th": "รองรับธีมสว่างและมืดผ่าน Theme Toggle",
            "en": "Light and dark themes are supported from the Theme Toggle."
          },
          {
            "th": "Sidebar และปุ่มในหน้าเชื่อมต่อ route จริงทุกหน้า",
            "en": "Sidebar and page buttons connect to real demo routes."
          }
        ]
      },
      {
        "title": {
          "th": "AI Recommendation Logic",
          "en": "AI Recommendation Logic"
        },
        "body": {
          "th": "หลัง Assessment ระบบจะคำนวณคะแนนและ Gap แล้วใช้ AI แนะนำ IDP และคอร์สที่เหมาะสม โดย Employee สามารถเลือกลงเรียนเองได้",
          "en": "After assessment, the system calculates scores and gaps, then uses AI to recommend suitable IDPs and courses. Employees can self-enroll."
        },
        "items": [
          {
            "th": "Competency Gap → AI Insight → Recommended IDP",
            "en": "Competency Gap → AI Insight → Recommended IDP"
          },
          {
            "th": "Competency-Course Mapping → AI Recommended Courses",
            "en": "Competency-Course Mapping → AI Recommended Courses"
          },
          {
            "th": "Employee Self-enrollment + Manager Tracking",
            "en": "Employee self-enrollment + manager tracking"
          }
        ]
      }
    ],
    "rows": [
      {
        "name": "Effective Team Communication",
        "status": "Continue",
        "owner": "AI Recommended",
        "progress": "72%"
      },
      {
        "name": "Project Planning Foundation",
        "status": "Enrolled",
        "owner": "Self-Enrolled",
        "progress": "35%"
      },
      {
        "name": "Ownership Mindset at Work",
        "status": "Completed",
        "owner": "AI Recommended",
        "progress": "100%"
      }
    ],
    "actions": [
      {
        "label": {
          "th": "ดูคลังคอร์ส",
          "en": "Browse Course Catalog"
        },
        "href": "/employee/my-learning/course-catalog"
      },
      {
        "label": {
          "th": "ไปหน้าเรียน",
          "en": "Open Lesson Player"
        },
        "href": "/employee/my-learning/lesson-player"
      },
      {
        "label": {
          "th": "ทำ Post-test",
          "en": "Take Post-test"
        },
        "href": "/employee/my-learning/post-test"
      }
    ],
    "tags": [
      "learning",
      "certificate"
    ]
  },
  "employee-my-learning-learning-history": {
    "id": "employee-my-learning-learning-history",
    "role": "employee",
    "path": "/employee/my-learning/learning-history",
    "title": {
      "th": "ประวัติการเรียน",
      "en": "Learning History"
    },
    "description": {
      "th": "หน้าประวัติการเรียนสำหรับ Employee ใช้ดูข้อมูล ทำรายการ และเชื่อมต่อไปยัง Workflow ที่เกี่ยวข้องในระบบ โดยรองรับ AI วิเคราะห์ Gap และแนะนำ IDP / คอร์สเรียนอัตโนมัติ",
      "en": "Learning History page for employees to review information, perform actions, and continue the related workflow. It includes AI gap analysis and automatic IDP/course recommendations."
    },
    "kpis": [
      {
        "label": {
          "th": "AI Recommended Courses",
          "en": "AI Recommended Courses"
        },
        "value": "8",
        "trend": "From Gap"
      },
      {
        "label": {
          "th": "Self-Enrolled",
          "en": "Self-Enrolled"
        },
        "value": "4",
        "trend": "Active"
      },
      {
        "label": {
          "th": "Completion",
          "en": "Completion"
        },
        "value": "74%",
        "trend": "+9%"
      },
      {
        "label": {
          "th": "Certificates",
          "en": "Certificates"
        },
        "value": "3",
        "trend": "Issued"
      }
    ],
    "sections": [
      {
        "title": {
          "th": "ภาพรวมหน้า",
          "en": "Page Overview"
        },
        "body": {
          "th": "หน้านี้ออกแบบเป็น card-based layout ตามโครง prototype ใช้สำหรับดูข้อมูลการเรียน พร้อมปุ่มเชื่อมต่อไปยังขั้นตอนถัดไป",
          "en": "This page uses the card-based prototype layout to show learning information and continue to the next workflow."
        },
        "items": [
          {
            "th": "แสดง KPI cards ด้านบนเพื่อสรุปสถานะสำคัญ",
            "en": "Top KPI cards summarize important status values."
          },
          {
            "th": "ใช้ตารางหรือการ์ดรายการสำหรับข้อมูลหลัก",
            "en": "Tables or list cards display the main records."
          },
          {
            "th": "มีปุ่ม Action เพื่อกดไปหน้าถัดไปใน Demo",
            "en": "Action buttons navigate to related demo pages."
          }
        ]
      },
      {
        "title": {
          "th": "ข้อมูลตัวอย่างสำหรับ Demo",
          "en": "Demo Data"
        },
        "body": {
          "th": "ข้อมูลทั้งหมดเป็น mock data เพื่อใช้ทดสอบ flow ก่อนเชื่อมต่อ backend จริง",
          "en": "All information is mock data for testing the workflow before backend integration."
        },
        "items": [
          {
            "th": "รองรับภาษาไทยและอังกฤษผ่านปุ่มใน Topbar",
            "en": "Thai and English are supported from the Topbar toggle."
          },
          {
            "th": "รองรับธีมสว่างและมืดผ่าน Theme Toggle",
            "en": "Light and dark themes are supported from the Theme Toggle."
          },
          {
            "th": "Sidebar และปุ่มในหน้าเชื่อมต่อ route จริงทุกหน้า",
            "en": "Sidebar and page buttons connect to real demo routes."
          }
        ]
      },
      {
        "title": {
          "th": "AI Recommendation Logic",
          "en": "AI Recommendation Logic"
        },
        "body": {
          "th": "หลัง Assessment ระบบจะคำนวณคะแนนและ Gap แล้วใช้ AI แนะนำ IDP และคอร์สที่เหมาะสม โดย Employee สามารถเลือกลงเรียนเองได้",
          "en": "After assessment, the system calculates scores and gaps, then uses AI to recommend suitable IDPs and courses. Employees can self-enroll."
        },
        "items": [
          {
            "th": "Competency Gap → AI Insight → Recommended IDP",
            "en": "Competency Gap → AI Insight → Recommended IDP"
          },
          {
            "th": "Competency-Course Mapping → AI Recommended Courses",
            "en": "Competency-Course Mapping → AI Recommended Courses"
          },
          {
            "th": "Employee Self-enrollment + Manager Tracking",
            "en": "Employee self-enrollment + manager tracking"
          }
        ]
      }
    ],
    "rows": [
      {
        "name": "Effective Team Communication",
        "status": "Continue",
        "owner": "AI Recommended",
        "progress": "72%"
      },
      {
        "name": "Project Planning Foundation",
        "status": "Enrolled",
        "owner": "Self-Enrolled",
        "progress": "35%"
      },
      {
        "name": "Ownership Mindset at Work",
        "status": "Completed",
        "owner": "AI Recommended",
        "progress": "100%"
      }
    ],
    "actions": [
      {
        "label": {
          "th": "ดูคลังคอร์ส",
          "en": "Browse Course Catalog"
        },
        "href": "/employee/my-learning/course-catalog"
      },
      {
        "label": {
          "th": "ไปหน้าเรียน",
          "en": "Open Lesson Player"
        },
        "href": "/employee/my-learning/lesson-player"
      },
      {
        "label": {
          "th": "ทำ Post-test",
          "en": "Take Post-test"
        },
        "href": "/employee/my-learning/post-test"
      }
    ],
    "tags": [
      "learning"
    ]
  },
  "employee-missions": {
    "id": "employee-missions",
    "role": "employee",
    "path": "/employee/missions",
    "title": {
      "th": "ภารกิจ",
      "en": "Missions"
    },
    "description": {
      "th": "หน้าภารกิจสำหรับ Employee ใช้ดูข้อมูล ทำรายการ และเชื่อมต่อไปยัง Workflow ที่เกี่ยวข้องในระบบ",
      "en": "Missions page for employees to review information, perform actions, and continue the related workflow."
    },
    "kpis": [
      {
        "label": {
          "th": "Daily Missions",
          "en": "Daily Missions"
        },
        "value": "3",
        "trend": "Today"
      },
      {
        "label": {
          "th": "Weekly Missions",
          "en": "Weekly Missions"
        },
        "value": "2",
        "trend": "This week"
      },
      {
        "label": {
          "th": "Completed",
          "en": "Completed"
        },
        "value": "7",
        "trend": "+2"
      },
      {
        "label": {
          "th": "Mission Points",
          "en": "Mission Points"
        },
        "value": "180",
        "trend": "+50"
      }
    ],
    "sections": [
      {
        "title": {
          "th": "ภาพรวมหน้า",
          "en": "Page Overview"
        },
        "body": {
          "th": "หน้านี้ออกแบบเป็น card-based layout ตามโครง prototype ใช้สำหรับดูข้อมูลภารกิจ พร้อมปุ่มเชื่อมต่อไปยังขั้นตอนถัดไป",
          "en": "This page uses the card-based prototype layout to show mission information and continue to the next workflow."
        },
        "items": [
          {
            "th": "แสดง KPI cards ด้านบนเพื่อสรุปสถานะสำคัญ",
            "en": "Top KPI cards summarize important status values."
          },
          {
            "th": "ใช้ตารางหรือการ์ดรายการสำหรับข้อมูลหลัก",
            "en": "Tables or list cards display the main records."
          },
          {
            "th": "มีปุ่ม Action เพื่อกดไปหน้าถัดไปใน Demo",
            "en": "Action buttons navigate to related demo pages."
          }
        ]
      },
      {
        "title": {
          "th": "ข้อมูลตัวอย่างสำหรับ Demo",
          "en": "Demo Data"
        },
        "body": {
          "th": "ข้อมูลทั้งหมดเป็น mock data เพื่อใช้ทดสอบ flow ก่อนเชื่อมต่อ backend จริง",
          "en": "All information is mock data for testing the workflow before backend integration."
        },
        "items": [
          {
            "th": "รองรับภาษาไทยและอังกฤษผ่านปุ่มใน Topbar",
            "en": "Thai and English are supported from the Topbar toggle."
          },
          {
            "th": "รองรับธีมสว่างและมืดผ่าน Theme Toggle",
            "en": "Light and dark themes are supported from the Theme Toggle."
          },
          {
            "th": "Sidebar และปุ่มในหน้าเชื่อมต่อ route จริงทุกหน้า",
            "en": "Sidebar and page buttons connect to real demo routes."
          }
        ]
      }
    ],
    "rows": [
      {
        "name": "Complete one lesson",
        "status": "Active",
        "owner": "Daily",
        "progress": "1/1"
      },
      {
        "name": "Pass one quiz",
        "status": "Active",
        "owner": "Daily",
        "progress": "0/1"
      },
      {
        "name": "Update IDP progress",
        "status": "Completed",
        "owner": "Weekly",
        "progress": "1/1"
      }
    ],
    "actions": [
      {
        "label": {
          "th": "กลับ Dashboard",
          "en": "Back to Dashboard"
        },
        "href": "/employee/dashboard"
      },
      {
        "label": {
          "th": "ไป Learning",
          "en": "Go to Learning"
        },
        "href": "/employee/my-learning"
      }
    ],
    "tags": [
      "mission"
    ]
  },
  "employee-missions-mission-detail": {
    "id": "employee-missions-mission-detail",
    "role": "employee",
    "path": "/employee/missions/mission-detail",
    "title": {
      "th": "รายละเอียดภารกิจ",
      "en": "Mission Detail"
    },
    "description": {
      "th": "หน้ารายละเอียดภารกิจสำหรับ Employee ใช้ดูข้อมูล ทำรายการ และเชื่อมต่อไปยัง Workflow ที่เกี่ยวข้องในระบบ",
      "en": "Mission Detail page for employees to review information, perform actions, and continue the related workflow."
    },
    "kpis": [
      {
        "label": {
          "th": "Daily Missions",
          "en": "Daily Missions"
        },
        "value": "3",
        "trend": "Today"
      },
      {
        "label": {
          "th": "Weekly Missions",
          "en": "Weekly Missions"
        },
        "value": "2",
        "trend": "This week"
      },
      {
        "label": {
          "th": "Completed",
          "en": "Completed"
        },
        "value": "7",
        "trend": "+2"
      },
      {
        "label": {
          "th": "Mission Points",
          "en": "Mission Points"
        },
        "value": "180",
        "trend": "+50"
      }
    ],
    "sections": [
      {
        "title": {
          "th": "ภาพรวมหน้า",
          "en": "Page Overview"
        },
        "body": {
          "th": "หน้านี้ออกแบบเป็น card-based layout ตามโครง prototype ใช้สำหรับดูข้อมูลภารกิจ พร้อมปุ่มเชื่อมต่อไปยังขั้นตอนถัดไป",
          "en": "This page uses the card-based prototype layout to show mission information and continue to the next workflow."
        },
        "items": [
          {
            "th": "แสดง KPI cards ด้านบนเพื่อสรุปสถานะสำคัญ",
            "en": "Top KPI cards summarize important status values."
          },
          {
            "th": "ใช้ตารางหรือการ์ดรายการสำหรับข้อมูลหลัก",
            "en": "Tables or list cards display the main records."
          },
          {
            "th": "มีปุ่ม Action เพื่อกดไปหน้าถัดไปใน Demo",
            "en": "Action buttons navigate to related demo pages."
          }
        ]
      },
      {
        "title": {
          "th": "ข้อมูลตัวอย่างสำหรับ Demo",
          "en": "Demo Data"
        },
        "body": {
          "th": "ข้อมูลทั้งหมดเป็น mock data เพื่อใช้ทดสอบ flow ก่อนเชื่อมต่อ backend จริง",
          "en": "All information is mock data for testing the workflow before backend integration."
        },
        "items": [
          {
            "th": "รองรับภาษาไทยและอังกฤษผ่านปุ่มใน Topbar",
            "en": "Thai and English are supported from the Topbar toggle."
          },
          {
            "th": "รองรับธีมสว่างและมืดผ่าน Theme Toggle",
            "en": "Light and dark themes are supported from the Theme Toggle."
          },
          {
            "th": "Sidebar และปุ่มในหน้าเชื่อมต่อ route จริงทุกหน้า",
            "en": "Sidebar and page buttons connect to real demo routes."
          }
        ]
      }
    ],
    "rows": [
      {
        "name": "Complete one lesson",
        "status": "Active",
        "owner": "Daily",
        "progress": "1/1"
      },
      {
        "name": "Pass one quiz",
        "status": "Active",
        "owner": "Daily",
        "progress": "0/1"
      },
      {
        "name": "Update IDP progress",
        "status": "Completed",
        "owner": "Weekly",
        "progress": "1/1"
      }
    ],
    "actions": [
      {
        "label": {
          "th": "กลับ Dashboard",
          "en": "Back to Dashboard"
        },
        "href": "/employee/dashboard"
      },
      {
        "label": {
          "th": "ไป Learning",
          "en": "Go to Learning"
        },
        "href": "/employee/my-learning"
      }
    ],
    "tags": [
      "mission"
    ]
  },
  "employee-points-badges": {
    "id": "employee-points-badges",
    "role": "employee",
    "path": "/employee/points-badges",
    "title": {
      "th": "คะแนนและเหรียญตรา",
      "en": "Points & Badges"
    },
    "description": {
      "th": "หน้าคะแนนและเหรียญตราสำหรับ Employee ใช้ดูข้อมูล ทำรายการ และเชื่อมต่อไปยัง Workflow ที่เกี่ยวข้องในระบบ",
      "en": "Points & Badges page for employees to review information, perform actions, and continue the related workflow."
    },
    "kpis": [
      {
        "label": {
          "th": "Available Points",
          "en": "Available Points"
        },
        "value": "2,450",
        "trend": "+180"
      },
      {
        "label": {
          "th": "Used Points",
          "en": "Used Points"
        },
        "value": "800",
        "trend": "Redeemed"
      },
      {
        "label": {
          "th": "Expiring Points",
          "en": "Expiring Points"
        },
        "value": "120",
        "trend": "30 days"
      },
      {
        "label": {
          "th": "Badges",
          "en": "Badges"
        },
        "value": "9",
        "trend": "+1"
      }
    ],
    "sections": [
      {
        "title": {
          "th": "ภาพรวมหน้า",
          "en": "Page Overview"
        },
        "body": {
          "th": "หน้านี้ออกแบบเป็น card-based layout ตามโครง prototype ใช้สำหรับดูข้อมูลคะแนน, เหรียญตรา พร้อมปุ่มเชื่อมต่อไปยังขั้นตอนถัดไป",
          "en": "This page uses the card-based prototype layout to show points, badges information and continue to the next workflow."
        },
        "items": [
          {
            "th": "แสดง KPI cards ด้านบนเพื่อสรุปสถานะสำคัญ",
            "en": "Top KPI cards summarize important status values."
          },
          {
            "th": "ใช้ตารางหรือการ์ดรายการสำหรับข้อมูลหลัก",
            "en": "Tables or list cards display the main records."
          },
          {
            "th": "มีปุ่ม Action เพื่อกดไปหน้าถัดไปใน Demo",
            "en": "Action buttons navigate to related demo pages."
          }
        ]
      },
      {
        "title": {
          "th": "ข้อมูลตัวอย่างสำหรับ Demo",
          "en": "Demo Data"
        },
        "body": {
          "th": "ข้อมูลทั้งหมดเป็น mock data เพื่อใช้ทดสอบ flow ก่อนเชื่อมต่อ backend จริง",
          "en": "All information is mock data for testing the workflow before backend integration."
        },
        "items": [
          {
            "th": "รองรับภาษาไทยและอังกฤษผ่านปุ่มใน Topbar",
            "en": "Thai and English are supported from the Topbar toggle."
          },
          {
            "th": "รองรับธีมสว่างและมืดผ่าน Theme Toggle",
            "en": "Light and dark themes are supported from the Theme Toggle."
          },
          {
            "th": "Sidebar และปุ่มในหน้าเชื่อมต่อ route จริงทุกหน้า",
            "en": "Sidebar and page buttons connect to real demo routes."
          }
        ]
      }
    ],
    "rows": [
      {
        "name": "Create Impact",
        "status": "Active",
        "owner": "System",
        "progress": "Ready"
      },
      {
        "name": "Adaptive Learning",
        "status": "Pending",
        "owner": "AI",
        "progress": "In review"
      },
      {
        "name": "Reward Pickup",
        "status": "Completed",
        "owner": "Admin",
        "progress": "Closed"
      }
    ],
    "actions": [
      {
        "label": {
          "th": "กลับ Dashboard",
          "en": "Back to Dashboard"
        },
        "href": "/employee/dashboard"
      },
      {
        "label": {
          "th": "ไป Learning",
          "en": "Go to Learning"
        },
        "href": "/employee/my-learning"
      }
    ],
    "tags": [
      "points",
      "badges"
    ]
  },
  "employee-points-badges-point-transaction-history": {
    "id": "employee-points-badges-point-transaction-history",
    "role": "employee",
    "path": "/employee/points-badges/point-transaction-history",
    "title": {
      "th": "ประวัติคะแนน",
      "en": "Point Transaction History"
    },
    "description": {
      "th": "หน้าประวัติคะแนนสำหรับ Employee ใช้ดูข้อมูล ทำรายการ และเชื่อมต่อไปยัง Workflow ที่เกี่ยวข้องในระบบ",
      "en": "Point Transaction History page for employees to review information, perform actions, and continue the related workflow."
    },
    "kpis": [
      {
        "label": {
          "th": "Available Points",
          "en": "Available Points"
        },
        "value": "2,450",
        "trend": "+180"
      },
      {
        "label": {
          "th": "Used Points",
          "en": "Used Points"
        },
        "value": "800",
        "trend": "Redeemed"
      },
      {
        "label": {
          "th": "Expiring Points",
          "en": "Expiring Points"
        },
        "value": "120",
        "trend": "30 days"
      },
      {
        "label": {
          "th": "Badges",
          "en": "Badges"
        },
        "value": "9",
        "trend": "+1"
      }
    ],
    "sections": [
      {
        "title": {
          "th": "ภาพรวมหน้า",
          "en": "Page Overview"
        },
        "body": {
          "th": "หน้านี้ออกแบบเป็น card-based layout ตามโครง prototype ใช้สำหรับดูข้อมูลคะแนน, เหรียญตรา พร้อมปุ่มเชื่อมต่อไปยังขั้นตอนถัดไป",
          "en": "This page uses the card-based prototype layout to show points, badges information and continue to the next workflow."
        },
        "items": [
          {
            "th": "แสดง KPI cards ด้านบนเพื่อสรุปสถานะสำคัญ",
            "en": "Top KPI cards summarize important status values."
          },
          {
            "th": "ใช้ตารางหรือการ์ดรายการสำหรับข้อมูลหลัก",
            "en": "Tables or list cards display the main records."
          },
          {
            "th": "มีปุ่ม Action เพื่อกดไปหน้าถัดไปใน Demo",
            "en": "Action buttons navigate to related demo pages."
          }
        ]
      },
      {
        "title": {
          "th": "ข้อมูลตัวอย่างสำหรับ Demo",
          "en": "Demo Data"
        },
        "body": {
          "th": "ข้อมูลทั้งหมดเป็น mock data เพื่อใช้ทดสอบ flow ก่อนเชื่อมต่อ backend จริง",
          "en": "All information is mock data for testing the workflow before backend integration."
        },
        "items": [
          {
            "th": "รองรับภาษาไทยและอังกฤษผ่านปุ่มใน Topbar",
            "en": "Thai and English are supported from the Topbar toggle."
          },
          {
            "th": "รองรับธีมสว่างและมืดผ่าน Theme Toggle",
            "en": "Light and dark themes are supported from the Theme Toggle."
          },
          {
            "th": "Sidebar และปุ่มในหน้าเชื่อมต่อ route จริงทุกหน้า",
            "en": "Sidebar and page buttons connect to real demo routes."
          }
        ]
      }
    ],
    "rows": [
      {
        "name": "Create Impact",
        "status": "Active",
        "owner": "System",
        "progress": "Ready"
      },
      {
        "name": "Adaptive Learning",
        "status": "Pending",
        "owner": "AI",
        "progress": "In review"
      },
      {
        "name": "Reward Pickup",
        "status": "Completed",
        "owner": "Admin",
        "progress": "Closed"
      }
    ],
    "actions": [
      {
        "label": {
          "th": "กลับ Dashboard",
          "en": "Back to Dashboard"
        },
        "href": "/employee/dashboard"
      },
      {
        "label": {
          "th": "ไป Learning",
          "en": "Go to Learning"
        },
        "href": "/employee/my-learning"
      }
    ],
    "tags": [
      "points",
      "badges"
    ]
  },
  "employee-points-badges-badge-detail": {
    "id": "employee-points-badges-badge-detail",
    "role": "employee",
    "path": "/employee/points-badges/badge-detail",
    "title": {
      "th": "รายละเอียดเหรียญตรา",
      "en": "Badge Detail"
    },
    "description": {
      "th": "หน้ารายละเอียดเหรียญตราสำหรับ Employee ใช้ดูข้อมูล ทำรายการ และเชื่อมต่อไปยัง Workflow ที่เกี่ยวข้องในระบบ",
      "en": "Badge Detail page for employees to review information, perform actions, and continue the related workflow."
    },
    "kpis": [
      {
        "label": {
          "th": "Available Points",
          "en": "Available Points"
        },
        "value": "2,450",
        "trend": "+180"
      },
      {
        "label": {
          "th": "Used Points",
          "en": "Used Points"
        },
        "value": "800",
        "trend": "Redeemed"
      },
      {
        "label": {
          "th": "Expiring Points",
          "en": "Expiring Points"
        },
        "value": "120",
        "trend": "30 days"
      },
      {
        "label": {
          "th": "Badges",
          "en": "Badges"
        },
        "value": "9",
        "trend": "+1"
      }
    ],
    "sections": [
      {
        "title": {
          "th": "ภาพรวมหน้า",
          "en": "Page Overview"
        },
        "body": {
          "th": "หน้านี้ออกแบบเป็น card-based layout ตามโครง prototype ใช้สำหรับดูข้อมูลคะแนน, เหรียญตรา พร้อมปุ่มเชื่อมต่อไปยังขั้นตอนถัดไป",
          "en": "This page uses the card-based prototype layout to show points, badges information and continue to the next workflow."
        },
        "items": [
          {
            "th": "แสดง KPI cards ด้านบนเพื่อสรุปสถานะสำคัญ",
            "en": "Top KPI cards summarize important status values."
          },
          {
            "th": "ใช้ตารางหรือการ์ดรายการสำหรับข้อมูลหลัก",
            "en": "Tables or list cards display the main records."
          },
          {
            "th": "มีปุ่ม Action เพื่อกดไปหน้าถัดไปใน Demo",
            "en": "Action buttons navigate to related demo pages."
          }
        ]
      },
      {
        "title": {
          "th": "ข้อมูลตัวอย่างสำหรับ Demo",
          "en": "Demo Data"
        },
        "body": {
          "th": "ข้อมูลทั้งหมดเป็น mock data เพื่อใช้ทดสอบ flow ก่อนเชื่อมต่อ backend จริง",
          "en": "All information is mock data for testing the workflow before backend integration."
        },
        "items": [
          {
            "th": "รองรับภาษาไทยและอังกฤษผ่านปุ่มใน Topbar",
            "en": "Thai and English are supported from the Topbar toggle."
          },
          {
            "th": "รองรับธีมสว่างและมืดผ่าน Theme Toggle",
            "en": "Light and dark themes are supported from the Theme Toggle."
          },
          {
            "th": "Sidebar และปุ่มในหน้าเชื่อมต่อ route จริงทุกหน้า",
            "en": "Sidebar and page buttons connect to real demo routes."
          }
        ]
      }
    ],
    "rows": [
      {
        "name": "Create Impact",
        "status": "Active",
        "owner": "System",
        "progress": "Ready"
      },
      {
        "name": "Adaptive Learning",
        "status": "Pending",
        "owner": "AI",
        "progress": "In review"
      },
      {
        "name": "Reward Pickup",
        "status": "Completed",
        "owner": "Admin",
        "progress": "Closed"
      }
    ],
    "actions": [
      {
        "label": {
          "th": "กลับ Dashboard",
          "en": "Back to Dashboard"
        },
        "href": "/employee/dashboard"
      },
      {
        "label": {
          "th": "ไป Learning",
          "en": "Go to Learning"
        },
        "href": "/employee/my-learning"
      }
    ],
    "tags": [
      "points",
      "badges"
    ]
  },
  "employee-rewards": {
    "id": "employee-rewards",
    "role": "employee",
    "path": "/employee/rewards",
    "title": {
      "th": "รางวัล",
      "en": "Rewards"
    },
    "description": {
      "th": "หน้ารางวัลสำหรับ Employee ใช้ดูข้อมูล ทำรายการ และเชื่อมต่อไปยัง Workflow ที่เกี่ยวข้องในระบบ",
      "en": "Rewards page for employees to review information, perform actions, and continue the related workflow."
    },
    "kpis": [
      {
        "label": {
          "th": "Reward Catalog",
          "en": "Reward Catalog"
        },
        "value": "24",
        "trend": "Items"
      },
      {
        "label": {
          "th": "Pending Approval",
          "en": "Pending Approval"
        },
        "value": "5",
        "trend": "Review"
      },
      {
        "label": {
          "th": "Pending Pickup",
          "en": "Pending Pickup"
        },
        "value": "3",
        "trend": "Ready"
      },
      {
        "label": {
          "th": "Claimed",
          "en": "Claimed"
        },
        "value": "18",
        "trend": "+4"
      }
    ],
    "sections": [
      {
        "title": {
          "th": "ภาพรวมหน้า",
          "en": "Page Overview"
        },
        "body": {
          "th": "หน้านี้ออกแบบเป็น card-based layout ตามโครง prototype ใช้สำหรับดูข้อมูลรางวัล พร้อมปุ่มเชื่อมต่อไปยังขั้นตอนถัดไป",
          "en": "This page uses the card-based prototype layout to show reward information and continue to the next workflow."
        },
        "items": [
          {
            "th": "แสดง KPI cards ด้านบนเพื่อสรุปสถานะสำคัญ",
            "en": "Top KPI cards summarize important status values."
          },
          {
            "th": "ใช้ตารางหรือการ์ดรายการสำหรับข้อมูลหลัก",
            "en": "Tables or list cards display the main records."
          },
          {
            "th": "มีปุ่ม Action เพื่อกดไปหน้าถัดไปใน Demo",
            "en": "Action buttons navigate to related demo pages."
          }
        ]
      },
      {
        "title": {
          "th": "ข้อมูลตัวอย่างสำหรับ Demo",
          "en": "Demo Data"
        },
        "body": {
          "th": "ข้อมูลทั้งหมดเป็น mock data เพื่อใช้ทดสอบ flow ก่อนเชื่อมต่อ backend จริง",
          "en": "All information is mock data for testing the workflow before backend integration."
        },
        "items": [
          {
            "th": "รองรับภาษาไทยและอังกฤษผ่านปุ่มใน Topbar",
            "en": "Thai and English are supported from the Topbar toggle."
          },
          {
            "th": "รองรับธีมสว่างและมืดผ่าน Theme Toggle",
            "en": "Light and dark themes are supported from the Theme Toggle."
          },
          {
            "th": "Sidebar และปุ่มในหน้าเชื่อมต่อ route จริงทุกหน้า",
            "en": "Sidebar and page buttons connect to real demo routes."
          }
        ]
      }
    ],
    "rows": [
      {
        "name": "1Moby T-Shirt",
        "status": "Pending Pickup",
        "owner": "Employee",
        "progress": "800 pts"
      },
      {
        "name": "Coffee Voucher",
        "status": "Available",
        "owner": "Catalog",
        "progress": "300 pts"
      },
      {
        "name": "Learning Gift Set",
        "status": "Pending Approval",
        "owner": "Admin",
        "progress": "1,200 pts"
      }
    ],
    "actions": [
      {
        "label": {
          "th": "ดูรายละเอียดรางวัล",
          "en": "View Reward Detail"
        },
        "href": "/employee/rewards/reward-detail"
      },
      {
        "label": {
          "th": "ยืนยันแลกรางวัล",
          "en": "Redeem"
        },
        "href": "/employee/rewards/redeem-confirmation"
      },
      {
        "label": {
          "th": "ประวัติรางวัล",
          "en": "Reward History"
        },
        "href": "/employee/rewards/reward-history"
      }
    ],
    "tags": [
      "reward"
    ]
  },
  "employee-rewards-reward-detail": {
    "id": "employee-rewards-reward-detail",
    "role": "employee",
    "path": "/employee/rewards/reward-detail",
    "title": {
      "th": "รายละเอียดรางวัล",
      "en": "Reward Detail"
    },
    "description": {
      "th": "หน้ารายละเอียดรางวัลสำหรับ Employee ใช้ดูข้อมูล ทำรายการ และเชื่อมต่อไปยัง Workflow ที่เกี่ยวข้องในระบบ",
      "en": "Reward Detail page for employees to review information, perform actions, and continue the related workflow."
    },
    "kpis": [
      {
        "label": {
          "th": "Reward Catalog",
          "en": "Reward Catalog"
        },
        "value": "24",
        "trend": "Items"
      },
      {
        "label": {
          "th": "Pending Approval",
          "en": "Pending Approval"
        },
        "value": "5",
        "trend": "Review"
      },
      {
        "label": {
          "th": "Pending Pickup",
          "en": "Pending Pickup"
        },
        "value": "3",
        "trend": "Ready"
      },
      {
        "label": {
          "th": "Claimed",
          "en": "Claimed"
        },
        "value": "18",
        "trend": "+4"
      }
    ],
    "sections": [
      {
        "title": {
          "th": "ภาพรวมหน้า",
          "en": "Page Overview"
        },
        "body": {
          "th": "หน้านี้ออกแบบเป็น card-based layout ตามโครง prototype ใช้สำหรับดูข้อมูลรางวัล พร้อมปุ่มเชื่อมต่อไปยังขั้นตอนถัดไป",
          "en": "This page uses the card-based prototype layout to show reward information and continue to the next workflow."
        },
        "items": [
          {
            "th": "แสดง KPI cards ด้านบนเพื่อสรุปสถานะสำคัญ",
            "en": "Top KPI cards summarize important status values."
          },
          {
            "th": "ใช้ตารางหรือการ์ดรายการสำหรับข้อมูลหลัก",
            "en": "Tables or list cards display the main records."
          },
          {
            "th": "มีปุ่ม Action เพื่อกดไปหน้าถัดไปใน Demo",
            "en": "Action buttons navigate to related demo pages."
          }
        ]
      },
      {
        "title": {
          "th": "ข้อมูลตัวอย่างสำหรับ Demo",
          "en": "Demo Data"
        },
        "body": {
          "th": "ข้อมูลทั้งหมดเป็น mock data เพื่อใช้ทดสอบ flow ก่อนเชื่อมต่อ backend จริง",
          "en": "All information is mock data for testing the workflow before backend integration."
        },
        "items": [
          {
            "th": "รองรับภาษาไทยและอังกฤษผ่านปุ่มใน Topbar",
            "en": "Thai and English are supported from the Topbar toggle."
          },
          {
            "th": "รองรับธีมสว่างและมืดผ่าน Theme Toggle",
            "en": "Light and dark themes are supported from the Theme Toggle."
          },
          {
            "th": "Sidebar และปุ่มในหน้าเชื่อมต่อ route จริงทุกหน้า",
            "en": "Sidebar and page buttons connect to real demo routes."
          }
        ]
      }
    ],
    "rows": [
      {
        "name": "1Moby T-Shirt",
        "status": "Pending Pickup",
        "owner": "Employee",
        "progress": "800 pts"
      },
      {
        "name": "Coffee Voucher",
        "status": "Available",
        "owner": "Catalog",
        "progress": "300 pts"
      },
      {
        "name": "Learning Gift Set",
        "status": "Pending Approval",
        "owner": "Admin",
        "progress": "1,200 pts"
      }
    ],
    "actions": [
      {
        "label": {
          "th": "ดูรายละเอียดรางวัล",
          "en": "View Reward Detail"
        },
        "href": "/employee/rewards/reward-detail"
      },
      {
        "label": {
          "th": "ยืนยันแลกรางวัล",
          "en": "Redeem"
        },
        "href": "/employee/rewards/redeem-confirmation"
      },
      {
        "label": {
          "th": "ประวัติรางวัล",
          "en": "Reward History"
        },
        "href": "/employee/rewards/reward-history"
      }
    ],
    "tags": [
      "reward"
    ]
  },
  "employee-rewards-redeem-confirmation": {
    "id": "employee-rewards-redeem-confirmation",
    "role": "employee",
    "path": "/employee/rewards/redeem-confirmation",
    "title": {
      "th": "ยืนยันการแลกรางวัล",
      "en": "Redeem Confirmation"
    },
    "description": {
      "th": "หน้ายืนยันการแลกรางวัลสำหรับ Employee ใช้ดูข้อมูล ทำรายการ และเชื่อมต่อไปยัง Workflow ที่เกี่ยวข้องในระบบ",
      "en": "Redeem Confirmation page for employees to review information, perform actions, and continue the related workflow."
    },
    "kpis": [
      {
        "label": {
          "th": "Reward Catalog",
          "en": "Reward Catalog"
        },
        "value": "24",
        "trend": "Items"
      },
      {
        "label": {
          "th": "Pending Approval",
          "en": "Pending Approval"
        },
        "value": "5",
        "trend": "Review"
      },
      {
        "label": {
          "th": "Pending Pickup",
          "en": "Pending Pickup"
        },
        "value": "3",
        "trend": "Ready"
      },
      {
        "label": {
          "th": "Claimed",
          "en": "Claimed"
        },
        "value": "18",
        "trend": "+4"
      }
    ],
    "sections": [
      {
        "title": {
          "th": "ภาพรวมหน้า",
          "en": "Page Overview"
        },
        "body": {
          "th": "หน้านี้ออกแบบเป็น card-based layout ตามโครง prototype ใช้สำหรับดูข้อมูลรางวัล พร้อมปุ่มเชื่อมต่อไปยังขั้นตอนถัดไป",
          "en": "This page uses the card-based prototype layout to show reward information and continue to the next workflow."
        },
        "items": [
          {
            "th": "แสดง KPI cards ด้านบนเพื่อสรุปสถานะสำคัญ",
            "en": "Top KPI cards summarize important status values."
          },
          {
            "th": "ใช้ตารางหรือการ์ดรายการสำหรับข้อมูลหลัก",
            "en": "Tables or list cards display the main records."
          },
          {
            "th": "มีปุ่ม Action เพื่อกดไปหน้าถัดไปใน Demo",
            "en": "Action buttons navigate to related demo pages."
          }
        ]
      },
      {
        "title": {
          "th": "ข้อมูลตัวอย่างสำหรับ Demo",
          "en": "Demo Data"
        },
        "body": {
          "th": "ข้อมูลทั้งหมดเป็น mock data เพื่อใช้ทดสอบ flow ก่อนเชื่อมต่อ backend จริง",
          "en": "All information is mock data for testing the workflow before backend integration."
        },
        "items": [
          {
            "th": "รองรับภาษาไทยและอังกฤษผ่านปุ่มใน Topbar",
            "en": "Thai and English are supported from the Topbar toggle."
          },
          {
            "th": "รองรับธีมสว่างและมืดผ่าน Theme Toggle",
            "en": "Light and dark themes are supported from the Theme Toggle."
          },
          {
            "th": "Sidebar และปุ่มในหน้าเชื่อมต่อ route จริงทุกหน้า",
            "en": "Sidebar and page buttons connect to real demo routes."
          }
        ]
      }
    ],
    "rows": [
      {
        "name": "1Moby T-Shirt",
        "status": "Pending Pickup",
        "owner": "Employee",
        "progress": "800 pts"
      },
      {
        "name": "Coffee Voucher",
        "status": "Available",
        "owner": "Catalog",
        "progress": "300 pts"
      },
      {
        "name": "Learning Gift Set",
        "status": "Pending Approval",
        "owner": "Admin",
        "progress": "1,200 pts"
      }
    ],
    "actions": [
      {
        "label": {
          "th": "ดูรายละเอียดรางวัล",
          "en": "View Reward Detail"
        },
        "href": "/employee/rewards/reward-detail"
      },
      {
        "label": {
          "th": "ยืนยันแลกรางวัล",
          "en": "Redeem"
        },
        "href": "/employee/rewards/redeem-confirmation"
      },
      {
        "label": {
          "th": "ประวัติรางวัล",
          "en": "Reward History"
        },
        "href": "/employee/rewards/reward-history"
      }
    ],
    "tags": [
      "reward"
    ]
  },
  "employee-rewards-pending-pickup": {
    "id": "employee-rewards-pending-pickup",
    "role": "employee",
    "path": "/employee/rewards/pending-pickup",
    "title": {
      "th": "รอรับรางวัล",
      "en": "Pending Pickup"
    },
    "description": {
      "th": "หน้ารอรับรางวัลสำหรับ Employee ใช้ดูข้อมูล ทำรายการ และเชื่อมต่อไปยัง Workflow ที่เกี่ยวข้องในระบบ",
      "en": "Pending Pickup page for employees to review information, perform actions, and continue the related workflow."
    },
    "kpis": [
      {
        "label": {
          "th": "Reward Catalog",
          "en": "Reward Catalog"
        },
        "value": "24",
        "trend": "Items"
      },
      {
        "label": {
          "th": "Pending Approval",
          "en": "Pending Approval"
        },
        "value": "5",
        "trend": "Review"
      },
      {
        "label": {
          "th": "Pending Pickup",
          "en": "Pending Pickup"
        },
        "value": "3",
        "trend": "Ready"
      },
      {
        "label": {
          "th": "Claimed",
          "en": "Claimed"
        },
        "value": "18",
        "trend": "+4"
      }
    ],
    "sections": [
      {
        "title": {
          "th": "ภาพรวมหน้า",
          "en": "Page Overview"
        },
        "body": {
          "th": "หน้านี้ออกแบบเป็น card-based layout ตามโครง prototype ใช้สำหรับดูข้อมูลรางวัล พร้อมปุ่มเชื่อมต่อไปยังขั้นตอนถัดไป",
          "en": "This page uses the card-based prototype layout to show reward information and continue to the next workflow."
        },
        "items": [
          {
            "th": "แสดง KPI cards ด้านบนเพื่อสรุปสถานะสำคัญ",
            "en": "Top KPI cards summarize important status values."
          },
          {
            "th": "ใช้ตารางหรือการ์ดรายการสำหรับข้อมูลหลัก",
            "en": "Tables or list cards display the main records."
          },
          {
            "th": "มีปุ่ม Action เพื่อกดไปหน้าถัดไปใน Demo",
            "en": "Action buttons navigate to related demo pages."
          }
        ]
      },
      {
        "title": {
          "th": "ข้อมูลตัวอย่างสำหรับ Demo",
          "en": "Demo Data"
        },
        "body": {
          "th": "ข้อมูลทั้งหมดเป็น mock data เพื่อใช้ทดสอบ flow ก่อนเชื่อมต่อ backend จริง",
          "en": "All information is mock data for testing the workflow before backend integration."
        },
        "items": [
          {
            "th": "รองรับภาษาไทยและอังกฤษผ่านปุ่มใน Topbar",
            "en": "Thai and English are supported from the Topbar toggle."
          },
          {
            "th": "รองรับธีมสว่างและมืดผ่าน Theme Toggle",
            "en": "Light and dark themes are supported from the Theme Toggle."
          },
          {
            "th": "Sidebar และปุ่มในหน้าเชื่อมต่อ route จริงทุกหน้า",
            "en": "Sidebar and page buttons connect to real demo routes."
          }
        ]
      }
    ],
    "rows": [
      {
        "name": "1Moby T-Shirt",
        "status": "Pending Pickup",
        "owner": "Employee",
        "progress": "800 pts"
      },
      {
        "name": "Coffee Voucher",
        "status": "Available",
        "owner": "Catalog",
        "progress": "300 pts"
      },
      {
        "name": "Learning Gift Set",
        "status": "Pending Approval",
        "owner": "Admin",
        "progress": "1,200 pts"
      }
    ],
    "actions": [
      {
        "label": {
          "th": "ดูรายละเอียดรางวัล",
          "en": "View Reward Detail"
        },
        "href": "/employee/rewards/reward-detail"
      },
      {
        "label": {
          "th": "ยืนยันแลกรางวัล",
          "en": "Redeem"
        },
        "href": "/employee/rewards/redeem-confirmation"
      },
      {
        "label": {
          "th": "ประวัติรางวัล",
          "en": "Reward History"
        },
        "href": "/employee/rewards/reward-history"
      }
    ],
    "tags": [
      "reward"
    ]
  },
  "employee-rewards-reward-history": {
    "id": "employee-rewards-reward-history",
    "role": "employee",
    "path": "/employee/rewards/reward-history",
    "title": {
      "th": "ประวัติการแลกรางวัล",
      "en": "Reward History"
    },
    "description": {
      "th": "หน้าประวัติการแลกรางวัลสำหรับ Employee ใช้ดูข้อมูล ทำรายการ และเชื่อมต่อไปยัง Workflow ที่เกี่ยวข้องในระบบ",
      "en": "Reward History page for employees to review information, perform actions, and continue the related workflow."
    },
    "kpis": [
      {
        "label": {
          "th": "Reward Catalog",
          "en": "Reward Catalog"
        },
        "value": "24",
        "trend": "Items"
      },
      {
        "label": {
          "th": "Pending Approval",
          "en": "Pending Approval"
        },
        "value": "5",
        "trend": "Review"
      },
      {
        "label": {
          "th": "Pending Pickup",
          "en": "Pending Pickup"
        },
        "value": "3",
        "trend": "Ready"
      },
      {
        "label": {
          "th": "Claimed",
          "en": "Claimed"
        },
        "value": "18",
        "trend": "+4"
      }
    ],
    "sections": [
      {
        "title": {
          "th": "ภาพรวมหน้า",
          "en": "Page Overview"
        },
        "body": {
          "th": "หน้านี้ออกแบบเป็น card-based layout ตามโครง prototype ใช้สำหรับดูข้อมูลรางวัล พร้อมปุ่มเชื่อมต่อไปยังขั้นตอนถัดไป",
          "en": "This page uses the card-based prototype layout to show reward information and continue to the next workflow."
        },
        "items": [
          {
            "th": "แสดง KPI cards ด้านบนเพื่อสรุปสถานะสำคัญ",
            "en": "Top KPI cards summarize important status values."
          },
          {
            "th": "ใช้ตารางหรือการ์ดรายการสำหรับข้อมูลหลัก",
            "en": "Tables or list cards display the main records."
          },
          {
            "th": "มีปุ่ม Action เพื่อกดไปหน้าถัดไปใน Demo",
            "en": "Action buttons navigate to related demo pages."
          }
        ]
      },
      {
        "title": {
          "th": "ข้อมูลตัวอย่างสำหรับ Demo",
          "en": "Demo Data"
        },
        "body": {
          "th": "ข้อมูลทั้งหมดเป็น mock data เพื่อใช้ทดสอบ flow ก่อนเชื่อมต่อ backend จริง",
          "en": "All information is mock data for testing the workflow before backend integration."
        },
        "items": [
          {
            "th": "รองรับภาษาไทยและอังกฤษผ่านปุ่มใน Topbar",
            "en": "Thai and English are supported from the Topbar toggle."
          },
          {
            "th": "รองรับธีมสว่างและมืดผ่าน Theme Toggle",
            "en": "Light and dark themes are supported from the Theme Toggle."
          },
          {
            "th": "Sidebar และปุ่มในหน้าเชื่อมต่อ route จริงทุกหน้า",
            "en": "Sidebar and page buttons connect to real demo routes."
          }
        ]
      }
    ],
    "rows": [
      {
        "name": "1Moby T-Shirt",
        "status": "Pending Pickup",
        "owner": "Employee",
        "progress": "800 pts"
      },
      {
        "name": "Coffee Voucher",
        "status": "Available",
        "owner": "Catalog",
        "progress": "300 pts"
      },
      {
        "name": "Learning Gift Set",
        "status": "Pending Approval",
        "owner": "Admin",
        "progress": "1,200 pts"
      }
    ],
    "actions": [
      {
        "label": {
          "th": "ดูรายละเอียดรางวัล",
          "en": "View Reward Detail"
        },
        "href": "/employee/rewards/reward-detail"
      },
      {
        "label": {
          "th": "ยืนยันแลกรางวัล",
          "en": "Redeem"
        },
        "href": "/employee/rewards/redeem-confirmation"
      },
      {
        "label": {
          "th": "ประวัติรางวัล",
          "en": "Reward History"
        },
        "href": "/employee/rewards/reward-history"
      }
    ],
    "tags": [
      "reward"
    ]
  },
  "employee-notifications": {
    "id": "employee-notifications",
    "role": "employee",
    "path": "/employee/notifications",
    "title": {
      "th": "การแจ้งเตือน",
      "en": "Notifications"
    },
    "description": {
      "th": "หน้าการแจ้งเตือนสำหรับ Employee ใช้ดูข้อมูล ทำรายการ และเชื่อมต่อไปยัง Workflow ที่เกี่ยวข้องในระบบ",
      "en": "Notifications page for employees to review information, perform actions, and continue the related workflow."
    },
    "kpis": [
      {
        "label": {
          "th": "Unread",
          "en": "Unread"
        },
        "value": "7",
        "trend": "New"
      },
      {
        "label": {
          "th": "Assessment",
          "en": "Assessment"
        },
        "value": "2",
        "trend": "Due"
      },
      {
        "label": {
          "th": "Learning",
          "en": "Learning"
        },
        "value": "4",
        "trend": "Updates"
      },
      {
        "label": {
          "th": "Reward",
          "en": "Reward"
        },
        "value": "1",
        "trend": "Pickup"
      }
    ],
    "sections": [
      {
        "title": {
          "th": "ภาพรวมหน้า",
          "en": "Page Overview"
        },
        "body": {
          "th": "หน้านี้ออกแบบเป็น card-based layout ตามโครง prototype ใช้สำหรับดูข้อมูลแจ้งเตือน พร้อมปุ่มเชื่อมต่อไปยังขั้นตอนถัดไป",
          "en": "This page uses the card-based prototype layout to show notification information and continue to the next workflow."
        },
        "items": [
          {
            "th": "แสดง KPI cards ด้านบนเพื่อสรุปสถานะสำคัญ",
            "en": "Top KPI cards summarize important status values."
          },
          {
            "th": "ใช้ตารางหรือการ์ดรายการสำหรับข้อมูลหลัก",
            "en": "Tables or list cards display the main records."
          },
          {
            "th": "มีปุ่ม Action เพื่อกดไปหน้าถัดไปใน Demo",
            "en": "Action buttons navigate to related demo pages."
          }
        ]
      },
      {
        "title": {
          "th": "ข้อมูลตัวอย่างสำหรับ Demo",
          "en": "Demo Data"
        },
        "body": {
          "th": "ข้อมูลทั้งหมดเป็น mock data เพื่อใช้ทดสอบ flow ก่อนเชื่อมต่อ backend จริง",
          "en": "All information is mock data for testing the workflow before backend integration."
        },
        "items": [
          {
            "th": "รองรับภาษาไทยและอังกฤษผ่านปุ่มใน Topbar",
            "en": "Thai and English are supported from the Topbar toggle."
          },
          {
            "th": "รองรับธีมสว่างและมืดผ่าน Theme Toggle",
            "en": "Light and dark themes are supported from the Theme Toggle."
          },
          {
            "th": "Sidebar และปุ่มในหน้าเชื่อมต่อ route จริงทุกหน้า",
            "en": "Sidebar and page buttons connect to real demo routes."
          }
        ]
      }
    ],
    "rows": [
      {
        "name": "Create Impact",
        "status": "Active",
        "owner": "System",
        "progress": "Ready"
      },
      {
        "name": "Adaptive Learning",
        "status": "Pending",
        "owner": "AI",
        "progress": "In review"
      },
      {
        "name": "Reward Pickup",
        "status": "Completed",
        "owner": "Admin",
        "progress": "Closed"
      }
    ],
    "actions": [
      {
        "label": {
          "th": "กลับ Dashboard",
          "en": "Back to Dashboard"
        },
        "href": "/employee/dashboard"
      },
      {
        "label": {
          "th": "ไป Learning",
          "en": "Go to Learning"
        },
        "href": "/employee/my-learning"
      }
    ],
    "tags": [
      "notification"
    ]
  },
  "employee-notifications-notification-detail": {
    "id": "employee-notifications-notification-detail",
    "role": "employee",
    "path": "/employee/notifications/notification-detail",
    "title": {
      "th": "รายละเอียดแจ้งเตือน",
      "en": "Notification Detail"
    },
    "description": {
      "th": "หน้ารายละเอียดแจ้งเตือนสำหรับ Employee ใช้ดูข้อมูล ทำรายการ และเชื่อมต่อไปยัง Workflow ที่เกี่ยวข้องในระบบ",
      "en": "Notification Detail page for employees to review information, perform actions, and continue the related workflow."
    },
    "kpis": [
      {
        "label": {
          "th": "Unread",
          "en": "Unread"
        },
        "value": "7",
        "trend": "New"
      },
      {
        "label": {
          "th": "Assessment",
          "en": "Assessment"
        },
        "value": "2",
        "trend": "Due"
      },
      {
        "label": {
          "th": "Learning",
          "en": "Learning"
        },
        "value": "4",
        "trend": "Updates"
      },
      {
        "label": {
          "th": "Reward",
          "en": "Reward"
        },
        "value": "1",
        "trend": "Pickup"
      }
    ],
    "sections": [
      {
        "title": {
          "th": "ภาพรวมหน้า",
          "en": "Page Overview"
        },
        "body": {
          "th": "หน้านี้ออกแบบเป็น card-based layout ตามโครง prototype ใช้สำหรับดูข้อมูลแจ้งเตือน พร้อมปุ่มเชื่อมต่อไปยังขั้นตอนถัดไป",
          "en": "This page uses the card-based prototype layout to show notification information and continue to the next workflow."
        },
        "items": [
          {
            "th": "แสดง KPI cards ด้านบนเพื่อสรุปสถานะสำคัญ",
            "en": "Top KPI cards summarize important status values."
          },
          {
            "th": "ใช้ตารางหรือการ์ดรายการสำหรับข้อมูลหลัก",
            "en": "Tables or list cards display the main records."
          },
          {
            "th": "มีปุ่ม Action เพื่อกดไปหน้าถัดไปใน Demo",
            "en": "Action buttons navigate to related demo pages."
          }
        ]
      },
      {
        "title": {
          "th": "ข้อมูลตัวอย่างสำหรับ Demo",
          "en": "Demo Data"
        },
        "body": {
          "th": "ข้อมูลทั้งหมดเป็น mock data เพื่อใช้ทดสอบ flow ก่อนเชื่อมต่อ backend จริง",
          "en": "All information is mock data for testing the workflow before backend integration."
        },
        "items": [
          {
            "th": "รองรับภาษาไทยและอังกฤษผ่านปุ่มใน Topbar",
            "en": "Thai and English are supported from the Topbar toggle."
          },
          {
            "th": "รองรับธีมสว่างและมืดผ่าน Theme Toggle",
            "en": "Light and dark themes are supported from the Theme Toggle."
          },
          {
            "th": "Sidebar และปุ่มในหน้าเชื่อมต่อ route จริงทุกหน้า",
            "en": "Sidebar and page buttons connect to real demo routes."
          }
        ]
      }
    ],
    "rows": [
      {
        "name": "Create Impact",
        "status": "Active",
        "owner": "System",
        "progress": "Ready"
      },
      {
        "name": "Adaptive Learning",
        "status": "Pending",
        "owner": "AI",
        "progress": "In review"
      },
      {
        "name": "Reward Pickup",
        "status": "Completed",
        "owner": "Admin",
        "progress": "Closed"
      }
    ],
    "actions": [
      {
        "label": {
          "th": "กลับ Dashboard",
          "en": "Back to Dashboard"
        },
        "href": "/employee/dashboard"
      },
      {
        "label": {
          "th": "ไป Learning",
          "en": "Go to Learning"
        },
        "href": "/employee/my-learning"
      }
    ],
    "tags": [
      "notification"
    ]
  },
  "manager-dashboard": {
    "id": "manager-dashboard",
    "role": "manager",
    "path": "/manager/dashboard",
    "title": {
      "th": "แดชบอร์ดผู้จัดการ",
      "en": "Manager Dashboard"
    },
    "description": {
      "th": "หน้าแดชบอร์ดผู้จัดการส่วนตัวของ Manager ใช้ดูข้อมูลของตนเอง ทำงานที่ได้รับมอบหมาย และเชื่อมต่อไปยังหน้าที่เกี่ยวข้อง",
      "en": "Manager Dashboard personal page for managers to review their own work, tasks, and related information."
    },
    "kpis": [
      {
        "label": {
          "th": "Assessment Completion",
          "en": "Assessment Completion"
        },
        "value": "86%",
        "trend": "+12%"
      },
      {
        "label": {
          "th": "Competency Score",
          "en": "Competency Score"
        },
        "value": "3.2/4",
        "trend": "+0.3"
      },
      {
        "label": {
          "th": "IDP Progress",
          "en": "IDP Progress"
        },
        "value": "68%",
        "trend": "+18%"
      },
      {
        "label": {
          "th": "Learning Progress",
          "en": "Learning Progress"
        },
        "value": "74%",
        "trend": "+9%"
      }
    ],
    "sections": [
      {
        "title": {
          "th": "ภาพรวมหน้า",
          "en": "Page Overview"
        },
        "body": {
          "th": "หน้านี้ออกแบบเป็น card-based layout ตามโครง prototype ใช้สำหรับดูข้อมูลภาพรวม พร้อมปุ่มเชื่อมต่อไปยังขั้นตอนถัดไป",
          "en": "This page uses the card-based prototype layout to show overview information and continue to the next workflow."
        },
        "items": [
          {
            "th": "แสดง KPI cards ด้านบนเพื่อสรุปสถานะสำคัญ",
            "en": "Top KPI cards summarize important status values."
          },
          {
            "th": "ใช้ตารางหรือการ์ดรายการสำหรับข้อมูลหลัก",
            "en": "Tables or list cards display the main records."
          },
          {
            "th": "มีปุ่ม Action เพื่อกดไปหน้าถัดไปใน Demo",
            "en": "Action buttons navigate to related demo pages."
          }
        ]
      },
      {
        "title": {
          "th": "ข้อมูลตัวอย่างสำหรับ Demo",
          "en": "Demo Data"
        },
        "body": {
          "th": "ข้อมูลทั้งหมดเป็น mock data เพื่อใช้ทดสอบ flow ก่อนเชื่อมต่อ backend จริง",
          "en": "All information is mock data for testing the workflow before backend integration."
        },
        "items": [
          {
            "th": "รองรับภาษาไทยและอังกฤษผ่านปุ่มใน Topbar",
            "en": "Thai and English are supported from the Topbar toggle."
          },
          {
            "th": "รองรับธีมสว่างและมืดผ่าน Theme Toggle",
            "en": "Light and dark themes are supported from the Theme Toggle."
          },
          {
            "th": "Sidebar และปุ่มในหน้าเชื่อมต่อ route จริงทุกหน้า",
            "en": "Sidebar and page buttons connect to real demo routes."
          }
        ]
      }
    ],
    "rows": [
      {
        "name": "Create Impact",
        "status": "Active",
        "owner": "System",
        "progress": "Ready"
      },
      {
        "name": "Adaptive Learning",
        "status": "Pending",
        "owner": "AI",
        "progress": "In review"
      },
      {
        "name": "Reward Pickup",
        "status": "Completed",
        "owner": "Admin",
        "progress": "Closed"
      }
    ],
    "actions": [
      {
        "label": {
          "th": "ประเมินทีม",
          "en": "Evaluate Team"
        },
        "href": "/manager/team-assessment"
      },
      {
        "label": {
          "th": "ดู Team Competency",
          "en": "View Team Competency"
        },
        "href": "/manager/team-competency"
      },
      {
        "label": {
          "th": "ดู Team Learning",
          "en": "View Team Learning"
        },
        "href": "/manager/team-learning"
      }
    ],
    "tags": [
      "overview"
    ]
  },
  "manager-my-assessment": {
    "id": "manager-my-assessment",
    "role": "manager",
    "path": "/manager/my-assessment",
    "title": {
      "th": "การประเมินของฉัน",
      "en": "My Assessment"
    },
    "description": {
      "th": "หน้าการประเมินของฉันส่วนตัวของ Manager ใช้ดูข้อมูลของตนเอง ทำงานที่ได้รับมอบหมาย และเชื่อมต่อไปยังหน้าที่เกี่ยวข้อง โดย Admin เป็นผู้ assign เฉพาะ Assessment",
      "en": "My Assessment personal page for managers to review their own work, tasks, and related information. Assessment assignment is controlled by Admin."
    },
    "kpis": [
      {
        "label": {
          "th": "รอบปัจจุบัน",
          "en": "Active Cycle"
        },
        "value": "Q2/2026",
        "trend": "Active"
      },
      {
        "label": {
          "th": "ทำเสร็จแล้ว",
          "en": "Completed"
        },
        "value": "18",
        "trend": "+4"
      },
      {
        "label": {
          "th": "รอดำเนินการ",
          "en": "Pending"
        },
        "value": "6",
        "trend": "Due soon"
      },
      {
        "label": {
          "th": "เกินกำหนด",
          "en": "Overdue"
        },
        "value": "2",
        "trend": "Alert"
      }
    ],
    "sections": [
      {
        "title": {
          "th": "ภาพรวมหน้า",
          "en": "Page Overview"
        },
        "body": {
          "th": "หน้านี้ออกแบบเป็น card-based layout ตามโครง prototype ใช้สำหรับดูข้อมูลการประเมิน พร้อมปุ่มเชื่อมต่อไปยังขั้นตอนถัดไป",
          "en": "This page uses the card-based prototype layout to show assessment information and continue to the next workflow."
        },
        "items": [
          {
            "th": "แสดง KPI cards ด้านบนเพื่อสรุปสถานะสำคัญ",
            "en": "Top KPI cards summarize important status values."
          },
          {
            "th": "ใช้ตารางหรือการ์ดรายการสำหรับข้อมูลหลัก",
            "en": "Tables or list cards display the main records."
          },
          {
            "th": "มีปุ่ม Action เพื่อกดไปหน้าถัดไปใน Demo",
            "en": "Action buttons navigate to related demo pages."
          }
        ]
      },
      {
        "title": {
          "th": "ข้อมูลตัวอย่างสำหรับ Demo",
          "en": "Demo Data"
        },
        "body": {
          "th": "ข้อมูลทั้งหมดเป็น mock data เพื่อใช้ทดสอบ flow ก่อนเชื่อมต่อ backend จริง",
          "en": "All information is mock data for testing the workflow before backend integration."
        },
        "items": [
          {
            "th": "รองรับภาษาไทยและอังกฤษผ่านปุ่มใน Topbar",
            "en": "Thai and English are supported from the Topbar toggle."
          },
          {
            "th": "รองรับธีมสว่างและมืดผ่าน Theme Toggle",
            "en": "Light and dark themes are supported from the Theme Toggle."
          },
          {
            "th": "Sidebar และปุ่มในหน้าเชื่อมต่อ route จริงทุกหน้า",
            "en": "Sidebar and page buttons connect to real demo routes."
          }
        ]
      }
    ],
    "rows": [
      {
        "name": "Core Competency Assessment",
        "status": "In Progress",
        "owner": "Nattawan",
        "progress": "60%"
      },
      {
        "name": "Functional Skill Assessment",
        "status": "Pending",
        "owner": "Somchai",
        "progress": "0%"
      },
      {
        "name": "Manager Evaluation",
        "status": "Completed",
        "owner": "Manager",
        "progress": "100%"
      }
    ],
    "actions": [
      {
        "label": {
          "th": "กลับ Dashboard",
          "en": "Back to Dashboard"
        },
        "href": "/manager/dashboard"
      },
      {
        "label": {
          "th": "ไป Team Assessment",
          "en": "Go to Team Assessment"
        },
        "href": "/manager/team-assessment"
      },
      {
        "label": {
          "th": "ไป Team Competency",
          "en": "Go to Team Competency"
        },
        "href": "/manager/team-competency"
      }
    ],
    "tags": [
      "assessment"
    ]
  },
  "manager-my-assessment-assessment-form": {
    "id": "manager-my-assessment-assessment-form",
    "role": "manager",
    "path": "/manager/my-assessment/assessment-form",
    "title": {
      "th": "แบบฟอร์มประเมิน",
      "en": "Assessment Form"
    },
    "description": {
      "th": "หน้าแบบฟอร์มประเมินส่วนตัวของ Manager ใช้ดูข้อมูลของตนเอง ทำงานที่ได้รับมอบหมาย และเชื่อมต่อไปยังหน้าที่เกี่ยวข้อง โดย Admin เป็นผู้ assign เฉพาะ Assessment",
      "en": "Assessment Form personal page for managers to review their own work, tasks, and related information. Assessment assignment is controlled by Admin."
    },
    "kpis": [
      {
        "label": {
          "th": "รอบปัจจุบัน",
          "en": "Active Cycle"
        },
        "value": "Q2/2026",
        "trend": "Active"
      },
      {
        "label": {
          "th": "ทำเสร็จแล้ว",
          "en": "Completed"
        },
        "value": "18",
        "trend": "+4"
      },
      {
        "label": {
          "th": "รอดำเนินการ",
          "en": "Pending"
        },
        "value": "6",
        "trend": "Due soon"
      },
      {
        "label": {
          "th": "เกินกำหนด",
          "en": "Overdue"
        },
        "value": "2",
        "trend": "Alert"
      }
    ],
    "sections": [
      {
        "title": {
          "th": "ภาพรวมหน้า",
          "en": "Page Overview"
        },
        "body": {
          "th": "หน้านี้ออกแบบเป็น card-based layout ตามโครง prototype ใช้สำหรับดูข้อมูลการประเมิน พร้อมปุ่มเชื่อมต่อไปยังขั้นตอนถัดไป",
          "en": "This page uses the card-based prototype layout to show assessment information and continue to the next workflow."
        },
        "items": [
          {
            "th": "แสดง KPI cards ด้านบนเพื่อสรุปสถานะสำคัญ",
            "en": "Top KPI cards summarize important status values."
          },
          {
            "th": "ใช้ตารางหรือการ์ดรายการสำหรับข้อมูลหลัก",
            "en": "Tables or list cards display the main records."
          },
          {
            "th": "มีปุ่ม Action เพื่อกดไปหน้าถัดไปใน Demo",
            "en": "Action buttons navigate to related demo pages."
          }
        ]
      },
      {
        "title": {
          "th": "ข้อมูลตัวอย่างสำหรับ Demo",
          "en": "Demo Data"
        },
        "body": {
          "th": "ข้อมูลทั้งหมดเป็น mock data เพื่อใช้ทดสอบ flow ก่อนเชื่อมต่อ backend จริง",
          "en": "All information is mock data for testing the workflow before backend integration."
        },
        "items": [
          {
            "th": "รองรับภาษาไทยและอังกฤษผ่านปุ่มใน Topbar",
            "en": "Thai and English are supported from the Topbar toggle."
          },
          {
            "th": "รองรับธีมสว่างและมืดผ่าน Theme Toggle",
            "en": "Light and dark themes are supported from the Theme Toggle."
          },
          {
            "th": "Sidebar และปุ่มในหน้าเชื่อมต่อ route จริงทุกหน้า",
            "en": "Sidebar and page buttons connect to real demo routes."
          }
        ]
      }
    ],
    "rows": [
      {
        "name": "Core Competency Assessment",
        "status": "In Progress",
        "owner": "Nattawan",
        "progress": "60%"
      },
      {
        "name": "Functional Skill Assessment",
        "status": "Pending",
        "owner": "Somchai",
        "progress": "0%"
      },
      {
        "name": "Manager Evaluation",
        "status": "Completed",
        "owner": "Manager",
        "progress": "100%"
      }
    ],
    "actions": [
      {
        "label": {
          "th": "กลับ Dashboard",
          "en": "Back to Dashboard"
        },
        "href": "/manager/dashboard"
      },
      {
        "label": {
          "th": "ไป Team Assessment",
          "en": "Go to Team Assessment"
        },
        "href": "/manager/team-assessment"
      },
      {
        "label": {
          "th": "ไป Team Competency",
          "en": "Go to Team Competency"
        },
        "href": "/manager/team-competency"
      }
    ],
    "tags": [
      "assessment"
    ]
  },
  "manager-my-assessment-assessment-submitted": {
    "id": "manager-my-assessment-assessment-submitted",
    "role": "manager",
    "path": "/manager/my-assessment/assessment-submitted",
    "title": {
      "th": "ส่งแบบประเมินแล้ว",
      "en": "Assessment Submitted"
    },
    "description": {
      "th": "หน้าส่งแบบประเมินแล้วส่วนตัวของ Manager ใช้ดูข้อมูลของตนเอง ทำงานที่ได้รับมอบหมาย และเชื่อมต่อไปยังหน้าที่เกี่ยวข้อง โดย Admin เป็นผู้ assign เฉพาะ Assessment",
      "en": "Assessment Submitted personal page for managers to review their own work, tasks, and related information. Assessment assignment is controlled by Admin."
    },
    "kpis": [
      {
        "label": {
          "th": "รอบปัจจุบัน",
          "en": "Active Cycle"
        },
        "value": "Q2/2026",
        "trend": "Active"
      },
      {
        "label": {
          "th": "ทำเสร็จแล้ว",
          "en": "Completed"
        },
        "value": "18",
        "trend": "+4"
      },
      {
        "label": {
          "th": "รอดำเนินการ",
          "en": "Pending"
        },
        "value": "6",
        "trend": "Due soon"
      },
      {
        "label": {
          "th": "เกินกำหนด",
          "en": "Overdue"
        },
        "value": "2",
        "trend": "Alert"
      }
    ],
    "sections": [
      {
        "title": {
          "th": "ภาพรวมหน้า",
          "en": "Page Overview"
        },
        "body": {
          "th": "หน้านี้ออกแบบเป็น card-based layout ตามโครง prototype ใช้สำหรับดูข้อมูลการประเมิน พร้อมปุ่มเชื่อมต่อไปยังขั้นตอนถัดไป",
          "en": "This page uses the card-based prototype layout to show assessment information and continue to the next workflow."
        },
        "items": [
          {
            "th": "แสดง KPI cards ด้านบนเพื่อสรุปสถานะสำคัญ",
            "en": "Top KPI cards summarize important status values."
          },
          {
            "th": "ใช้ตารางหรือการ์ดรายการสำหรับข้อมูลหลัก",
            "en": "Tables or list cards display the main records."
          },
          {
            "th": "มีปุ่ม Action เพื่อกดไปหน้าถัดไปใน Demo",
            "en": "Action buttons navigate to related demo pages."
          }
        ]
      },
      {
        "title": {
          "th": "ข้อมูลตัวอย่างสำหรับ Demo",
          "en": "Demo Data"
        },
        "body": {
          "th": "ข้อมูลทั้งหมดเป็น mock data เพื่อใช้ทดสอบ flow ก่อนเชื่อมต่อ backend จริง",
          "en": "All information is mock data for testing the workflow before backend integration."
        },
        "items": [
          {
            "th": "รองรับภาษาไทยและอังกฤษผ่านปุ่มใน Topbar",
            "en": "Thai and English are supported from the Topbar toggle."
          },
          {
            "th": "รองรับธีมสว่างและมืดผ่าน Theme Toggle",
            "en": "Light and dark themes are supported from the Theme Toggle."
          },
          {
            "th": "Sidebar และปุ่มในหน้าเชื่อมต่อ route จริงทุกหน้า",
            "en": "Sidebar and page buttons connect to real demo routes."
          }
        ]
      }
    ],
    "rows": [
      {
        "name": "Core Competency Assessment",
        "status": "In Progress",
        "owner": "Nattawan",
        "progress": "60%"
      },
      {
        "name": "Functional Skill Assessment",
        "status": "Pending",
        "owner": "Somchai",
        "progress": "0%"
      },
      {
        "name": "Manager Evaluation",
        "status": "Completed",
        "owner": "Manager",
        "progress": "100%"
      }
    ],
    "actions": [
      {
        "label": {
          "th": "กลับ Dashboard",
          "en": "Back to Dashboard"
        },
        "href": "/manager/dashboard"
      },
      {
        "label": {
          "th": "ไป Team Assessment",
          "en": "Go to Team Assessment"
        },
        "href": "/manager/team-assessment"
      },
      {
        "label": {
          "th": "ไป Team Competency",
          "en": "Go to Team Competency"
        },
        "href": "/manager/team-competency"
      }
    ],
    "tags": [
      "assessment"
    ]
  },
  "manager-my-assessment-history": {
    "id": "manager-my-assessment-history",
    "role": "manager",
    "path": "/manager/my-assessment/history",
    "title": {
      "th": "ประวัติการประเมิน",
      "en": "Assessment History"
    },
    "description": {
      "th": "หน้าประวัติการประเมินส่วนตัวของ Manager ใช้ดูข้อมูลของตนเอง ทำงานที่ได้รับมอบหมาย และเชื่อมต่อไปยังหน้าที่เกี่ยวข้อง โดย Admin เป็นผู้ assign เฉพาะ Assessment",
      "en": "Assessment History personal page for managers to review their own work, tasks, and related information. Assessment assignment is controlled by Admin."
    },
    "kpis": [
      {
        "label": {
          "th": "รอบปัจจุบัน",
          "en": "Active Cycle"
        },
        "value": "Q2/2026",
        "trend": "Active"
      },
      {
        "label": {
          "th": "ทำเสร็จแล้ว",
          "en": "Completed"
        },
        "value": "18",
        "trend": "+4"
      },
      {
        "label": {
          "th": "รอดำเนินการ",
          "en": "Pending"
        },
        "value": "6",
        "trend": "Due soon"
      },
      {
        "label": {
          "th": "เกินกำหนด",
          "en": "Overdue"
        },
        "value": "2",
        "trend": "Alert"
      }
    ],
    "sections": [
      {
        "title": {
          "th": "ภาพรวมหน้า",
          "en": "Page Overview"
        },
        "body": {
          "th": "หน้านี้ออกแบบเป็น card-based layout ตามโครง prototype ใช้สำหรับดูข้อมูลการประเมิน พร้อมปุ่มเชื่อมต่อไปยังขั้นตอนถัดไป",
          "en": "This page uses the card-based prototype layout to show assessment information and continue to the next workflow."
        },
        "items": [
          {
            "th": "แสดง KPI cards ด้านบนเพื่อสรุปสถานะสำคัญ",
            "en": "Top KPI cards summarize important status values."
          },
          {
            "th": "ใช้ตารางหรือการ์ดรายการสำหรับข้อมูลหลัก",
            "en": "Tables or list cards display the main records."
          },
          {
            "th": "มีปุ่ม Action เพื่อกดไปหน้าถัดไปใน Demo",
            "en": "Action buttons navigate to related demo pages."
          }
        ]
      },
      {
        "title": {
          "th": "ข้อมูลตัวอย่างสำหรับ Demo",
          "en": "Demo Data"
        },
        "body": {
          "th": "ข้อมูลทั้งหมดเป็น mock data เพื่อใช้ทดสอบ flow ก่อนเชื่อมต่อ backend จริง",
          "en": "All information is mock data for testing the workflow before backend integration."
        },
        "items": [
          {
            "th": "รองรับภาษาไทยและอังกฤษผ่านปุ่มใน Topbar",
            "en": "Thai and English are supported from the Topbar toggle."
          },
          {
            "th": "รองรับธีมสว่างและมืดผ่าน Theme Toggle",
            "en": "Light and dark themes are supported from the Theme Toggle."
          },
          {
            "th": "Sidebar และปุ่มในหน้าเชื่อมต่อ route จริงทุกหน้า",
            "en": "Sidebar and page buttons connect to real demo routes."
          }
        ]
      }
    ],
    "rows": [
      {
        "name": "Core Competency Assessment",
        "status": "In Progress",
        "owner": "Nattawan",
        "progress": "60%"
      },
      {
        "name": "Functional Skill Assessment",
        "status": "Pending",
        "owner": "Somchai",
        "progress": "0%"
      },
      {
        "name": "Manager Evaluation",
        "status": "Completed",
        "owner": "Manager",
        "progress": "100%"
      }
    ],
    "actions": [
      {
        "label": {
          "th": "กลับ Dashboard",
          "en": "Back to Dashboard"
        },
        "href": "/manager/dashboard"
      },
      {
        "label": {
          "th": "ไป Team Assessment",
          "en": "Go to Team Assessment"
        },
        "href": "/manager/team-assessment"
      },
      {
        "label": {
          "th": "ไป Team Competency",
          "en": "Go to Team Competency"
        },
        "href": "/manager/team-competency"
      }
    ],
    "tags": [
      "assessment"
    ]
  },
  "manager-my-competency-profile": {
    "id": "manager-my-competency-profile",
    "role": "manager",
    "path": "/manager/my-competency-profile",
    "title": {
      "th": "โปรไฟล์สมรรถนะของฉัน",
      "en": "My Competency Profile"
    },
    "description": {
      "th": "หน้าโปรไฟล์สมรรถนะของฉันส่วนตัวของ Manager ใช้ดูข้อมูลของตนเอง ทำงานที่ได้รับมอบหมาย และเชื่อมต่อไปยังหน้าที่เกี่ยวข้อง",
      "en": "My Competency Profile personal page for managers to review their own work, tasks, and related information."
    },
    "kpis": [
      {
        "label": {
          "th": "Average Score",
          "en": "Average Score"
        },
        "value": "3.2",
        "trend": "/4"
      },
      {
        "label": {
          "th": "High Gap",
          "en": "High Gap"
        },
        "value": "2",
        "trend": "Priority"
      },
      {
        "label": {
          "th": "Strengths",
          "en": "Strengths"
        },
        "value": "4",
        "trend": "Top"
      },
      {
        "label": {
          "th": "AI Insights",
          "en": "AI Insights"
        },
        "value": "7",
        "trend": "Ready"
      }
    ],
    "sections": [
      {
        "title": {
          "th": "ภาพรวมหน้า",
          "en": "Page Overview"
        },
        "body": {
          "th": "หน้านี้ออกแบบเป็น card-based layout ตามโครง prototype ใช้สำหรับดูข้อมูลสมรรถนะ พร้อมปุ่มเชื่อมต่อไปยังขั้นตอนถัดไป",
          "en": "This page uses the card-based prototype layout to show competency information and continue to the next workflow."
        },
        "items": [
          {
            "th": "แสดง KPI cards ด้านบนเพื่อสรุปสถานะสำคัญ",
            "en": "Top KPI cards summarize important status values."
          },
          {
            "th": "ใช้ตารางหรือการ์ดรายการสำหรับข้อมูลหลัก",
            "en": "Tables or list cards display the main records."
          },
          {
            "th": "มีปุ่ม Action เพื่อกดไปหน้าถัดไปใน Demo",
            "en": "Action buttons navigate to related demo pages."
          }
        ]
      },
      {
        "title": {
          "th": "ข้อมูลตัวอย่างสำหรับ Demo",
          "en": "Demo Data"
        },
        "body": {
          "th": "ข้อมูลทั้งหมดเป็น mock data เพื่อใช้ทดสอบ flow ก่อนเชื่อมต่อ backend จริง",
          "en": "All information is mock data for testing the workflow before backend integration."
        },
        "items": [
          {
            "th": "รองรับภาษาไทยและอังกฤษผ่านปุ่มใน Topbar",
            "en": "Thai and English are supported from the Topbar toggle."
          },
          {
            "th": "รองรับธีมสว่างและมืดผ่าน Theme Toggle",
            "en": "Light and dark themes are supported from the Theme Toggle."
          },
          {
            "th": "Sidebar และปุ่มในหน้าเชื่อมต่อ route จริงทุกหน้า",
            "en": "Sidebar and page buttons connect to real demo routes."
          }
        ]
      },
      {
        "title": {
          "th": "AI Recommendation Logic",
          "en": "AI Recommendation Logic"
        },
        "body": {
          "th": "หลัง Assessment ระบบจะคำนวณคะแนนและ Gap แล้วใช้ AI แนะนำ IDP และคอร์สที่เหมาะสม โดย Employee สามารถเลือกลงเรียนเองได้",
          "en": "After assessment, the system calculates scores and gaps, then uses AI to recommend suitable IDPs and courses. Employees can self-enroll."
        },
        "items": [
          {
            "th": "Competency Gap → AI Insight → Recommended IDP",
            "en": "Competency Gap → AI Insight → Recommended IDP"
          },
          {
            "th": "Competency-Course Mapping → AI Recommended Courses",
            "en": "Competency-Course Mapping → AI Recommended Courses"
          },
          {
            "th": "Employee Self-enrollment + Manager Tracking",
            "en": "Employee self-enrollment + manager tracking"
          }
        ]
      }
    ],
    "rows": [
      {
        "name": "Create Impact",
        "status": "Strength",
        "owner": "Core",
        "progress": "3.8/4"
      },
      {
        "name": "Take Ownership",
        "status": "Medium Gap",
        "owner": "Core",
        "progress": "2.7/4"
      },
      {
        "name": "Project Execution",
        "status": "High Gap",
        "owner": "Functional",
        "progress": "2.0/4"
      }
    ],
    "actions": [
      {
        "label": {
          "th": "กลับ Dashboard",
          "en": "Back to Dashboard"
        },
        "href": "/manager/dashboard"
      },
      {
        "label": {
          "th": "ไป Team Assessment",
          "en": "Go to Team Assessment"
        },
        "href": "/manager/team-assessment"
      },
      {
        "label": {
          "th": "ไป Team Competency",
          "en": "Go to Team Competency"
        },
        "href": "/manager/team-competency"
      }
    ],
    "tags": [
      "competency"
    ]
  },
  "manager-my-competency-profile-competency-detail": {
    "id": "manager-my-competency-profile-competency-detail",
    "role": "manager",
    "path": "/manager/my-competency-profile/competency-detail",
    "title": {
      "th": "รายละเอียดสมรรถนะ",
      "en": "Competency Detail"
    },
    "description": {
      "th": "หน้ารายละเอียดสมรรถนะส่วนตัวของ Manager ใช้ดูข้อมูลของตนเอง ทำงานที่ได้รับมอบหมาย และเชื่อมต่อไปยังหน้าที่เกี่ยวข้อง",
      "en": "Competency Detail personal page for managers to review their own work, tasks, and related information."
    },
    "kpis": [
      {
        "label": {
          "th": "Average Score",
          "en": "Average Score"
        },
        "value": "3.2",
        "trend": "/4"
      },
      {
        "label": {
          "th": "High Gap",
          "en": "High Gap"
        },
        "value": "2",
        "trend": "Priority"
      },
      {
        "label": {
          "th": "Strengths",
          "en": "Strengths"
        },
        "value": "4",
        "trend": "Top"
      },
      {
        "label": {
          "th": "AI Insights",
          "en": "AI Insights"
        },
        "value": "7",
        "trend": "Ready"
      }
    ],
    "sections": [
      {
        "title": {
          "th": "ภาพรวมหน้า",
          "en": "Page Overview"
        },
        "body": {
          "th": "หน้านี้ออกแบบเป็น card-based layout ตามโครง prototype ใช้สำหรับดูข้อมูลสมรรถนะ พร้อมปุ่มเชื่อมต่อไปยังขั้นตอนถัดไป",
          "en": "This page uses the card-based prototype layout to show competency information and continue to the next workflow."
        },
        "items": [
          {
            "th": "แสดง KPI cards ด้านบนเพื่อสรุปสถานะสำคัญ",
            "en": "Top KPI cards summarize important status values."
          },
          {
            "th": "ใช้ตารางหรือการ์ดรายการสำหรับข้อมูลหลัก",
            "en": "Tables or list cards display the main records."
          },
          {
            "th": "มีปุ่ม Action เพื่อกดไปหน้าถัดไปใน Demo",
            "en": "Action buttons navigate to related demo pages."
          }
        ]
      },
      {
        "title": {
          "th": "ข้อมูลตัวอย่างสำหรับ Demo",
          "en": "Demo Data"
        },
        "body": {
          "th": "ข้อมูลทั้งหมดเป็น mock data เพื่อใช้ทดสอบ flow ก่อนเชื่อมต่อ backend จริง",
          "en": "All information is mock data for testing the workflow before backend integration."
        },
        "items": [
          {
            "th": "รองรับภาษาไทยและอังกฤษผ่านปุ่มใน Topbar",
            "en": "Thai and English are supported from the Topbar toggle."
          },
          {
            "th": "รองรับธีมสว่างและมืดผ่าน Theme Toggle",
            "en": "Light and dark themes are supported from the Theme Toggle."
          },
          {
            "th": "Sidebar และปุ่มในหน้าเชื่อมต่อ route จริงทุกหน้า",
            "en": "Sidebar and page buttons connect to real demo routes."
          }
        ]
      },
      {
        "title": {
          "th": "AI Recommendation Logic",
          "en": "AI Recommendation Logic"
        },
        "body": {
          "th": "หลัง Assessment ระบบจะคำนวณคะแนนและ Gap แล้วใช้ AI แนะนำ IDP และคอร์สที่เหมาะสม โดย Employee สามารถเลือกลงเรียนเองได้",
          "en": "After assessment, the system calculates scores and gaps, then uses AI to recommend suitable IDPs and courses. Employees can self-enroll."
        },
        "items": [
          {
            "th": "Competency Gap → AI Insight → Recommended IDP",
            "en": "Competency Gap → AI Insight → Recommended IDP"
          },
          {
            "th": "Competency-Course Mapping → AI Recommended Courses",
            "en": "Competency-Course Mapping → AI Recommended Courses"
          },
          {
            "th": "Employee Self-enrollment + Manager Tracking",
            "en": "Employee self-enrollment + manager tracking"
          }
        ]
      }
    ],
    "rows": [
      {
        "name": "Create Impact",
        "status": "Strength",
        "owner": "Core",
        "progress": "3.8/4"
      },
      {
        "name": "Take Ownership",
        "status": "Medium Gap",
        "owner": "Core",
        "progress": "2.7/4"
      },
      {
        "name": "Project Execution",
        "status": "High Gap",
        "owner": "Functional",
        "progress": "2.0/4"
      }
    ],
    "actions": [
      {
        "label": {
          "th": "กลับ Dashboard",
          "en": "Back to Dashboard"
        },
        "href": "/manager/dashboard"
      },
      {
        "label": {
          "th": "ไป Team Assessment",
          "en": "Go to Team Assessment"
        },
        "href": "/manager/team-assessment"
      },
      {
        "label": {
          "th": "ไป Team Competency",
          "en": "Go to Team Competency"
        },
        "href": "/manager/team-competency"
      }
    ],
    "tags": [
      "competency"
    ]
  },
  "manager-my-competency-profile-gap-analysis": {
    "id": "manager-my-competency-profile-gap-analysis",
    "role": "manager",
    "path": "/manager/my-competency-profile/gap-analysis",
    "title": {
      "th": "รายละเอียดการวิเคราะห์ช่องว่าง",
      "en": "Gap Analysis Detail"
    },
    "description": {
      "th": "หน้ารายละเอียดการวิเคราะห์ช่องว่างส่วนตัวของ Manager ใช้ดูข้อมูลของตนเอง ทำงานที่ได้รับมอบหมาย และเชื่อมต่อไปยังหน้าที่เกี่ยวข้อง โดยรองรับ AI วิเคราะห์ Gap และแนะนำ IDP / คอร์สเรียนอัตโนมัติ",
      "en": "Gap Analysis Detail personal page for managers to review their own work, tasks, and related information. It includes AI gap analysis and automatic IDP/course recommendations."
    },
    "kpis": [
      {
        "label": {
          "th": "Average Score",
          "en": "Average Score"
        },
        "value": "3.2",
        "trend": "/4"
      },
      {
        "label": {
          "th": "High Gap",
          "en": "High Gap"
        },
        "value": "2",
        "trend": "Priority"
      },
      {
        "label": {
          "th": "Strengths",
          "en": "Strengths"
        },
        "value": "4",
        "trend": "Top"
      },
      {
        "label": {
          "th": "AI Insights",
          "en": "AI Insights"
        },
        "value": "7",
        "trend": "Ready"
      }
    ],
    "sections": [
      {
        "title": {
          "th": "ภาพรวมหน้า",
          "en": "Page Overview"
        },
        "body": {
          "th": "หน้านี้ออกแบบเป็น card-based layout ตามโครง prototype ใช้สำหรับดูข้อมูลสมรรถนะ, ช่องว่างสมรรถนะ พร้อมปุ่มเชื่อมต่อไปยังขั้นตอนถัดไป",
          "en": "This page uses the card-based prototype layout to show competency, competency gap information and continue to the next workflow."
        },
        "items": [
          {
            "th": "แสดง KPI cards ด้านบนเพื่อสรุปสถานะสำคัญ",
            "en": "Top KPI cards summarize important status values."
          },
          {
            "th": "ใช้ตารางหรือการ์ดรายการสำหรับข้อมูลหลัก",
            "en": "Tables or list cards display the main records."
          },
          {
            "th": "มีปุ่ม Action เพื่อกดไปหน้าถัดไปใน Demo",
            "en": "Action buttons navigate to related demo pages."
          }
        ]
      },
      {
        "title": {
          "th": "ข้อมูลตัวอย่างสำหรับ Demo",
          "en": "Demo Data"
        },
        "body": {
          "th": "ข้อมูลทั้งหมดเป็น mock data เพื่อใช้ทดสอบ flow ก่อนเชื่อมต่อ backend จริง",
          "en": "All information is mock data for testing the workflow before backend integration."
        },
        "items": [
          {
            "th": "รองรับภาษาไทยและอังกฤษผ่านปุ่มใน Topbar",
            "en": "Thai and English are supported from the Topbar toggle."
          },
          {
            "th": "รองรับธีมสว่างและมืดผ่าน Theme Toggle",
            "en": "Light and dark themes are supported from the Theme Toggle."
          },
          {
            "th": "Sidebar และปุ่มในหน้าเชื่อมต่อ route จริงทุกหน้า",
            "en": "Sidebar and page buttons connect to real demo routes."
          }
        ]
      },
      {
        "title": {
          "th": "AI Recommendation Logic",
          "en": "AI Recommendation Logic"
        },
        "body": {
          "th": "หลัง Assessment ระบบจะคำนวณคะแนนและ Gap แล้วใช้ AI แนะนำ IDP และคอร์สที่เหมาะสม โดย Employee สามารถเลือกลงเรียนเองได้",
          "en": "After assessment, the system calculates scores and gaps, then uses AI to recommend suitable IDPs and courses. Employees can self-enroll."
        },
        "items": [
          {
            "th": "Competency Gap → AI Insight → Recommended IDP",
            "en": "Competency Gap → AI Insight → Recommended IDP"
          },
          {
            "th": "Competency-Course Mapping → AI Recommended Courses",
            "en": "Competency-Course Mapping → AI Recommended Courses"
          },
          {
            "th": "Employee Self-enrollment + Manager Tracking",
            "en": "Employee self-enrollment + manager tracking"
          }
        ]
      }
    ],
    "rows": [
      {
        "name": "Create Impact",
        "status": "Strength",
        "owner": "Core",
        "progress": "3.8/4"
      },
      {
        "name": "Take Ownership",
        "status": "Medium Gap",
        "owner": "Core",
        "progress": "2.7/4"
      },
      {
        "name": "Project Execution",
        "status": "High Gap",
        "owner": "Functional",
        "progress": "2.0/4"
      }
    ],
    "actions": [
      {
        "label": {
          "th": "กลับ Dashboard",
          "en": "Back to Dashboard"
        },
        "href": "/manager/dashboard"
      },
      {
        "label": {
          "th": "ไป Team Assessment",
          "en": "Go to Team Assessment"
        },
        "href": "/manager/team-assessment"
      },
      {
        "label": {
          "th": "ไป Team Competency",
          "en": "Go to Team Competency"
        },
        "href": "/manager/team-competency"
      }
    ],
    "tags": [
      "competency",
      "competency gap"
    ]
  },
  "manager-my-idp": {
    "id": "manager-my-idp",
    "role": "manager",
    "path": "/manager/my-idp",
    "title": {
      "th": "แผนพัฒนารายบุคคลของฉัน",
      "en": "My IDP"
    },
    "description": {
      "th": "หน้าแผนพัฒนารายบุคคลของฉันส่วนตัวของ Manager ใช้ดูข้อมูลของตนเอง ทำงานที่ได้รับมอบหมาย และเชื่อมต่อไปยังหน้าที่เกี่ยวข้อง โดยรองรับ AI วิเคราะห์ Gap และแนะนำ IDP / คอร์สเรียนอัตโนมัติ",
      "en": "My IDP personal page for managers to review their own work, tasks, and related information. It includes AI gap analysis and automatic IDP/course recommendations."
    },
    "kpis": [
      {
        "label": {
          "th": "AI Recommended",
          "en": "AI Recommended"
        },
        "value": "5",
        "trend": "Plans"
      },
      {
        "label": {
          "th": "In Progress",
          "en": "In Progress"
        },
        "value": "68%",
        "trend": "+15%"
      },
      {
        "label": {
          "th": "Evidence",
          "en": "Evidence"
        },
        "value": "12",
        "trend": "Files"
      },
      {
        "label": {
          "th": "Overdue",
          "en": "Overdue"
        },
        "value": "1",
        "trend": "Need review"
      }
    ],
    "sections": [
      {
        "title": {
          "th": "ภาพรวมหน้า",
          "en": "Page Overview"
        },
        "body": {
          "th": "หน้านี้ออกแบบเป็น card-based layout ตามโครง prototype ใช้สำหรับดูข้อมูลแผนพัฒนา พร้อมปุ่มเชื่อมต่อไปยังขั้นตอนถัดไป",
          "en": "This page uses the card-based prototype layout to show individual development plan information and continue to the next workflow."
        },
        "items": [
          {
            "th": "แสดง KPI cards ด้านบนเพื่อสรุปสถานะสำคัญ",
            "en": "Top KPI cards summarize important status values."
          },
          {
            "th": "ใช้ตารางหรือการ์ดรายการสำหรับข้อมูลหลัก",
            "en": "Tables or list cards display the main records."
          },
          {
            "th": "มีปุ่ม Action เพื่อกดไปหน้าถัดไปใน Demo",
            "en": "Action buttons navigate to related demo pages."
          }
        ]
      },
      {
        "title": {
          "th": "ข้อมูลตัวอย่างสำหรับ Demo",
          "en": "Demo Data"
        },
        "body": {
          "th": "ข้อมูลทั้งหมดเป็น mock data เพื่อใช้ทดสอบ flow ก่อนเชื่อมต่อ backend จริง",
          "en": "All information is mock data for testing the workflow before backend integration."
        },
        "items": [
          {
            "th": "รองรับภาษาไทยและอังกฤษผ่านปุ่มใน Topbar",
            "en": "Thai and English are supported from the Topbar toggle."
          },
          {
            "th": "รองรับธีมสว่างและมืดผ่าน Theme Toggle",
            "en": "Light and dark themes are supported from the Theme Toggle."
          },
          {
            "th": "Sidebar และปุ่มในหน้าเชื่อมต่อ route จริงทุกหน้า",
            "en": "Sidebar and page buttons connect to real demo routes."
          }
        ]
      },
      {
        "title": {
          "th": "AI Recommendation Logic",
          "en": "AI Recommendation Logic"
        },
        "body": {
          "th": "หลัง Assessment ระบบจะคำนวณคะแนนและ Gap แล้วใช้ AI แนะนำ IDP และคอร์สที่เหมาะสม โดย Employee สามารถเลือกลงเรียนเองได้",
          "en": "After assessment, the system calculates scores and gaps, then uses AI to recommend suitable IDPs and courses. Employees can self-enroll."
        },
        "items": [
          {
            "th": "Competency Gap → AI Insight → Recommended IDP",
            "en": "Competency Gap → AI Insight → Recommended IDP"
          },
          {
            "th": "Competency-Course Mapping → AI Recommended Courses",
            "en": "Competency-Course Mapping → AI Recommended Courses"
          },
          {
            "th": "Employee Self-enrollment + Manager Tracking",
            "en": "Employee self-enrollment + manager tracking"
          }
        ]
      }
    ],
    "rows": [
      {
        "name": "Project Planning Development",
        "status": "In Progress",
        "owner": "AI Recommended",
        "progress": "65%"
      },
      {
        "name": "Coaching: Take Ownership",
        "status": "Not Started",
        "owner": "Manager",
        "progress": "0%"
      },
      {
        "name": "OJT: Quality Delivery",
        "status": "Completed",
        "owner": "Employee",
        "progress": "100%"
      }
    ],
    "actions": [
      {
        "label": {
          "th": "กลับ Dashboard",
          "en": "Back to Dashboard"
        },
        "href": "/manager/dashboard"
      },
      {
        "label": {
          "th": "ไป Team Assessment",
          "en": "Go to Team Assessment"
        },
        "href": "/manager/team-assessment"
      },
      {
        "label": {
          "th": "ไป Team Competency",
          "en": "Go to Team Competency"
        },
        "href": "/manager/team-competency"
      }
    ],
    "tags": [
      "individual development plan"
    ]
  },
  "manager-my-idp-idp-detail": {
    "id": "manager-my-idp-idp-detail",
    "role": "manager",
    "path": "/manager/my-idp/idp-detail",
    "title": {
      "th": "รายละเอียด IDP",
      "en": "IDP Detail"
    },
    "description": {
      "th": "หน้ารายละเอียด IDPส่วนตัวของ Manager ใช้ดูข้อมูลของตนเอง ทำงานที่ได้รับมอบหมาย และเชื่อมต่อไปยังหน้าที่เกี่ยวข้อง โดยรองรับ AI วิเคราะห์ Gap และแนะนำ IDP / คอร์สเรียนอัตโนมัติ",
      "en": "IDP Detail personal page for managers to review their own work, tasks, and related information. It includes AI gap analysis and automatic IDP/course recommendations."
    },
    "kpis": [
      {
        "label": {
          "th": "AI Recommended",
          "en": "AI Recommended"
        },
        "value": "5",
        "trend": "Plans"
      },
      {
        "label": {
          "th": "In Progress",
          "en": "In Progress"
        },
        "value": "68%",
        "trend": "+15%"
      },
      {
        "label": {
          "th": "Evidence",
          "en": "Evidence"
        },
        "value": "12",
        "trend": "Files"
      },
      {
        "label": {
          "th": "Overdue",
          "en": "Overdue"
        },
        "value": "1",
        "trend": "Need review"
      }
    ],
    "sections": [
      {
        "title": {
          "th": "ภาพรวมหน้า",
          "en": "Page Overview"
        },
        "body": {
          "th": "หน้านี้ออกแบบเป็น card-based layout ตามโครง prototype ใช้สำหรับดูข้อมูลแผนพัฒนา พร้อมปุ่มเชื่อมต่อไปยังขั้นตอนถัดไป",
          "en": "This page uses the card-based prototype layout to show individual development plan information and continue to the next workflow."
        },
        "items": [
          {
            "th": "แสดง KPI cards ด้านบนเพื่อสรุปสถานะสำคัญ",
            "en": "Top KPI cards summarize important status values."
          },
          {
            "th": "ใช้ตารางหรือการ์ดรายการสำหรับข้อมูลหลัก",
            "en": "Tables or list cards display the main records."
          },
          {
            "th": "มีปุ่ม Action เพื่อกดไปหน้าถัดไปใน Demo",
            "en": "Action buttons navigate to related demo pages."
          }
        ]
      },
      {
        "title": {
          "th": "ข้อมูลตัวอย่างสำหรับ Demo",
          "en": "Demo Data"
        },
        "body": {
          "th": "ข้อมูลทั้งหมดเป็น mock data เพื่อใช้ทดสอบ flow ก่อนเชื่อมต่อ backend จริง",
          "en": "All information is mock data for testing the workflow before backend integration."
        },
        "items": [
          {
            "th": "รองรับภาษาไทยและอังกฤษผ่านปุ่มใน Topbar",
            "en": "Thai and English are supported from the Topbar toggle."
          },
          {
            "th": "รองรับธีมสว่างและมืดผ่าน Theme Toggle",
            "en": "Light and dark themes are supported from the Theme Toggle."
          },
          {
            "th": "Sidebar และปุ่มในหน้าเชื่อมต่อ route จริงทุกหน้า",
            "en": "Sidebar and page buttons connect to real demo routes."
          }
        ]
      },
      {
        "title": {
          "th": "AI Recommendation Logic",
          "en": "AI Recommendation Logic"
        },
        "body": {
          "th": "หลัง Assessment ระบบจะคำนวณคะแนนและ Gap แล้วใช้ AI แนะนำ IDP และคอร์สที่เหมาะสม โดย Employee สามารถเลือกลงเรียนเองได้",
          "en": "After assessment, the system calculates scores and gaps, then uses AI to recommend suitable IDPs and courses. Employees can self-enroll."
        },
        "items": [
          {
            "th": "Competency Gap → AI Insight → Recommended IDP",
            "en": "Competency Gap → AI Insight → Recommended IDP"
          },
          {
            "th": "Competency-Course Mapping → AI Recommended Courses",
            "en": "Competency-Course Mapping → AI Recommended Courses"
          },
          {
            "th": "Employee Self-enrollment + Manager Tracking",
            "en": "Employee self-enrollment + manager tracking"
          }
        ]
      }
    ],
    "rows": [
      {
        "name": "Project Planning Development",
        "status": "In Progress",
        "owner": "AI Recommended",
        "progress": "65%"
      },
      {
        "name": "Coaching: Take Ownership",
        "status": "Not Started",
        "owner": "Manager",
        "progress": "0%"
      },
      {
        "name": "OJT: Quality Delivery",
        "status": "Completed",
        "owner": "Employee",
        "progress": "100%"
      }
    ],
    "actions": [
      {
        "label": {
          "th": "กลับ Dashboard",
          "en": "Back to Dashboard"
        },
        "href": "/manager/dashboard"
      },
      {
        "label": {
          "th": "ไป Team Assessment",
          "en": "Go to Team Assessment"
        },
        "href": "/manager/team-assessment"
      },
      {
        "label": {
          "th": "ไป Team Competency",
          "en": "Go to Team Competency"
        },
        "href": "/manager/team-competency"
      }
    ],
    "tags": [
      "individual development plan"
    ]
  },
  "manager-my-idp-activity-detail": {
    "id": "manager-my-idp-activity-detail",
    "role": "manager",
    "path": "/manager/my-idp/activity-detail",
    "title": {
      "th": "รายละเอียดกิจกรรม IDP",
      "en": "IDP Activity Detail"
    },
    "description": {
      "th": "หน้ารายละเอียดกิจกรรม IDPส่วนตัวของ Manager ใช้ดูข้อมูลของตนเอง ทำงานที่ได้รับมอบหมาย และเชื่อมต่อไปยังหน้าที่เกี่ยวข้อง โดยรองรับ AI วิเคราะห์ Gap และแนะนำ IDP / คอร์สเรียนอัตโนมัติ",
      "en": "IDP Activity Detail personal page for managers to review their own work, tasks, and related information. It includes AI gap analysis and automatic IDP/course recommendations."
    },
    "kpis": [
      {
        "label": {
          "th": "AI Recommended",
          "en": "AI Recommended"
        },
        "value": "5",
        "trend": "Plans"
      },
      {
        "label": {
          "th": "In Progress",
          "en": "In Progress"
        },
        "value": "68%",
        "trend": "+15%"
      },
      {
        "label": {
          "th": "Evidence",
          "en": "Evidence"
        },
        "value": "12",
        "trend": "Files"
      },
      {
        "label": {
          "th": "Overdue",
          "en": "Overdue"
        },
        "value": "1",
        "trend": "Need review"
      }
    ],
    "sections": [
      {
        "title": {
          "th": "ภาพรวมหน้า",
          "en": "Page Overview"
        },
        "body": {
          "th": "หน้านี้ออกแบบเป็น card-based layout ตามโครง prototype ใช้สำหรับดูข้อมูลแผนพัฒนา พร้อมปุ่มเชื่อมต่อไปยังขั้นตอนถัดไป",
          "en": "This page uses the card-based prototype layout to show individual development plan information and continue to the next workflow."
        },
        "items": [
          {
            "th": "แสดง KPI cards ด้านบนเพื่อสรุปสถานะสำคัญ",
            "en": "Top KPI cards summarize important status values."
          },
          {
            "th": "ใช้ตารางหรือการ์ดรายการสำหรับข้อมูลหลัก",
            "en": "Tables or list cards display the main records."
          },
          {
            "th": "มีปุ่ม Action เพื่อกดไปหน้าถัดไปใน Demo",
            "en": "Action buttons navigate to related demo pages."
          }
        ]
      },
      {
        "title": {
          "th": "ข้อมูลตัวอย่างสำหรับ Demo",
          "en": "Demo Data"
        },
        "body": {
          "th": "ข้อมูลทั้งหมดเป็น mock data เพื่อใช้ทดสอบ flow ก่อนเชื่อมต่อ backend จริง",
          "en": "All information is mock data for testing the workflow before backend integration."
        },
        "items": [
          {
            "th": "รองรับภาษาไทยและอังกฤษผ่านปุ่มใน Topbar",
            "en": "Thai and English are supported from the Topbar toggle."
          },
          {
            "th": "รองรับธีมสว่างและมืดผ่าน Theme Toggle",
            "en": "Light and dark themes are supported from the Theme Toggle."
          },
          {
            "th": "Sidebar และปุ่มในหน้าเชื่อมต่อ route จริงทุกหน้า",
            "en": "Sidebar and page buttons connect to real demo routes."
          }
        ]
      },
      {
        "title": {
          "th": "AI Recommendation Logic",
          "en": "AI Recommendation Logic"
        },
        "body": {
          "th": "หลัง Assessment ระบบจะคำนวณคะแนนและ Gap แล้วใช้ AI แนะนำ IDP และคอร์สที่เหมาะสม โดย Employee สามารถเลือกลงเรียนเองได้",
          "en": "After assessment, the system calculates scores and gaps, then uses AI to recommend suitable IDPs and courses. Employees can self-enroll."
        },
        "items": [
          {
            "th": "Competency Gap → AI Insight → Recommended IDP",
            "en": "Competency Gap → AI Insight → Recommended IDP"
          },
          {
            "th": "Competency-Course Mapping → AI Recommended Courses",
            "en": "Competency-Course Mapping → AI Recommended Courses"
          },
          {
            "th": "Employee Self-enrollment + Manager Tracking",
            "en": "Employee self-enrollment + manager tracking"
          }
        ]
      }
    ],
    "rows": [
      {
        "name": "Project Planning Development",
        "status": "In Progress",
        "owner": "AI Recommended",
        "progress": "65%"
      },
      {
        "name": "Coaching: Take Ownership",
        "status": "Not Started",
        "owner": "Manager",
        "progress": "0%"
      },
      {
        "name": "OJT: Quality Delivery",
        "status": "Completed",
        "owner": "Employee",
        "progress": "100%"
      }
    ],
    "actions": [
      {
        "label": {
          "th": "กลับ Dashboard",
          "en": "Back to Dashboard"
        },
        "href": "/manager/dashboard"
      },
      {
        "label": {
          "th": "ไป Team Assessment",
          "en": "Go to Team Assessment"
        },
        "href": "/manager/team-assessment"
      },
      {
        "label": {
          "th": "ไป Team Competency",
          "en": "Go to Team Competency"
        },
        "href": "/manager/team-competency"
      }
    ],
    "tags": [
      "individual development plan"
    ]
  },
  "manager-my-learning": {
    "id": "manager-my-learning",
    "role": "manager",
    "path": "/manager/my-learning",
    "title": {
      "th": "การเรียนของฉัน",
      "en": "My Learning"
    },
    "description": {
      "th": "หน้าการเรียนของฉันส่วนตัวของ Manager ใช้ดูข้อมูลของตนเอง ทำงานที่ได้รับมอบหมาย และเชื่อมต่อไปยังหน้าที่เกี่ยวข้อง โดยรองรับ AI วิเคราะห์ Gap และแนะนำ IDP / คอร์สเรียนอัตโนมัติ",
      "en": "My Learning personal page for managers to review their own work, tasks, and related information. It includes AI gap analysis and automatic IDP/course recommendations."
    },
    "kpis": [
      {
        "label": {
          "th": "AI Recommended Courses",
          "en": "AI Recommended Courses"
        },
        "value": "8",
        "trend": "From Gap"
      },
      {
        "label": {
          "th": "Self-Enrolled",
          "en": "Self-Enrolled"
        },
        "value": "4",
        "trend": "Active"
      },
      {
        "label": {
          "th": "Completion",
          "en": "Completion"
        },
        "value": "74%",
        "trend": "+9%"
      },
      {
        "label": {
          "th": "Certificates",
          "en": "Certificates"
        },
        "value": "3",
        "trend": "Issued"
      }
    ],
    "sections": [
      {
        "title": {
          "th": "ภาพรวมหน้า",
          "en": "Page Overview"
        },
        "body": {
          "th": "หน้านี้ออกแบบเป็น card-based layout ตามโครง prototype ใช้สำหรับดูข้อมูลการเรียน พร้อมปุ่มเชื่อมต่อไปยังขั้นตอนถัดไป",
          "en": "This page uses the card-based prototype layout to show learning information and continue to the next workflow."
        },
        "items": [
          {
            "th": "แสดง KPI cards ด้านบนเพื่อสรุปสถานะสำคัญ",
            "en": "Top KPI cards summarize important status values."
          },
          {
            "th": "ใช้ตารางหรือการ์ดรายการสำหรับข้อมูลหลัก",
            "en": "Tables or list cards display the main records."
          },
          {
            "th": "มีปุ่ม Action เพื่อกดไปหน้าถัดไปใน Demo",
            "en": "Action buttons navigate to related demo pages."
          }
        ]
      },
      {
        "title": {
          "th": "ข้อมูลตัวอย่างสำหรับ Demo",
          "en": "Demo Data"
        },
        "body": {
          "th": "ข้อมูลทั้งหมดเป็น mock data เพื่อใช้ทดสอบ flow ก่อนเชื่อมต่อ backend จริง",
          "en": "All information is mock data for testing the workflow before backend integration."
        },
        "items": [
          {
            "th": "รองรับภาษาไทยและอังกฤษผ่านปุ่มใน Topbar",
            "en": "Thai and English are supported from the Topbar toggle."
          },
          {
            "th": "รองรับธีมสว่างและมืดผ่าน Theme Toggle",
            "en": "Light and dark themes are supported from the Theme Toggle."
          },
          {
            "th": "Sidebar และปุ่มในหน้าเชื่อมต่อ route จริงทุกหน้า",
            "en": "Sidebar and page buttons connect to real demo routes."
          }
        ]
      },
      {
        "title": {
          "th": "AI Recommendation Logic",
          "en": "AI Recommendation Logic"
        },
        "body": {
          "th": "หลัง Assessment ระบบจะคำนวณคะแนนและ Gap แล้วใช้ AI แนะนำ IDP และคอร์สที่เหมาะสม โดย Employee สามารถเลือกลงเรียนเองได้",
          "en": "After assessment, the system calculates scores and gaps, then uses AI to recommend suitable IDPs and courses. Employees can self-enroll."
        },
        "items": [
          {
            "th": "Competency Gap → AI Insight → Recommended IDP",
            "en": "Competency Gap → AI Insight → Recommended IDP"
          },
          {
            "th": "Competency-Course Mapping → AI Recommended Courses",
            "en": "Competency-Course Mapping → AI Recommended Courses"
          },
          {
            "th": "Employee Self-enrollment + Manager Tracking",
            "en": "Employee self-enrollment + manager tracking"
          }
        ]
      }
    ],
    "rows": [
      {
        "name": "Effective Team Communication",
        "status": "Continue",
        "owner": "AI Recommended",
        "progress": "72%"
      },
      {
        "name": "Project Planning Foundation",
        "status": "Enrolled",
        "owner": "Self-Enrolled",
        "progress": "35%"
      },
      {
        "name": "Ownership Mindset at Work",
        "status": "Completed",
        "owner": "AI Recommended",
        "progress": "100%"
      }
    ],
    "actions": [
      {
        "label": {
          "th": "กลับ Dashboard",
          "en": "Back to Dashboard"
        },
        "href": "/manager/dashboard"
      },
      {
        "label": {
          "th": "ไป Team Assessment",
          "en": "Go to Team Assessment"
        },
        "href": "/manager/team-assessment"
      },
      {
        "label": {
          "th": "ไป Team Competency",
          "en": "Go to Team Competency"
        },
        "href": "/manager/team-competency"
      }
    ],
    "tags": [
      "learning"
    ]
  },
  "manager-my-learning-course-catalog": {
    "id": "manager-my-learning-course-catalog",
    "role": "manager",
    "path": "/manager/my-learning/course-catalog",
    "title": {
      "th": "คลังคอร์ส",
      "en": "Course Catalog"
    },
    "description": {
      "th": "หน้าคลังคอร์สส่วนตัวของ Manager ใช้ดูข้อมูลของตนเอง ทำงานที่ได้รับมอบหมาย และเชื่อมต่อไปยังหน้าที่เกี่ยวข้อง โดยรองรับ AI วิเคราะห์ Gap และแนะนำ IDP / คอร์สเรียนอัตโนมัติ",
      "en": "Course Catalog personal page for managers to review their own work, tasks, and related information. It includes AI gap analysis and automatic IDP/course recommendations."
    },
    "kpis": [
      {
        "label": {
          "th": "AI Recommended Courses",
          "en": "AI Recommended Courses"
        },
        "value": "8",
        "trend": "From Gap"
      },
      {
        "label": {
          "th": "Self-Enrolled",
          "en": "Self-Enrolled"
        },
        "value": "4",
        "trend": "Active"
      },
      {
        "label": {
          "th": "Completion",
          "en": "Completion"
        },
        "value": "74%",
        "trend": "+9%"
      },
      {
        "label": {
          "th": "Certificates",
          "en": "Certificates"
        },
        "value": "3",
        "trend": "Issued"
      }
    ],
    "sections": [
      {
        "title": {
          "th": "ภาพรวมหน้า",
          "en": "Page Overview"
        },
        "body": {
          "th": "หน้านี้ออกแบบเป็น card-based layout ตามโครง prototype ใช้สำหรับดูข้อมูลการเรียน, คอร์สเรียน พร้อมปุ่มเชื่อมต่อไปยังขั้นตอนถัดไป",
          "en": "This page uses the card-based prototype layout to show learning, course information and continue to the next workflow."
        },
        "items": [
          {
            "th": "แสดง KPI cards ด้านบนเพื่อสรุปสถานะสำคัญ",
            "en": "Top KPI cards summarize important status values."
          },
          {
            "th": "ใช้ตารางหรือการ์ดรายการสำหรับข้อมูลหลัก",
            "en": "Tables or list cards display the main records."
          },
          {
            "th": "มีปุ่ม Action เพื่อกดไปหน้าถัดไปใน Demo",
            "en": "Action buttons navigate to related demo pages."
          }
        ]
      },
      {
        "title": {
          "th": "ข้อมูลตัวอย่างสำหรับ Demo",
          "en": "Demo Data"
        },
        "body": {
          "th": "ข้อมูลทั้งหมดเป็น mock data เพื่อใช้ทดสอบ flow ก่อนเชื่อมต่อ backend จริง",
          "en": "All information is mock data for testing the workflow before backend integration."
        },
        "items": [
          {
            "th": "รองรับภาษาไทยและอังกฤษผ่านปุ่มใน Topbar",
            "en": "Thai and English are supported from the Topbar toggle."
          },
          {
            "th": "รองรับธีมสว่างและมืดผ่าน Theme Toggle",
            "en": "Light and dark themes are supported from the Theme Toggle."
          },
          {
            "th": "Sidebar และปุ่มในหน้าเชื่อมต่อ route จริงทุกหน้า",
            "en": "Sidebar and page buttons connect to real demo routes."
          }
        ]
      },
      {
        "title": {
          "th": "AI Recommendation Logic",
          "en": "AI Recommendation Logic"
        },
        "body": {
          "th": "หลัง Assessment ระบบจะคำนวณคะแนนและ Gap แล้วใช้ AI แนะนำ IDP และคอร์สที่เหมาะสม โดย Employee สามารถเลือกลงเรียนเองได้",
          "en": "After assessment, the system calculates scores and gaps, then uses AI to recommend suitable IDPs and courses. Employees can self-enroll."
        },
        "items": [
          {
            "th": "Competency Gap → AI Insight → Recommended IDP",
            "en": "Competency Gap → AI Insight → Recommended IDP"
          },
          {
            "th": "Competency-Course Mapping → AI Recommended Courses",
            "en": "Competency-Course Mapping → AI Recommended Courses"
          },
          {
            "th": "Employee Self-enrollment + Manager Tracking",
            "en": "Employee self-enrollment + manager tracking"
          }
        ]
      }
    ],
    "rows": [
      {
        "name": "Effective Team Communication",
        "status": "Continue",
        "owner": "AI Recommended",
        "progress": "72%"
      },
      {
        "name": "Project Planning Foundation",
        "status": "Enrolled",
        "owner": "Self-Enrolled",
        "progress": "35%"
      },
      {
        "name": "Ownership Mindset at Work",
        "status": "Completed",
        "owner": "AI Recommended",
        "progress": "100%"
      }
    ],
    "actions": [
      {
        "label": {
          "th": "กลับ Dashboard",
          "en": "Back to Dashboard"
        },
        "href": "/manager/dashboard"
      },
      {
        "label": {
          "th": "ไป Team Assessment",
          "en": "Go to Team Assessment"
        },
        "href": "/manager/team-assessment"
      },
      {
        "label": {
          "th": "ไป Team Competency",
          "en": "Go to Team Competency"
        },
        "href": "/manager/team-competency"
      }
    ],
    "tags": [
      "learning",
      "course"
    ]
  },
  "manager-my-learning-course-detail": {
    "id": "manager-my-learning-course-detail",
    "role": "manager",
    "path": "/manager/my-learning/course-detail",
    "title": {
      "th": "รายละเอียดคอร์ส",
      "en": "Course Detail"
    },
    "description": {
      "th": "หน้ารายละเอียดคอร์สส่วนตัวของ Manager ใช้ดูข้อมูลของตนเอง ทำงานที่ได้รับมอบหมาย และเชื่อมต่อไปยังหน้าที่เกี่ยวข้อง โดยรองรับ AI วิเคราะห์ Gap และแนะนำ IDP / คอร์สเรียนอัตโนมัติ",
      "en": "Course Detail personal page for managers to review their own work, tasks, and related information. It includes AI gap analysis and automatic IDP/course recommendations."
    },
    "kpis": [
      {
        "label": {
          "th": "AI Recommended Courses",
          "en": "AI Recommended Courses"
        },
        "value": "8",
        "trend": "From Gap"
      },
      {
        "label": {
          "th": "Self-Enrolled",
          "en": "Self-Enrolled"
        },
        "value": "4",
        "trend": "Active"
      },
      {
        "label": {
          "th": "Completion",
          "en": "Completion"
        },
        "value": "74%",
        "trend": "+9%"
      },
      {
        "label": {
          "th": "Certificates",
          "en": "Certificates"
        },
        "value": "3",
        "trend": "Issued"
      }
    ],
    "sections": [
      {
        "title": {
          "th": "ภาพรวมหน้า",
          "en": "Page Overview"
        },
        "body": {
          "th": "หน้านี้ออกแบบเป็น card-based layout ตามโครง prototype ใช้สำหรับดูข้อมูลการเรียน, คอร์สเรียน พร้อมปุ่มเชื่อมต่อไปยังขั้นตอนถัดไป",
          "en": "This page uses the card-based prototype layout to show learning, course information and continue to the next workflow."
        },
        "items": [
          {
            "th": "แสดง KPI cards ด้านบนเพื่อสรุปสถานะสำคัญ",
            "en": "Top KPI cards summarize important status values."
          },
          {
            "th": "ใช้ตารางหรือการ์ดรายการสำหรับข้อมูลหลัก",
            "en": "Tables or list cards display the main records."
          },
          {
            "th": "มีปุ่ม Action เพื่อกดไปหน้าถัดไปใน Demo",
            "en": "Action buttons navigate to related demo pages."
          }
        ]
      },
      {
        "title": {
          "th": "ข้อมูลตัวอย่างสำหรับ Demo",
          "en": "Demo Data"
        },
        "body": {
          "th": "ข้อมูลทั้งหมดเป็น mock data เพื่อใช้ทดสอบ flow ก่อนเชื่อมต่อ backend จริง",
          "en": "All information is mock data for testing the workflow before backend integration."
        },
        "items": [
          {
            "th": "รองรับภาษาไทยและอังกฤษผ่านปุ่มใน Topbar",
            "en": "Thai and English are supported from the Topbar toggle."
          },
          {
            "th": "รองรับธีมสว่างและมืดผ่าน Theme Toggle",
            "en": "Light and dark themes are supported from the Theme Toggle."
          },
          {
            "th": "Sidebar และปุ่มในหน้าเชื่อมต่อ route จริงทุกหน้า",
            "en": "Sidebar and page buttons connect to real demo routes."
          }
        ]
      },
      {
        "title": {
          "th": "AI Recommendation Logic",
          "en": "AI Recommendation Logic"
        },
        "body": {
          "th": "หลัง Assessment ระบบจะคำนวณคะแนนและ Gap แล้วใช้ AI แนะนำ IDP และคอร์สที่เหมาะสม โดย Employee สามารถเลือกลงเรียนเองได้",
          "en": "After assessment, the system calculates scores and gaps, then uses AI to recommend suitable IDPs and courses. Employees can self-enroll."
        },
        "items": [
          {
            "th": "Competency Gap → AI Insight → Recommended IDP",
            "en": "Competency Gap → AI Insight → Recommended IDP"
          },
          {
            "th": "Competency-Course Mapping → AI Recommended Courses",
            "en": "Competency-Course Mapping → AI Recommended Courses"
          },
          {
            "th": "Employee Self-enrollment + Manager Tracking",
            "en": "Employee self-enrollment + manager tracking"
          }
        ]
      }
    ],
    "rows": [
      {
        "name": "Effective Team Communication",
        "status": "Continue",
        "owner": "AI Recommended",
        "progress": "72%"
      },
      {
        "name": "Project Planning Foundation",
        "status": "Enrolled",
        "owner": "Self-Enrolled",
        "progress": "35%"
      },
      {
        "name": "Ownership Mindset at Work",
        "status": "Completed",
        "owner": "AI Recommended",
        "progress": "100%"
      }
    ],
    "actions": [
      {
        "label": {
          "th": "กลับ Dashboard",
          "en": "Back to Dashboard"
        },
        "href": "/manager/dashboard"
      },
      {
        "label": {
          "th": "ไป Team Assessment",
          "en": "Go to Team Assessment"
        },
        "href": "/manager/team-assessment"
      },
      {
        "label": {
          "th": "ไป Team Competency",
          "en": "Go to Team Competency"
        },
        "href": "/manager/team-competency"
      }
    ],
    "tags": [
      "learning",
      "course"
    ]
  },
  "manager-my-learning-lesson-player": {
    "id": "manager-my-learning-lesson-player",
    "role": "manager",
    "path": "/manager/my-learning/lesson-player",
    "title": {
      "th": "หน้าเรียนบทเรียน",
      "en": "Lesson Player"
    },
    "description": {
      "th": "หน้าหน้าเรียนบทเรียนส่วนตัวของ Manager ใช้ดูข้อมูลของตนเอง ทำงานที่ได้รับมอบหมาย และเชื่อมต่อไปยังหน้าที่เกี่ยวข้อง โดยรองรับ AI วิเคราะห์ Gap และแนะนำ IDP / คอร์สเรียนอัตโนมัติ",
      "en": "Lesson Player personal page for managers to review their own work, tasks, and related information. It includes AI gap analysis and automatic IDP/course recommendations."
    },
    "kpis": [
      {
        "label": {
          "th": "AI Recommended Courses",
          "en": "AI Recommended Courses"
        },
        "value": "8",
        "trend": "From Gap"
      },
      {
        "label": {
          "th": "Self-Enrolled",
          "en": "Self-Enrolled"
        },
        "value": "4",
        "trend": "Active"
      },
      {
        "label": {
          "th": "Completion",
          "en": "Completion"
        },
        "value": "74%",
        "trend": "+9%"
      },
      {
        "label": {
          "th": "Certificates",
          "en": "Certificates"
        },
        "value": "3",
        "trend": "Issued"
      }
    ],
    "sections": [
      {
        "title": {
          "th": "ภาพรวมหน้า",
          "en": "Page Overview"
        },
        "body": {
          "th": "หน้านี้ออกแบบเป็น card-based layout ตามโครง prototype ใช้สำหรับดูข้อมูลการเรียน, บทเรียน พร้อมปุ่มเชื่อมต่อไปยังขั้นตอนถัดไป",
          "en": "This page uses the card-based prototype layout to show learning, lesson information and continue to the next workflow."
        },
        "items": [
          {
            "th": "แสดง KPI cards ด้านบนเพื่อสรุปสถานะสำคัญ",
            "en": "Top KPI cards summarize important status values."
          },
          {
            "th": "ใช้ตารางหรือการ์ดรายการสำหรับข้อมูลหลัก",
            "en": "Tables or list cards display the main records."
          },
          {
            "th": "มีปุ่ม Action เพื่อกดไปหน้าถัดไปใน Demo",
            "en": "Action buttons navigate to related demo pages."
          }
        ]
      },
      {
        "title": {
          "th": "ข้อมูลตัวอย่างสำหรับ Demo",
          "en": "Demo Data"
        },
        "body": {
          "th": "ข้อมูลทั้งหมดเป็น mock data เพื่อใช้ทดสอบ flow ก่อนเชื่อมต่อ backend จริง",
          "en": "All information is mock data for testing the workflow before backend integration."
        },
        "items": [
          {
            "th": "รองรับภาษาไทยและอังกฤษผ่านปุ่มใน Topbar",
            "en": "Thai and English are supported from the Topbar toggle."
          },
          {
            "th": "รองรับธีมสว่างและมืดผ่าน Theme Toggle",
            "en": "Light and dark themes are supported from the Theme Toggle."
          },
          {
            "th": "Sidebar และปุ่มในหน้าเชื่อมต่อ route จริงทุกหน้า",
            "en": "Sidebar and page buttons connect to real demo routes."
          }
        ]
      },
      {
        "title": {
          "th": "AI Recommendation Logic",
          "en": "AI Recommendation Logic"
        },
        "body": {
          "th": "หลัง Assessment ระบบจะคำนวณคะแนนและ Gap แล้วใช้ AI แนะนำ IDP และคอร์สที่เหมาะสม โดย Employee สามารถเลือกลงเรียนเองได้",
          "en": "After assessment, the system calculates scores and gaps, then uses AI to recommend suitable IDPs and courses. Employees can self-enroll."
        },
        "items": [
          {
            "th": "Competency Gap → AI Insight → Recommended IDP",
            "en": "Competency Gap → AI Insight → Recommended IDP"
          },
          {
            "th": "Competency-Course Mapping → AI Recommended Courses",
            "en": "Competency-Course Mapping → AI Recommended Courses"
          },
          {
            "th": "Employee Self-enrollment + Manager Tracking",
            "en": "Employee self-enrollment + manager tracking"
          }
        ]
      }
    ],
    "rows": [
      {
        "name": "Effective Team Communication",
        "status": "Continue",
        "owner": "AI Recommended",
        "progress": "72%"
      },
      {
        "name": "Project Planning Foundation",
        "status": "Enrolled",
        "owner": "Self-Enrolled",
        "progress": "35%"
      },
      {
        "name": "Ownership Mindset at Work",
        "status": "Completed",
        "owner": "AI Recommended",
        "progress": "100%"
      }
    ],
    "actions": [
      {
        "label": {
          "th": "กลับ Dashboard",
          "en": "Back to Dashboard"
        },
        "href": "/manager/dashboard"
      },
      {
        "label": {
          "th": "ไป Team Assessment",
          "en": "Go to Team Assessment"
        },
        "href": "/manager/team-assessment"
      },
      {
        "label": {
          "th": "ไป Team Competency",
          "en": "Go to Team Competency"
        },
        "href": "/manager/team-competency"
      }
    ],
    "tags": [
      "learning",
      "lesson"
    ]
  },
  "manager-my-learning-quiz": {
    "id": "manager-my-learning-quiz",
    "role": "manager",
    "path": "/manager/my-learning/quiz",
    "title": {
      "th": "แบบทดสอบระหว่างเรียน",
      "en": "Quiz"
    },
    "description": {
      "th": "หน้าแบบทดสอบระหว่างเรียนส่วนตัวของ Manager ใช้ดูข้อมูลของตนเอง ทำงานที่ได้รับมอบหมาย และเชื่อมต่อไปยังหน้าที่เกี่ยวข้อง โดยรองรับ AI วิเคราะห์ Gap และแนะนำ IDP / คอร์สเรียนอัตโนมัติ",
      "en": "Quiz personal page for managers to review their own work, tasks, and related information. It includes AI gap analysis and automatic IDP/course recommendations."
    },
    "kpis": [
      {
        "label": {
          "th": "AI Recommended Courses",
          "en": "AI Recommended Courses"
        },
        "value": "8",
        "trend": "From Gap"
      },
      {
        "label": {
          "th": "Self-Enrolled",
          "en": "Self-Enrolled"
        },
        "value": "4",
        "trend": "Active"
      },
      {
        "label": {
          "th": "Completion",
          "en": "Completion"
        },
        "value": "74%",
        "trend": "+9%"
      },
      {
        "label": {
          "th": "Certificates",
          "en": "Certificates"
        },
        "value": "3",
        "trend": "Issued"
      }
    ],
    "sections": [
      {
        "title": {
          "th": "ภาพรวมหน้า",
          "en": "Page Overview"
        },
        "body": {
          "th": "หน้านี้ออกแบบเป็น card-based layout ตามโครง prototype ใช้สำหรับดูข้อมูลการเรียน, Quiz พร้อมปุ่มเชื่อมต่อไปยังขั้นตอนถัดไป",
          "en": "This page uses the card-based prototype layout to show learning, quiz information and continue to the next workflow."
        },
        "items": [
          {
            "th": "แสดง KPI cards ด้านบนเพื่อสรุปสถานะสำคัญ",
            "en": "Top KPI cards summarize important status values."
          },
          {
            "th": "ใช้ตารางหรือการ์ดรายการสำหรับข้อมูลหลัก",
            "en": "Tables or list cards display the main records."
          },
          {
            "th": "มีปุ่ม Action เพื่อกดไปหน้าถัดไปใน Demo",
            "en": "Action buttons navigate to related demo pages."
          }
        ]
      },
      {
        "title": {
          "th": "ข้อมูลตัวอย่างสำหรับ Demo",
          "en": "Demo Data"
        },
        "body": {
          "th": "ข้อมูลทั้งหมดเป็น mock data เพื่อใช้ทดสอบ flow ก่อนเชื่อมต่อ backend จริง",
          "en": "All information is mock data for testing the workflow before backend integration."
        },
        "items": [
          {
            "th": "รองรับภาษาไทยและอังกฤษผ่านปุ่มใน Topbar",
            "en": "Thai and English are supported from the Topbar toggle."
          },
          {
            "th": "รองรับธีมสว่างและมืดผ่าน Theme Toggle",
            "en": "Light and dark themes are supported from the Theme Toggle."
          },
          {
            "th": "Sidebar และปุ่มในหน้าเชื่อมต่อ route จริงทุกหน้า",
            "en": "Sidebar and page buttons connect to real demo routes."
          }
        ]
      },
      {
        "title": {
          "th": "AI Recommendation Logic",
          "en": "AI Recommendation Logic"
        },
        "body": {
          "th": "หลัง Assessment ระบบจะคำนวณคะแนนและ Gap แล้วใช้ AI แนะนำ IDP และคอร์สที่เหมาะสม โดย Employee สามารถเลือกลงเรียนเองได้",
          "en": "After assessment, the system calculates scores and gaps, then uses AI to recommend suitable IDPs and courses. Employees can self-enroll."
        },
        "items": [
          {
            "th": "Competency Gap → AI Insight → Recommended IDP",
            "en": "Competency Gap → AI Insight → Recommended IDP"
          },
          {
            "th": "Competency-Course Mapping → AI Recommended Courses",
            "en": "Competency-Course Mapping → AI Recommended Courses"
          },
          {
            "th": "Employee Self-enrollment + Manager Tracking",
            "en": "Employee self-enrollment + manager tracking"
          }
        ]
      }
    ],
    "rows": [
      {
        "name": "Effective Team Communication",
        "status": "Continue",
        "owner": "AI Recommended",
        "progress": "72%"
      },
      {
        "name": "Project Planning Foundation",
        "status": "Enrolled",
        "owner": "Self-Enrolled",
        "progress": "35%"
      },
      {
        "name": "Ownership Mindset at Work",
        "status": "Completed",
        "owner": "AI Recommended",
        "progress": "100%"
      }
    ],
    "actions": [
      {
        "label": {
          "th": "กลับ Dashboard",
          "en": "Back to Dashboard"
        },
        "href": "/manager/dashboard"
      },
      {
        "label": {
          "th": "ไป Team Assessment",
          "en": "Go to Team Assessment"
        },
        "href": "/manager/team-assessment"
      },
      {
        "label": {
          "th": "ไป Team Competency",
          "en": "Go to Team Competency"
        },
        "href": "/manager/team-competency"
      }
    ],
    "tags": [
      "learning",
      "quiz"
    ]
  },
  "manager-my-learning-post-test": {
    "id": "manager-my-learning-post-test",
    "role": "manager",
    "path": "/manager/my-learning/post-test",
    "title": {
      "th": "แบบทดสอบหลังเรียน",
      "en": "Post-test"
    },
    "description": {
      "th": "หน้าแบบทดสอบหลังเรียนส่วนตัวของ Manager ใช้ดูข้อมูลของตนเอง ทำงานที่ได้รับมอบหมาย และเชื่อมต่อไปยังหน้าที่เกี่ยวข้อง โดยรองรับ AI วิเคราะห์ Gap และแนะนำ IDP / คอร์สเรียนอัตโนมัติ",
      "en": "Post-test personal page for managers to review their own work, tasks, and related information. It includes AI gap analysis and automatic IDP/course recommendations."
    },
    "kpis": [
      {
        "label": {
          "th": "AI Recommended Courses",
          "en": "AI Recommended Courses"
        },
        "value": "8",
        "trend": "From Gap"
      },
      {
        "label": {
          "th": "Self-Enrolled",
          "en": "Self-Enrolled"
        },
        "value": "4",
        "trend": "Active"
      },
      {
        "label": {
          "th": "Completion",
          "en": "Completion"
        },
        "value": "74%",
        "trend": "+9%"
      },
      {
        "label": {
          "th": "Certificates",
          "en": "Certificates"
        },
        "value": "3",
        "trend": "Issued"
      }
    ],
    "sections": [
      {
        "title": {
          "th": "ภาพรวมหน้า",
          "en": "Page Overview"
        },
        "body": {
          "th": "หน้านี้ออกแบบเป็น card-based layout ตามโครง prototype ใช้สำหรับดูข้อมูลการเรียน, Post-test พร้อมปุ่มเชื่อมต่อไปยังขั้นตอนถัดไป",
          "en": "This page uses the card-based prototype layout to show learning, post-test information and continue to the next workflow."
        },
        "items": [
          {
            "th": "แสดง KPI cards ด้านบนเพื่อสรุปสถานะสำคัญ",
            "en": "Top KPI cards summarize important status values."
          },
          {
            "th": "ใช้ตารางหรือการ์ดรายการสำหรับข้อมูลหลัก",
            "en": "Tables or list cards display the main records."
          },
          {
            "th": "มีปุ่ม Action เพื่อกดไปหน้าถัดไปใน Demo",
            "en": "Action buttons navigate to related demo pages."
          }
        ]
      },
      {
        "title": {
          "th": "ข้อมูลตัวอย่างสำหรับ Demo",
          "en": "Demo Data"
        },
        "body": {
          "th": "ข้อมูลทั้งหมดเป็น mock data เพื่อใช้ทดสอบ flow ก่อนเชื่อมต่อ backend จริง",
          "en": "All information is mock data for testing the workflow before backend integration."
        },
        "items": [
          {
            "th": "รองรับภาษาไทยและอังกฤษผ่านปุ่มใน Topbar",
            "en": "Thai and English are supported from the Topbar toggle."
          },
          {
            "th": "รองรับธีมสว่างและมืดผ่าน Theme Toggle",
            "en": "Light and dark themes are supported from the Theme Toggle."
          },
          {
            "th": "Sidebar และปุ่มในหน้าเชื่อมต่อ route จริงทุกหน้า",
            "en": "Sidebar and page buttons connect to real demo routes."
          }
        ]
      },
      {
        "title": {
          "th": "AI Recommendation Logic",
          "en": "AI Recommendation Logic"
        },
        "body": {
          "th": "หลัง Assessment ระบบจะคำนวณคะแนนและ Gap แล้วใช้ AI แนะนำ IDP และคอร์สที่เหมาะสม โดย Employee สามารถเลือกลงเรียนเองได้",
          "en": "After assessment, the system calculates scores and gaps, then uses AI to recommend suitable IDPs and courses. Employees can self-enroll."
        },
        "items": [
          {
            "th": "Competency Gap → AI Insight → Recommended IDP",
            "en": "Competency Gap → AI Insight → Recommended IDP"
          },
          {
            "th": "Competency-Course Mapping → AI Recommended Courses",
            "en": "Competency-Course Mapping → AI Recommended Courses"
          },
          {
            "th": "Employee Self-enrollment + Manager Tracking",
            "en": "Employee self-enrollment + manager tracking"
          }
        ]
      }
    ],
    "rows": [
      {
        "name": "Effective Team Communication",
        "status": "Continue",
        "owner": "AI Recommended",
        "progress": "72%"
      },
      {
        "name": "Project Planning Foundation",
        "status": "Enrolled",
        "owner": "Self-Enrolled",
        "progress": "35%"
      },
      {
        "name": "Ownership Mindset at Work",
        "status": "Completed",
        "owner": "AI Recommended",
        "progress": "100%"
      }
    ],
    "actions": [
      {
        "label": {
          "th": "กลับ Dashboard",
          "en": "Back to Dashboard"
        },
        "href": "/manager/dashboard"
      },
      {
        "label": {
          "th": "ไป Team Assessment",
          "en": "Go to Team Assessment"
        },
        "href": "/manager/team-assessment"
      },
      {
        "label": {
          "th": "ไป Team Competency",
          "en": "Go to Team Competency"
        },
        "href": "/manager/team-competency"
      }
    ],
    "tags": [
      "learning",
      "post-test"
    ]
  },
  "manager-my-learning-certificate": {
    "id": "manager-my-learning-certificate",
    "role": "manager",
    "path": "/manager/my-learning/certificate",
    "title": {
      "th": "ใบประกาศนียบัตร",
      "en": "Certificate"
    },
    "description": {
      "th": "หน้าใบประกาศนียบัตรส่วนตัวของ Manager ใช้ดูข้อมูลของตนเอง ทำงานที่ได้รับมอบหมาย และเชื่อมต่อไปยังหน้าที่เกี่ยวข้อง โดยรองรับ AI วิเคราะห์ Gap และแนะนำ IDP / คอร์สเรียนอัตโนมัติ",
      "en": "Certificate personal page for managers to review their own work, tasks, and related information. It includes AI gap analysis and automatic IDP/course recommendations."
    },
    "kpis": [
      {
        "label": {
          "th": "AI Recommended Courses",
          "en": "AI Recommended Courses"
        },
        "value": "8",
        "trend": "From Gap"
      },
      {
        "label": {
          "th": "Self-Enrolled",
          "en": "Self-Enrolled"
        },
        "value": "4",
        "trend": "Active"
      },
      {
        "label": {
          "th": "Completion",
          "en": "Completion"
        },
        "value": "74%",
        "trend": "+9%"
      },
      {
        "label": {
          "th": "Certificates",
          "en": "Certificates"
        },
        "value": "3",
        "trend": "Issued"
      }
    ],
    "sections": [
      {
        "title": {
          "th": "ภาพรวมหน้า",
          "en": "Page Overview"
        },
        "body": {
          "th": "หน้านี้ออกแบบเป็น card-based layout ตามโครง prototype ใช้สำหรับดูข้อมูลการเรียน, Certificate พร้อมปุ่มเชื่อมต่อไปยังขั้นตอนถัดไป",
          "en": "This page uses the card-based prototype layout to show learning, certificate information and continue to the next workflow."
        },
        "items": [
          {
            "th": "แสดง KPI cards ด้านบนเพื่อสรุปสถานะสำคัญ",
            "en": "Top KPI cards summarize important status values."
          },
          {
            "th": "ใช้ตารางหรือการ์ดรายการสำหรับข้อมูลหลัก",
            "en": "Tables or list cards display the main records."
          },
          {
            "th": "มีปุ่ม Action เพื่อกดไปหน้าถัดไปใน Demo",
            "en": "Action buttons navigate to related demo pages."
          }
        ]
      },
      {
        "title": {
          "th": "ข้อมูลตัวอย่างสำหรับ Demo",
          "en": "Demo Data"
        },
        "body": {
          "th": "ข้อมูลทั้งหมดเป็น mock data เพื่อใช้ทดสอบ flow ก่อนเชื่อมต่อ backend จริง",
          "en": "All information is mock data for testing the workflow before backend integration."
        },
        "items": [
          {
            "th": "รองรับภาษาไทยและอังกฤษผ่านปุ่มใน Topbar",
            "en": "Thai and English are supported from the Topbar toggle."
          },
          {
            "th": "รองรับธีมสว่างและมืดผ่าน Theme Toggle",
            "en": "Light and dark themes are supported from the Theme Toggle."
          },
          {
            "th": "Sidebar และปุ่มในหน้าเชื่อมต่อ route จริงทุกหน้า",
            "en": "Sidebar and page buttons connect to real demo routes."
          }
        ]
      },
      {
        "title": {
          "th": "AI Recommendation Logic",
          "en": "AI Recommendation Logic"
        },
        "body": {
          "th": "หลัง Assessment ระบบจะคำนวณคะแนนและ Gap แล้วใช้ AI แนะนำ IDP และคอร์สที่เหมาะสม โดย Employee สามารถเลือกลงเรียนเองได้",
          "en": "After assessment, the system calculates scores and gaps, then uses AI to recommend suitable IDPs and courses. Employees can self-enroll."
        },
        "items": [
          {
            "th": "Competency Gap → AI Insight → Recommended IDP",
            "en": "Competency Gap → AI Insight → Recommended IDP"
          },
          {
            "th": "Competency-Course Mapping → AI Recommended Courses",
            "en": "Competency-Course Mapping → AI Recommended Courses"
          },
          {
            "th": "Employee Self-enrollment + Manager Tracking",
            "en": "Employee self-enrollment + manager tracking"
          }
        ]
      }
    ],
    "rows": [
      {
        "name": "Effective Team Communication",
        "status": "Continue",
        "owner": "AI Recommended",
        "progress": "72%"
      },
      {
        "name": "Project Planning Foundation",
        "status": "Enrolled",
        "owner": "Self-Enrolled",
        "progress": "35%"
      },
      {
        "name": "Ownership Mindset at Work",
        "status": "Completed",
        "owner": "AI Recommended",
        "progress": "100%"
      }
    ],
    "actions": [
      {
        "label": {
          "th": "กลับ Dashboard",
          "en": "Back to Dashboard"
        },
        "href": "/manager/dashboard"
      },
      {
        "label": {
          "th": "ไป Team Assessment",
          "en": "Go to Team Assessment"
        },
        "href": "/manager/team-assessment"
      },
      {
        "label": {
          "th": "ไป Team Competency",
          "en": "Go to Team Competency"
        },
        "href": "/manager/team-competency"
      }
    ],
    "tags": [
      "learning",
      "certificate"
    ]
  },
  "manager-my-learning-learning-history": {
    "id": "manager-my-learning-learning-history",
    "role": "manager",
    "path": "/manager/my-learning/learning-history",
    "title": {
      "th": "ประวัติการเรียน",
      "en": "Learning History"
    },
    "description": {
      "th": "หน้าประวัติการเรียนส่วนตัวของ Manager ใช้ดูข้อมูลของตนเอง ทำงานที่ได้รับมอบหมาย และเชื่อมต่อไปยังหน้าที่เกี่ยวข้อง โดยรองรับ AI วิเคราะห์ Gap และแนะนำ IDP / คอร์สเรียนอัตโนมัติ",
      "en": "Learning History personal page for managers to review their own work, tasks, and related information. It includes AI gap analysis and automatic IDP/course recommendations."
    },
    "kpis": [
      {
        "label": {
          "th": "AI Recommended Courses",
          "en": "AI Recommended Courses"
        },
        "value": "8",
        "trend": "From Gap"
      },
      {
        "label": {
          "th": "Self-Enrolled",
          "en": "Self-Enrolled"
        },
        "value": "4",
        "trend": "Active"
      },
      {
        "label": {
          "th": "Completion",
          "en": "Completion"
        },
        "value": "74%",
        "trend": "+9%"
      },
      {
        "label": {
          "th": "Certificates",
          "en": "Certificates"
        },
        "value": "3",
        "trend": "Issued"
      }
    ],
    "sections": [
      {
        "title": {
          "th": "ภาพรวมหน้า",
          "en": "Page Overview"
        },
        "body": {
          "th": "หน้านี้ออกแบบเป็น card-based layout ตามโครง prototype ใช้สำหรับดูข้อมูลการเรียน พร้อมปุ่มเชื่อมต่อไปยังขั้นตอนถัดไป",
          "en": "This page uses the card-based prototype layout to show learning information and continue to the next workflow."
        },
        "items": [
          {
            "th": "แสดง KPI cards ด้านบนเพื่อสรุปสถานะสำคัญ",
            "en": "Top KPI cards summarize important status values."
          },
          {
            "th": "ใช้ตารางหรือการ์ดรายการสำหรับข้อมูลหลัก",
            "en": "Tables or list cards display the main records."
          },
          {
            "th": "มีปุ่ม Action เพื่อกดไปหน้าถัดไปใน Demo",
            "en": "Action buttons navigate to related demo pages."
          }
        ]
      },
      {
        "title": {
          "th": "ข้อมูลตัวอย่างสำหรับ Demo",
          "en": "Demo Data"
        },
        "body": {
          "th": "ข้อมูลทั้งหมดเป็น mock data เพื่อใช้ทดสอบ flow ก่อนเชื่อมต่อ backend จริง",
          "en": "All information is mock data for testing the workflow before backend integration."
        },
        "items": [
          {
            "th": "รองรับภาษาไทยและอังกฤษผ่านปุ่มใน Topbar",
            "en": "Thai and English are supported from the Topbar toggle."
          },
          {
            "th": "รองรับธีมสว่างและมืดผ่าน Theme Toggle",
            "en": "Light and dark themes are supported from the Theme Toggle."
          },
          {
            "th": "Sidebar และปุ่มในหน้าเชื่อมต่อ route จริงทุกหน้า",
            "en": "Sidebar and page buttons connect to real demo routes."
          }
        ]
      },
      {
        "title": {
          "th": "AI Recommendation Logic",
          "en": "AI Recommendation Logic"
        },
        "body": {
          "th": "หลัง Assessment ระบบจะคำนวณคะแนนและ Gap แล้วใช้ AI แนะนำ IDP และคอร์สที่เหมาะสม โดย Employee สามารถเลือกลงเรียนเองได้",
          "en": "After assessment, the system calculates scores and gaps, then uses AI to recommend suitable IDPs and courses. Employees can self-enroll."
        },
        "items": [
          {
            "th": "Competency Gap → AI Insight → Recommended IDP",
            "en": "Competency Gap → AI Insight → Recommended IDP"
          },
          {
            "th": "Competency-Course Mapping → AI Recommended Courses",
            "en": "Competency-Course Mapping → AI Recommended Courses"
          },
          {
            "th": "Employee Self-enrollment + Manager Tracking",
            "en": "Employee self-enrollment + manager tracking"
          }
        ]
      }
    ],
    "rows": [
      {
        "name": "Effective Team Communication",
        "status": "Continue",
        "owner": "AI Recommended",
        "progress": "72%"
      },
      {
        "name": "Project Planning Foundation",
        "status": "Enrolled",
        "owner": "Self-Enrolled",
        "progress": "35%"
      },
      {
        "name": "Ownership Mindset at Work",
        "status": "Completed",
        "owner": "AI Recommended",
        "progress": "100%"
      }
    ],
    "actions": [
      {
        "label": {
          "th": "กลับ Dashboard",
          "en": "Back to Dashboard"
        },
        "href": "/manager/dashboard"
      },
      {
        "label": {
          "th": "ไป Team Assessment",
          "en": "Go to Team Assessment"
        },
        "href": "/manager/team-assessment"
      },
      {
        "label": {
          "th": "ไป Team Competency",
          "en": "Go to Team Competency"
        },
        "href": "/manager/team-competency"
      }
    ],
    "tags": [
      "learning"
    ]
  },
  "manager-missions": {
    "id": "manager-missions",
    "role": "manager",
    "path": "/manager/missions",
    "title": {
      "th": "ภารกิจ",
      "en": "Missions"
    },
    "description": {
      "th": "หน้าภารกิจส่วนตัวของ Manager ใช้ดูข้อมูลของตนเอง ทำงานที่ได้รับมอบหมาย และเชื่อมต่อไปยังหน้าที่เกี่ยวข้อง",
      "en": "Missions personal page for managers to review their own work, tasks, and related information."
    },
    "kpis": [
      {
        "label": {
          "th": "Daily Missions",
          "en": "Daily Missions"
        },
        "value": "3",
        "trend": "Today"
      },
      {
        "label": {
          "th": "Weekly Missions",
          "en": "Weekly Missions"
        },
        "value": "2",
        "trend": "This week"
      },
      {
        "label": {
          "th": "Completed",
          "en": "Completed"
        },
        "value": "7",
        "trend": "+2"
      },
      {
        "label": {
          "th": "Mission Points",
          "en": "Mission Points"
        },
        "value": "180",
        "trend": "+50"
      }
    ],
    "sections": [
      {
        "title": {
          "th": "ภาพรวมหน้า",
          "en": "Page Overview"
        },
        "body": {
          "th": "หน้านี้ออกแบบเป็น card-based layout ตามโครง prototype ใช้สำหรับดูข้อมูลภารกิจ พร้อมปุ่มเชื่อมต่อไปยังขั้นตอนถัดไป",
          "en": "This page uses the card-based prototype layout to show mission information and continue to the next workflow."
        },
        "items": [
          {
            "th": "แสดง KPI cards ด้านบนเพื่อสรุปสถานะสำคัญ",
            "en": "Top KPI cards summarize important status values."
          },
          {
            "th": "ใช้ตารางหรือการ์ดรายการสำหรับข้อมูลหลัก",
            "en": "Tables or list cards display the main records."
          },
          {
            "th": "มีปุ่ม Action เพื่อกดไปหน้าถัดไปใน Demo",
            "en": "Action buttons navigate to related demo pages."
          }
        ]
      },
      {
        "title": {
          "th": "ข้อมูลตัวอย่างสำหรับ Demo",
          "en": "Demo Data"
        },
        "body": {
          "th": "ข้อมูลทั้งหมดเป็น mock data เพื่อใช้ทดสอบ flow ก่อนเชื่อมต่อ backend จริง",
          "en": "All information is mock data for testing the workflow before backend integration."
        },
        "items": [
          {
            "th": "รองรับภาษาไทยและอังกฤษผ่านปุ่มใน Topbar",
            "en": "Thai and English are supported from the Topbar toggle."
          },
          {
            "th": "รองรับธีมสว่างและมืดผ่าน Theme Toggle",
            "en": "Light and dark themes are supported from the Theme Toggle."
          },
          {
            "th": "Sidebar และปุ่มในหน้าเชื่อมต่อ route จริงทุกหน้า",
            "en": "Sidebar and page buttons connect to real demo routes."
          }
        ]
      }
    ],
    "rows": [
      {
        "name": "Complete one lesson",
        "status": "Active",
        "owner": "Daily",
        "progress": "1/1"
      },
      {
        "name": "Pass one quiz",
        "status": "Active",
        "owner": "Daily",
        "progress": "0/1"
      },
      {
        "name": "Update IDP progress",
        "status": "Completed",
        "owner": "Weekly",
        "progress": "1/1"
      }
    ],
    "actions": [
      {
        "label": {
          "th": "กลับ Dashboard",
          "en": "Back to Dashboard"
        },
        "href": "/manager/dashboard"
      },
      {
        "label": {
          "th": "ไป Team Assessment",
          "en": "Go to Team Assessment"
        },
        "href": "/manager/team-assessment"
      },
      {
        "label": {
          "th": "ไป Team Competency",
          "en": "Go to Team Competency"
        },
        "href": "/manager/team-competency"
      }
    ],
    "tags": [
      "mission"
    ]
  },
  "manager-missions-mission-detail": {
    "id": "manager-missions-mission-detail",
    "role": "manager",
    "path": "/manager/missions/mission-detail",
    "title": {
      "th": "รายละเอียดภารกิจ",
      "en": "Mission Detail"
    },
    "description": {
      "th": "หน้ารายละเอียดภารกิจส่วนตัวของ Manager ใช้ดูข้อมูลของตนเอง ทำงานที่ได้รับมอบหมาย และเชื่อมต่อไปยังหน้าที่เกี่ยวข้อง",
      "en": "Mission Detail personal page for managers to review their own work, tasks, and related information."
    },
    "kpis": [
      {
        "label": {
          "th": "Daily Missions",
          "en": "Daily Missions"
        },
        "value": "3",
        "trend": "Today"
      },
      {
        "label": {
          "th": "Weekly Missions",
          "en": "Weekly Missions"
        },
        "value": "2",
        "trend": "This week"
      },
      {
        "label": {
          "th": "Completed",
          "en": "Completed"
        },
        "value": "7",
        "trend": "+2"
      },
      {
        "label": {
          "th": "Mission Points",
          "en": "Mission Points"
        },
        "value": "180",
        "trend": "+50"
      }
    ],
    "sections": [
      {
        "title": {
          "th": "ภาพรวมหน้า",
          "en": "Page Overview"
        },
        "body": {
          "th": "หน้านี้ออกแบบเป็น card-based layout ตามโครง prototype ใช้สำหรับดูข้อมูลภารกิจ พร้อมปุ่มเชื่อมต่อไปยังขั้นตอนถัดไป",
          "en": "This page uses the card-based prototype layout to show mission information and continue to the next workflow."
        },
        "items": [
          {
            "th": "แสดง KPI cards ด้านบนเพื่อสรุปสถานะสำคัญ",
            "en": "Top KPI cards summarize important status values."
          },
          {
            "th": "ใช้ตารางหรือการ์ดรายการสำหรับข้อมูลหลัก",
            "en": "Tables or list cards display the main records."
          },
          {
            "th": "มีปุ่ม Action เพื่อกดไปหน้าถัดไปใน Demo",
            "en": "Action buttons navigate to related demo pages."
          }
        ]
      },
      {
        "title": {
          "th": "ข้อมูลตัวอย่างสำหรับ Demo",
          "en": "Demo Data"
        },
        "body": {
          "th": "ข้อมูลทั้งหมดเป็น mock data เพื่อใช้ทดสอบ flow ก่อนเชื่อมต่อ backend จริง",
          "en": "All information is mock data for testing the workflow before backend integration."
        },
        "items": [
          {
            "th": "รองรับภาษาไทยและอังกฤษผ่านปุ่มใน Topbar",
            "en": "Thai and English are supported from the Topbar toggle."
          },
          {
            "th": "รองรับธีมสว่างและมืดผ่าน Theme Toggle",
            "en": "Light and dark themes are supported from the Theme Toggle."
          },
          {
            "th": "Sidebar และปุ่มในหน้าเชื่อมต่อ route จริงทุกหน้า",
            "en": "Sidebar and page buttons connect to real demo routes."
          }
        ]
      }
    ],
    "rows": [
      {
        "name": "Complete one lesson",
        "status": "Active",
        "owner": "Daily",
        "progress": "1/1"
      },
      {
        "name": "Pass one quiz",
        "status": "Active",
        "owner": "Daily",
        "progress": "0/1"
      },
      {
        "name": "Update IDP progress",
        "status": "Completed",
        "owner": "Weekly",
        "progress": "1/1"
      }
    ],
    "actions": [
      {
        "label": {
          "th": "กลับ Dashboard",
          "en": "Back to Dashboard"
        },
        "href": "/manager/dashboard"
      },
      {
        "label": {
          "th": "ไป Team Assessment",
          "en": "Go to Team Assessment"
        },
        "href": "/manager/team-assessment"
      },
      {
        "label": {
          "th": "ไป Team Competency",
          "en": "Go to Team Competency"
        },
        "href": "/manager/team-competency"
      }
    ],
    "tags": [
      "mission"
    ]
  },
  "manager-points-badges": {
    "id": "manager-points-badges",
    "role": "manager",
    "path": "/manager/points-badges",
    "title": {
      "th": "คะแนนและเหรียญตรา",
      "en": "Points & Badges"
    },
    "description": {
      "th": "หน้าคะแนนและเหรียญตราส่วนตัวของ Manager ใช้ดูข้อมูลของตนเอง ทำงานที่ได้รับมอบหมาย และเชื่อมต่อไปยังหน้าที่เกี่ยวข้อง",
      "en": "Points & Badges personal page for managers to review their own work, tasks, and related information."
    },
    "kpis": [
      {
        "label": {
          "th": "Available Points",
          "en": "Available Points"
        },
        "value": "2,450",
        "trend": "+180"
      },
      {
        "label": {
          "th": "Used Points",
          "en": "Used Points"
        },
        "value": "800",
        "trend": "Redeemed"
      },
      {
        "label": {
          "th": "Expiring Points",
          "en": "Expiring Points"
        },
        "value": "120",
        "trend": "30 days"
      },
      {
        "label": {
          "th": "Badges",
          "en": "Badges"
        },
        "value": "9",
        "trend": "+1"
      }
    ],
    "sections": [
      {
        "title": {
          "th": "ภาพรวมหน้า",
          "en": "Page Overview"
        },
        "body": {
          "th": "หน้านี้ออกแบบเป็น card-based layout ตามโครง prototype ใช้สำหรับดูข้อมูลคะแนน, เหรียญตรา พร้อมปุ่มเชื่อมต่อไปยังขั้นตอนถัดไป",
          "en": "This page uses the card-based prototype layout to show points, badges information and continue to the next workflow."
        },
        "items": [
          {
            "th": "แสดง KPI cards ด้านบนเพื่อสรุปสถานะสำคัญ",
            "en": "Top KPI cards summarize important status values."
          },
          {
            "th": "ใช้ตารางหรือการ์ดรายการสำหรับข้อมูลหลัก",
            "en": "Tables or list cards display the main records."
          },
          {
            "th": "มีปุ่ม Action เพื่อกดไปหน้าถัดไปใน Demo",
            "en": "Action buttons navigate to related demo pages."
          }
        ]
      },
      {
        "title": {
          "th": "ข้อมูลตัวอย่างสำหรับ Demo",
          "en": "Demo Data"
        },
        "body": {
          "th": "ข้อมูลทั้งหมดเป็น mock data เพื่อใช้ทดสอบ flow ก่อนเชื่อมต่อ backend จริง",
          "en": "All information is mock data for testing the workflow before backend integration."
        },
        "items": [
          {
            "th": "รองรับภาษาไทยและอังกฤษผ่านปุ่มใน Topbar",
            "en": "Thai and English are supported from the Topbar toggle."
          },
          {
            "th": "รองรับธีมสว่างและมืดผ่าน Theme Toggle",
            "en": "Light and dark themes are supported from the Theme Toggle."
          },
          {
            "th": "Sidebar และปุ่มในหน้าเชื่อมต่อ route จริงทุกหน้า",
            "en": "Sidebar and page buttons connect to real demo routes."
          }
        ]
      }
    ],
    "rows": [
      {
        "name": "Create Impact",
        "status": "Active",
        "owner": "System",
        "progress": "Ready"
      },
      {
        "name": "Adaptive Learning",
        "status": "Pending",
        "owner": "AI",
        "progress": "In review"
      },
      {
        "name": "Reward Pickup",
        "status": "Completed",
        "owner": "Admin",
        "progress": "Closed"
      }
    ],
    "actions": [
      {
        "label": {
          "th": "กลับ Dashboard",
          "en": "Back to Dashboard"
        },
        "href": "/manager/dashboard"
      },
      {
        "label": {
          "th": "ไป Team Assessment",
          "en": "Go to Team Assessment"
        },
        "href": "/manager/team-assessment"
      },
      {
        "label": {
          "th": "ไป Team Competency",
          "en": "Go to Team Competency"
        },
        "href": "/manager/team-competency"
      }
    ],
    "tags": [
      "points",
      "badges"
    ]
  },
  "manager-points-badges-point-transaction-history": {
    "id": "manager-points-badges-point-transaction-history",
    "role": "manager",
    "path": "/manager/points-badges/point-transaction-history",
    "title": {
      "th": "ประวัติคะแนน",
      "en": "Point Transaction History"
    },
    "description": {
      "th": "หน้าประวัติคะแนนส่วนตัวของ Manager ใช้ดูข้อมูลของตนเอง ทำงานที่ได้รับมอบหมาย และเชื่อมต่อไปยังหน้าที่เกี่ยวข้อง",
      "en": "Point Transaction History personal page for managers to review their own work, tasks, and related information."
    },
    "kpis": [
      {
        "label": {
          "th": "Available Points",
          "en": "Available Points"
        },
        "value": "2,450",
        "trend": "+180"
      },
      {
        "label": {
          "th": "Used Points",
          "en": "Used Points"
        },
        "value": "800",
        "trend": "Redeemed"
      },
      {
        "label": {
          "th": "Expiring Points",
          "en": "Expiring Points"
        },
        "value": "120",
        "trend": "30 days"
      },
      {
        "label": {
          "th": "Badges",
          "en": "Badges"
        },
        "value": "9",
        "trend": "+1"
      }
    ],
    "sections": [
      {
        "title": {
          "th": "ภาพรวมหน้า",
          "en": "Page Overview"
        },
        "body": {
          "th": "หน้านี้ออกแบบเป็น card-based layout ตามโครง prototype ใช้สำหรับดูข้อมูลคะแนน, เหรียญตรา พร้อมปุ่มเชื่อมต่อไปยังขั้นตอนถัดไป",
          "en": "This page uses the card-based prototype layout to show points, badges information and continue to the next workflow."
        },
        "items": [
          {
            "th": "แสดง KPI cards ด้านบนเพื่อสรุปสถานะสำคัญ",
            "en": "Top KPI cards summarize important status values."
          },
          {
            "th": "ใช้ตารางหรือการ์ดรายการสำหรับข้อมูลหลัก",
            "en": "Tables or list cards display the main records."
          },
          {
            "th": "มีปุ่ม Action เพื่อกดไปหน้าถัดไปใน Demo",
            "en": "Action buttons navigate to related demo pages."
          }
        ]
      },
      {
        "title": {
          "th": "ข้อมูลตัวอย่างสำหรับ Demo",
          "en": "Demo Data"
        },
        "body": {
          "th": "ข้อมูลทั้งหมดเป็น mock data เพื่อใช้ทดสอบ flow ก่อนเชื่อมต่อ backend จริง",
          "en": "All information is mock data for testing the workflow before backend integration."
        },
        "items": [
          {
            "th": "รองรับภาษาไทยและอังกฤษผ่านปุ่มใน Topbar",
            "en": "Thai and English are supported from the Topbar toggle."
          },
          {
            "th": "รองรับธีมสว่างและมืดผ่าน Theme Toggle",
            "en": "Light and dark themes are supported from the Theme Toggle."
          },
          {
            "th": "Sidebar และปุ่มในหน้าเชื่อมต่อ route จริงทุกหน้า",
            "en": "Sidebar and page buttons connect to real demo routes."
          }
        ]
      }
    ],
    "rows": [
      {
        "name": "Create Impact",
        "status": "Active",
        "owner": "System",
        "progress": "Ready"
      },
      {
        "name": "Adaptive Learning",
        "status": "Pending",
        "owner": "AI",
        "progress": "In review"
      },
      {
        "name": "Reward Pickup",
        "status": "Completed",
        "owner": "Admin",
        "progress": "Closed"
      }
    ],
    "actions": [
      {
        "label": {
          "th": "กลับ Dashboard",
          "en": "Back to Dashboard"
        },
        "href": "/manager/dashboard"
      },
      {
        "label": {
          "th": "ไป Team Assessment",
          "en": "Go to Team Assessment"
        },
        "href": "/manager/team-assessment"
      },
      {
        "label": {
          "th": "ไป Team Competency",
          "en": "Go to Team Competency"
        },
        "href": "/manager/team-competency"
      }
    ],
    "tags": [
      "points",
      "badges"
    ]
  },
  "manager-points-badges-badge-detail": {
    "id": "manager-points-badges-badge-detail",
    "role": "manager",
    "path": "/manager/points-badges/badge-detail",
    "title": {
      "th": "รายละเอียดเหรียญตรา",
      "en": "Badge Detail"
    },
    "description": {
      "th": "หน้ารายละเอียดเหรียญตราส่วนตัวของ Manager ใช้ดูข้อมูลของตนเอง ทำงานที่ได้รับมอบหมาย และเชื่อมต่อไปยังหน้าที่เกี่ยวข้อง",
      "en": "Badge Detail personal page for managers to review their own work, tasks, and related information."
    },
    "kpis": [
      {
        "label": {
          "th": "Available Points",
          "en": "Available Points"
        },
        "value": "2,450",
        "trend": "+180"
      },
      {
        "label": {
          "th": "Used Points",
          "en": "Used Points"
        },
        "value": "800",
        "trend": "Redeemed"
      },
      {
        "label": {
          "th": "Expiring Points",
          "en": "Expiring Points"
        },
        "value": "120",
        "trend": "30 days"
      },
      {
        "label": {
          "th": "Badges",
          "en": "Badges"
        },
        "value": "9",
        "trend": "+1"
      }
    ],
    "sections": [
      {
        "title": {
          "th": "ภาพรวมหน้า",
          "en": "Page Overview"
        },
        "body": {
          "th": "หน้านี้ออกแบบเป็น card-based layout ตามโครง prototype ใช้สำหรับดูข้อมูลคะแนน, เหรียญตรา พร้อมปุ่มเชื่อมต่อไปยังขั้นตอนถัดไป",
          "en": "This page uses the card-based prototype layout to show points, badges information and continue to the next workflow."
        },
        "items": [
          {
            "th": "แสดง KPI cards ด้านบนเพื่อสรุปสถานะสำคัญ",
            "en": "Top KPI cards summarize important status values."
          },
          {
            "th": "ใช้ตารางหรือการ์ดรายการสำหรับข้อมูลหลัก",
            "en": "Tables or list cards display the main records."
          },
          {
            "th": "มีปุ่ม Action เพื่อกดไปหน้าถัดไปใน Demo",
            "en": "Action buttons navigate to related demo pages."
          }
        ]
      },
      {
        "title": {
          "th": "ข้อมูลตัวอย่างสำหรับ Demo",
          "en": "Demo Data"
        },
        "body": {
          "th": "ข้อมูลทั้งหมดเป็น mock data เพื่อใช้ทดสอบ flow ก่อนเชื่อมต่อ backend จริง",
          "en": "All information is mock data for testing the workflow before backend integration."
        },
        "items": [
          {
            "th": "รองรับภาษาไทยและอังกฤษผ่านปุ่มใน Topbar",
            "en": "Thai and English are supported from the Topbar toggle."
          },
          {
            "th": "รองรับธีมสว่างและมืดผ่าน Theme Toggle",
            "en": "Light and dark themes are supported from the Theme Toggle."
          },
          {
            "th": "Sidebar และปุ่มในหน้าเชื่อมต่อ route จริงทุกหน้า",
            "en": "Sidebar and page buttons connect to real demo routes."
          }
        ]
      }
    ],
    "rows": [
      {
        "name": "Create Impact",
        "status": "Active",
        "owner": "System",
        "progress": "Ready"
      },
      {
        "name": "Adaptive Learning",
        "status": "Pending",
        "owner": "AI",
        "progress": "In review"
      },
      {
        "name": "Reward Pickup",
        "status": "Completed",
        "owner": "Admin",
        "progress": "Closed"
      }
    ],
    "actions": [
      {
        "label": {
          "th": "กลับ Dashboard",
          "en": "Back to Dashboard"
        },
        "href": "/manager/dashboard"
      },
      {
        "label": {
          "th": "ไป Team Assessment",
          "en": "Go to Team Assessment"
        },
        "href": "/manager/team-assessment"
      },
      {
        "label": {
          "th": "ไป Team Competency",
          "en": "Go to Team Competency"
        },
        "href": "/manager/team-competency"
      }
    ],
    "tags": [
      "points",
      "badges"
    ]
  },
  "manager-rewards": {
    "id": "manager-rewards",
    "role": "manager",
    "path": "/manager/rewards",
    "title": {
      "th": "รางวัล",
      "en": "Rewards"
    },
    "description": {
      "th": "หน้ารางวัลส่วนตัวของ Manager ใช้ดูข้อมูลของตนเอง ทำงานที่ได้รับมอบหมาย และเชื่อมต่อไปยังหน้าที่เกี่ยวข้อง",
      "en": "Rewards personal page for managers to review their own work, tasks, and related information."
    },
    "kpis": [
      {
        "label": {
          "th": "Reward Catalog",
          "en": "Reward Catalog"
        },
        "value": "24",
        "trend": "Items"
      },
      {
        "label": {
          "th": "Pending Approval",
          "en": "Pending Approval"
        },
        "value": "5",
        "trend": "Review"
      },
      {
        "label": {
          "th": "Pending Pickup",
          "en": "Pending Pickup"
        },
        "value": "3",
        "trend": "Ready"
      },
      {
        "label": {
          "th": "Claimed",
          "en": "Claimed"
        },
        "value": "18",
        "trend": "+4"
      }
    ],
    "sections": [
      {
        "title": {
          "th": "ภาพรวมหน้า",
          "en": "Page Overview"
        },
        "body": {
          "th": "หน้านี้ออกแบบเป็น card-based layout ตามโครง prototype ใช้สำหรับดูข้อมูลรางวัล พร้อมปุ่มเชื่อมต่อไปยังขั้นตอนถัดไป",
          "en": "This page uses the card-based prototype layout to show reward information and continue to the next workflow."
        },
        "items": [
          {
            "th": "แสดง KPI cards ด้านบนเพื่อสรุปสถานะสำคัญ",
            "en": "Top KPI cards summarize important status values."
          },
          {
            "th": "ใช้ตารางหรือการ์ดรายการสำหรับข้อมูลหลัก",
            "en": "Tables or list cards display the main records."
          },
          {
            "th": "มีปุ่ม Action เพื่อกดไปหน้าถัดไปใน Demo",
            "en": "Action buttons navigate to related demo pages."
          }
        ]
      },
      {
        "title": {
          "th": "ข้อมูลตัวอย่างสำหรับ Demo",
          "en": "Demo Data"
        },
        "body": {
          "th": "ข้อมูลทั้งหมดเป็น mock data เพื่อใช้ทดสอบ flow ก่อนเชื่อมต่อ backend จริง",
          "en": "All information is mock data for testing the workflow before backend integration."
        },
        "items": [
          {
            "th": "รองรับภาษาไทยและอังกฤษผ่านปุ่มใน Topbar",
            "en": "Thai and English are supported from the Topbar toggle."
          },
          {
            "th": "รองรับธีมสว่างและมืดผ่าน Theme Toggle",
            "en": "Light and dark themes are supported from the Theme Toggle."
          },
          {
            "th": "Sidebar และปุ่มในหน้าเชื่อมต่อ route จริงทุกหน้า",
            "en": "Sidebar and page buttons connect to real demo routes."
          }
        ]
      }
    ],
    "rows": [
      {
        "name": "1Moby T-Shirt",
        "status": "Pending Pickup",
        "owner": "Employee",
        "progress": "800 pts"
      },
      {
        "name": "Coffee Voucher",
        "status": "Available",
        "owner": "Catalog",
        "progress": "300 pts"
      },
      {
        "name": "Learning Gift Set",
        "status": "Pending Approval",
        "owner": "Admin",
        "progress": "1,200 pts"
      }
    ],
    "actions": [
      {
        "label": {
          "th": "กลับ Dashboard",
          "en": "Back to Dashboard"
        },
        "href": "/manager/dashboard"
      },
      {
        "label": {
          "th": "ไป Team Assessment",
          "en": "Go to Team Assessment"
        },
        "href": "/manager/team-assessment"
      },
      {
        "label": {
          "th": "ไป Team Competency",
          "en": "Go to Team Competency"
        },
        "href": "/manager/team-competency"
      }
    ],
    "tags": [
      "reward"
    ]
  },
  "manager-rewards-reward-detail": {
    "id": "manager-rewards-reward-detail",
    "role": "manager",
    "path": "/manager/rewards/reward-detail",
    "title": {
      "th": "รายละเอียดรางวัล",
      "en": "Reward Detail"
    },
    "description": {
      "th": "หน้ารายละเอียดรางวัลส่วนตัวของ Manager ใช้ดูข้อมูลของตนเอง ทำงานที่ได้รับมอบหมาย และเชื่อมต่อไปยังหน้าที่เกี่ยวข้อง",
      "en": "Reward Detail personal page for managers to review their own work, tasks, and related information."
    },
    "kpis": [
      {
        "label": {
          "th": "Reward Catalog",
          "en": "Reward Catalog"
        },
        "value": "24",
        "trend": "Items"
      },
      {
        "label": {
          "th": "Pending Approval",
          "en": "Pending Approval"
        },
        "value": "5",
        "trend": "Review"
      },
      {
        "label": {
          "th": "Pending Pickup",
          "en": "Pending Pickup"
        },
        "value": "3",
        "trend": "Ready"
      },
      {
        "label": {
          "th": "Claimed",
          "en": "Claimed"
        },
        "value": "18",
        "trend": "+4"
      }
    ],
    "sections": [
      {
        "title": {
          "th": "ภาพรวมหน้า",
          "en": "Page Overview"
        },
        "body": {
          "th": "หน้านี้ออกแบบเป็น card-based layout ตามโครง prototype ใช้สำหรับดูข้อมูลรางวัล พร้อมปุ่มเชื่อมต่อไปยังขั้นตอนถัดไป",
          "en": "This page uses the card-based prototype layout to show reward information and continue to the next workflow."
        },
        "items": [
          {
            "th": "แสดง KPI cards ด้านบนเพื่อสรุปสถานะสำคัญ",
            "en": "Top KPI cards summarize important status values."
          },
          {
            "th": "ใช้ตารางหรือการ์ดรายการสำหรับข้อมูลหลัก",
            "en": "Tables or list cards display the main records."
          },
          {
            "th": "มีปุ่ม Action เพื่อกดไปหน้าถัดไปใน Demo",
            "en": "Action buttons navigate to related demo pages."
          }
        ]
      },
      {
        "title": {
          "th": "ข้อมูลตัวอย่างสำหรับ Demo",
          "en": "Demo Data"
        },
        "body": {
          "th": "ข้อมูลทั้งหมดเป็น mock data เพื่อใช้ทดสอบ flow ก่อนเชื่อมต่อ backend จริง",
          "en": "All information is mock data for testing the workflow before backend integration."
        },
        "items": [
          {
            "th": "รองรับภาษาไทยและอังกฤษผ่านปุ่มใน Topbar",
            "en": "Thai and English are supported from the Topbar toggle."
          },
          {
            "th": "รองรับธีมสว่างและมืดผ่าน Theme Toggle",
            "en": "Light and dark themes are supported from the Theme Toggle."
          },
          {
            "th": "Sidebar และปุ่มในหน้าเชื่อมต่อ route จริงทุกหน้า",
            "en": "Sidebar and page buttons connect to real demo routes."
          }
        ]
      }
    ],
    "rows": [
      {
        "name": "1Moby T-Shirt",
        "status": "Pending Pickup",
        "owner": "Employee",
        "progress": "800 pts"
      },
      {
        "name": "Coffee Voucher",
        "status": "Available",
        "owner": "Catalog",
        "progress": "300 pts"
      },
      {
        "name": "Learning Gift Set",
        "status": "Pending Approval",
        "owner": "Admin",
        "progress": "1,200 pts"
      }
    ],
    "actions": [
      {
        "label": {
          "th": "กลับ Dashboard",
          "en": "Back to Dashboard"
        },
        "href": "/manager/dashboard"
      },
      {
        "label": {
          "th": "ไป Team Assessment",
          "en": "Go to Team Assessment"
        },
        "href": "/manager/team-assessment"
      },
      {
        "label": {
          "th": "ไป Team Competency",
          "en": "Go to Team Competency"
        },
        "href": "/manager/team-competency"
      }
    ],
    "tags": [
      "reward"
    ]
  },
  "manager-rewards-redeem-confirmation": {
    "id": "manager-rewards-redeem-confirmation",
    "role": "manager",
    "path": "/manager/rewards/redeem-confirmation",
    "title": {
      "th": "ยืนยันการแลกรางวัล",
      "en": "Redeem Confirmation"
    },
    "description": {
      "th": "หน้ายืนยันการแลกรางวัลส่วนตัวของ Manager ใช้ดูข้อมูลของตนเอง ทำงานที่ได้รับมอบหมาย และเชื่อมต่อไปยังหน้าที่เกี่ยวข้อง",
      "en": "Redeem Confirmation personal page for managers to review their own work, tasks, and related information."
    },
    "kpis": [
      {
        "label": {
          "th": "Reward Catalog",
          "en": "Reward Catalog"
        },
        "value": "24",
        "trend": "Items"
      },
      {
        "label": {
          "th": "Pending Approval",
          "en": "Pending Approval"
        },
        "value": "5",
        "trend": "Review"
      },
      {
        "label": {
          "th": "Pending Pickup",
          "en": "Pending Pickup"
        },
        "value": "3",
        "trend": "Ready"
      },
      {
        "label": {
          "th": "Claimed",
          "en": "Claimed"
        },
        "value": "18",
        "trend": "+4"
      }
    ],
    "sections": [
      {
        "title": {
          "th": "ภาพรวมหน้า",
          "en": "Page Overview"
        },
        "body": {
          "th": "หน้านี้ออกแบบเป็น card-based layout ตามโครง prototype ใช้สำหรับดูข้อมูลรางวัล พร้อมปุ่มเชื่อมต่อไปยังขั้นตอนถัดไป",
          "en": "This page uses the card-based prototype layout to show reward information and continue to the next workflow."
        },
        "items": [
          {
            "th": "แสดง KPI cards ด้านบนเพื่อสรุปสถานะสำคัญ",
            "en": "Top KPI cards summarize important status values."
          },
          {
            "th": "ใช้ตารางหรือการ์ดรายการสำหรับข้อมูลหลัก",
            "en": "Tables or list cards display the main records."
          },
          {
            "th": "มีปุ่ม Action เพื่อกดไปหน้าถัดไปใน Demo",
            "en": "Action buttons navigate to related demo pages."
          }
        ]
      },
      {
        "title": {
          "th": "ข้อมูลตัวอย่างสำหรับ Demo",
          "en": "Demo Data"
        },
        "body": {
          "th": "ข้อมูลทั้งหมดเป็น mock data เพื่อใช้ทดสอบ flow ก่อนเชื่อมต่อ backend จริง",
          "en": "All information is mock data for testing the workflow before backend integration."
        },
        "items": [
          {
            "th": "รองรับภาษาไทยและอังกฤษผ่านปุ่มใน Topbar",
            "en": "Thai and English are supported from the Topbar toggle."
          },
          {
            "th": "รองรับธีมสว่างและมืดผ่าน Theme Toggle",
            "en": "Light and dark themes are supported from the Theme Toggle."
          },
          {
            "th": "Sidebar และปุ่มในหน้าเชื่อมต่อ route จริงทุกหน้า",
            "en": "Sidebar and page buttons connect to real demo routes."
          }
        ]
      }
    ],
    "rows": [
      {
        "name": "1Moby T-Shirt",
        "status": "Pending Pickup",
        "owner": "Employee",
        "progress": "800 pts"
      },
      {
        "name": "Coffee Voucher",
        "status": "Available",
        "owner": "Catalog",
        "progress": "300 pts"
      },
      {
        "name": "Learning Gift Set",
        "status": "Pending Approval",
        "owner": "Admin",
        "progress": "1,200 pts"
      }
    ],
    "actions": [
      {
        "label": {
          "th": "กลับ Dashboard",
          "en": "Back to Dashboard"
        },
        "href": "/manager/dashboard"
      },
      {
        "label": {
          "th": "ไป Team Assessment",
          "en": "Go to Team Assessment"
        },
        "href": "/manager/team-assessment"
      },
      {
        "label": {
          "th": "ไป Team Competency",
          "en": "Go to Team Competency"
        },
        "href": "/manager/team-competency"
      }
    ],
    "tags": [
      "reward"
    ]
  },
  "manager-rewards-pending-pickup": {
    "id": "manager-rewards-pending-pickup",
    "role": "manager",
    "path": "/manager/rewards/pending-pickup",
    "title": {
      "th": "รอรับรางวัล",
      "en": "Pending Pickup"
    },
    "description": {
      "th": "หน้ารอรับรางวัลส่วนตัวของ Manager ใช้ดูข้อมูลของตนเอง ทำงานที่ได้รับมอบหมาย และเชื่อมต่อไปยังหน้าที่เกี่ยวข้อง",
      "en": "Pending Pickup personal page for managers to review their own work, tasks, and related information."
    },
    "kpis": [
      {
        "label": {
          "th": "Reward Catalog",
          "en": "Reward Catalog"
        },
        "value": "24",
        "trend": "Items"
      },
      {
        "label": {
          "th": "Pending Approval",
          "en": "Pending Approval"
        },
        "value": "5",
        "trend": "Review"
      },
      {
        "label": {
          "th": "Pending Pickup",
          "en": "Pending Pickup"
        },
        "value": "3",
        "trend": "Ready"
      },
      {
        "label": {
          "th": "Claimed",
          "en": "Claimed"
        },
        "value": "18",
        "trend": "+4"
      }
    ],
    "sections": [
      {
        "title": {
          "th": "ภาพรวมหน้า",
          "en": "Page Overview"
        },
        "body": {
          "th": "หน้านี้ออกแบบเป็น card-based layout ตามโครง prototype ใช้สำหรับดูข้อมูลรางวัล พร้อมปุ่มเชื่อมต่อไปยังขั้นตอนถัดไป",
          "en": "This page uses the card-based prototype layout to show reward information and continue to the next workflow."
        },
        "items": [
          {
            "th": "แสดง KPI cards ด้านบนเพื่อสรุปสถานะสำคัญ",
            "en": "Top KPI cards summarize important status values."
          },
          {
            "th": "ใช้ตารางหรือการ์ดรายการสำหรับข้อมูลหลัก",
            "en": "Tables or list cards display the main records."
          },
          {
            "th": "มีปุ่ม Action เพื่อกดไปหน้าถัดไปใน Demo",
            "en": "Action buttons navigate to related demo pages."
          }
        ]
      },
      {
        "title": {
          "th": "ข้อมูลตัวอย่างสำหรับ Demo",
          "en": "Demo Data"
        },
        "body": {
          "th": "ข้อมูลทั้งหมดเป็น mock data เพื่อใช้ทดสอบ flow ก่อนเชื่อมต่อ backend จริง",
          "en": "All information is mock data for testing the workflow before backend integration."
        },
        "items": [
          {
            "th": "รองรับภาษาไทยและอังกฤษผ่านปุ่มใน Topbar",
            "en": "Thai and English are supported from the Topbar toggle."
          },
          {
            "th": "รองรับธีมสว่างและมืดผ่าน Theme Toggle",
            "en": "Light and dark themes are supported from the Theme Toggle."
          },
          {
            "th": "Sidebar และปุ่มในหน้าเชื่อมต่อ route จริงทุกหน้า",
            "en": "Sidebar and page buttons connect to real demo routes."
          }
        ]
      }
    ],
    "rows": [
      {
        "name": "1Moby T-Shirt",
        "status": "Pending Pickup",
        "owner": "Employee",
        "progress": "800 pts"
      },
      {
        "name": "Coffee Voucher",
        "status": "Available",
        "owner": "Catalog",
        "progress": "300 pts"
      },
      {
        "name": "Learning Gift Set",
        "status": "Pending Approval",
        "owner": "Admin",
        "progress": "1,200 pts"
      }
    ],
    "actions": [
      {
        "label": {
          "th": "กลับ Dashboard",
          "en": "Back to Dashboard"
        },
        "href": "/manager/dashboard"
      },
      {
        "label": {
          "th": "ไป Team Assessment",
          "en": "Go to Team Assessment"
        },
        "href": "/manager/team-assessment"
      },
      {
        "label": {
          "th": "ไป Team Competency",
          "en": "Go to Team Competency"
        },
        "href": "/manager/team-competency"
      }
    ],
    "tags": [
      "reward"
    ]
  },
  "manager-rewards-reward-history": {
    "id": "manager-rewards-reward-history",
    "role": "manager",
    "path": "/manager/rewards/reward-history",
    "title": {
      "th": "ประวัติการแลกรางวัล",
      "en": "Reward History"
    },
    "description": {
      "th": "หน้าประวัติการแลกรางวัลส่วนตัวของ Manager ใช้ดูข้อมูลของตนเอง ทำงานที่ได้รับมอบหมาย และเชื่อมต่อไปยังหน้าที่เกี่ยวข้อง",
      "en": "Reward History personal page for managers to review their own work, tasks, and related information."
    },
    "kpis": [
      {
        "label": {
          "th": "Reward Catalog",
          "en": "Reward Catalog"
        },
        "value": "24",
        "trend": "Items"
      },
      {
        "label": {
          "th": "Pending Approval",
          "en": "Pending Approval"
        },
        "value": "5",
        "trend": "Review"
      },
      {
        "label": {
          "th": "Pending Pickup",
          "en": "Pending Pickup"
        },
        "value": "3",
        "trend": "Ready"
      },
      {
        "label": {
          "th": "Claimed",
          "en": "Claimed"
        },
        "value": "18",
        "trend": "+4"
      }
    ],
    "sections": [
      {
        "title": {
          "th": "ภาพรวมหน้า",
          "en": "Page Overview"
        },
        "body": {
          "th": "หน้านี้ออกแบบเป็น card-based layout ตามโครง prototype ใช้สำหรับดูข้อมูลรางวัล พร้อมปุ่มเชื่อมต่อไปยังขั้นตอนถัดไป",
          "en": "This page uses the card-based prototype layout to show reward information and continue to the next workflow."
        },
        "items": [
          {
            "th": "แสดง KPI cards ด้านบนเพื่อสรุปสถานะสำคัญ",
            "en": "Top KPI cards summarize important status values."
          },
          {
            "th": "ใช้ตารางหรือการ์ดรายการสำหรับข้อมูลหลัก",
            "en": "Tables or list cards display the main records."
          },
          {
            "th": "มีปุ่ม Action เพื่อกดไปหน้าถัดไปใน Demo",
            "en": "Action buttons navigate to related demo pages."
          }
        ]
      },
      {
        "title": {
          "th": "ข้อมูลตัวอย่างสำหรับ Demo",
          "en": "Demo Data"
        },
        "body": {
          "th": "ข้อมูลทั้งหมดเป็น mock data เพื่อใช้ทดสอบ flow ก่อนเชื่อมต่อ backend จริง",
          "en": "All information is mock data for testing the workflow before backend integration."
        },
        "items": [
          {
            "th": "รองรับภาษาไทยและอังกฤษผ่านปุ่มใน Topbar",
            "en": "Thai and English are supported from the Topbar toggle."
          },
          {
            "th": "รองรับธีมสว่างและมืดผ่าน Theme Toggle",
            "en": "Light and dark themes are supported from the Theme Toggle."
          },
          {
            "th": "Sidebar และปุ่มในหน้าเชื่อมต่อ route จริงทุกหน้า",
            "en": "Sidebar and page buttons connect to real demo routes."
          }
        ]
      }
    ],
    "rows": [
      {
        "name": "1Moby T-Shirt",
        "status": "Pending Pickup",
        "owner": "Employee",
        "progress": "800 pts"
      },
      {
        "name": "Coffee Voucher",
        "status": "Available",
        "owner": "Catalog",
        "progress": "300 pts"
      },
      {
        "name": "Learning Gift Set",
        "status": "Pending Approval",
        "owner": "Admin",
        "progress": "1,200 pts"
      }
    ],
    "actions": [
      {
        "label": {
          "th": "กลับ Dashboard",
          "en": "Back to Dashboard"
        },
        "href": "/manager/dashboard"
      },
      {
        "label": {
          "th": "ไป Team Assessment",
          "en": "Go to Team Assessment"
        },
        "href": "/manager/team-assessment"
      },
      {
        "label": {
          "th": "ไป Team Competency",
          "en": "Go to Team Competency"
        },
        "href": "/manager/team-competency"
      }
    ],
    "tags": [
      "reward"
    ]
  },
  "manager-notifications": {
    "id": "manager-notifications",
    "role": "manager",
    "path": "/manager/notifications",
    "title": {
      "th": "การแจ้งเตือน",
      "en": "Notifications"
    },
    "description": {
      "th": "หน้าการแจ้งเตือนส่วนตัวของ Manager ใช้ดูข้อมูลของตนเอง ทำงานที่ได้รับมอบหมาย และเชื่อมต่อไปยังหน้าที่เกี่ยวข้อง",
      "en": "Notifications personal page for managers to review their own work, tasks, and related information."
    },
    "kpis": [
      {
        "label": {
          "th": "Unread",
          "en": "Unread"
        },
        "value": "7",
        "trend": "New"
      },
      {
        "label": {
          "th": "Assessment",
          "en": "Assessment"
        },
        "value": "2",
        "trend": "Due"
      },
      {
        "label": {
          "th": "Learning",
          "en": "Learning"
        },
        "value": "4",
        "trend": "Updates"
      },
      {
        "label": {
          "th": "Reward",
          "en": "Reward"
        },
        "value": "1",
        "trend": "Pickup"
      }
    ],
    "sections": [
      {
        "title": {
          "th": "ภาพรวมหน้า",
          "en": "Page Overview"
        },
        "body": {
          "th": "หน้านี้ออกแบบเป็น card-based layout ตามโครง prototype ใช้สำหรับดูข้อมูลแจ้งเตือน พร้อมปุ่มเชื่อมต่อไปยังขั้นตอนถัดไป",
          "en": "This page uses the card-based prototype layout to show notification information and continue to the next workflow."
        },
        "items": [
          {
            "th": "แสดง KPI cards ด้านบนเพื่อสรุปสถานะสำคัญ",
            "en": "Top KPI cards summarize important status values."
          },
          {
            "th": "ใช้ตารางหรือการ์ดรายการสำหรับข้อมูลหลัก",
            "en": "Tables or list cards display the main records."
          },
          {
            "th": "มีปุ่ม Action เพื่อกดไปหน้าถัดไปใน Demo",
            "en": "Action buttons navigate to related demo pages."
          }
        ]
      },
      {
        "title": {
          "th": "ข้อมูลตัวอย่างสำหรับ Demo",
          "en": "Demo Data"
        },
        "body": {
          "th": "ข้อมูลทั้งหมดเป็น mock data เพื่อใช้ทดสอบ flow ก่อนเชื่อมต่อ backend จริง",
          "en": "All information is mock data for testing the workflow before backend integration."
        },
        "items": [
          {
            "th": "รองรับภาษาไทยและอังกฤษผ่านปุ่มใน Topbar",
            "en": "Thai and English are supported from the Topbar toggle."
          },
          {
            "th": "รองรับธีมสว่างและมืดผ่าน Theme Toggle",
            "en": "Light and dark themes are supported from the Theme Toggle."
          },
          {
            "th": "Sidebar และปุ่มในหน้าเชื่อมต่อ route จริงทุกหน้า",
            "en": "Sidebar and page buttons connect to real demo routes."
          }
        ]
      }
    ],
    "rows": [
      {
        "name": "Create Impact",
        "status": "Active",
        "owner": "System",
        "progress": "Ready"
      },
      {
        "name": "Adaptive Learning",
        "status": "Pending",
        "owner": "AI",
        "progress": "In review"
      },
      {
        "name": "Reward Pickup",
        "status": "Completed",
        "owner": "Admin",
        "progress": "Closed"
      }
    ],
    "actions": [
      {
        "label": {
          "th": "กลับ Dashboard",
          "en": "Back to Dashboard"
        },
        "href": "/manager/dashboard"
      },
      {
        "label": {
          "th": "ไป Team Assessment",
          "en": "Go to Team Assessment"
        },
        "href": "/manager/team-assessment"
      },
      {
        "label": {
          "th": "ไป Team Competency",
          "en": "Go to Team Competency"
        },
        "href": "/manager/team-competency"
      }
    ],
    "tags": [
      "notification"
    ]
  },
  "manager-notifications-notification-detail": {
    "id": "manager-notifications-notification-detail",
    "role": "manager",
    "path": "/manager/notifications/notification-detail",
    "title": {
      "th": "รายละเอียดแจ้งเตือน",
      "en": "Notification Detail"
    },
    "description": {
      "th": "หน้ารายละเอียดแจ้งเตือนส่วนตัวของ Manager ใช้ดูข้อมูลของตนเอง ทำงานที่ได้รับมอบหมาย และเชื่อมต่อไปยังหน้าที่เกี่ยวข้อง",
      "en": "Notification Detail personal page for managers to review their own work, tasks, and related information."
    },
    "kpis": [
      {
        "label": {
          "th": "Unread",
          "en": "Unread"
        },
        "value": "7",
        "trend": "New"
      },
      {
        "label": {
          "th": "Assessment",
          "en": "Assessment"
        },
        "value": "2",
        "trend": "Due"
      },
      {
        "label": {
          "th": "Learning",
          "en": "Learning"
        },
        "value": "4",
        "trend": "Updates"
      },
      {
        "label": {
          "th": "Reward",
          "en": "Reward"
        },
        "value": "1",
        "trend": "Pickup"
      }
    ],
    "sections": [
      {
        "title": {
          "th": "ภาพรวมหน้า",
          "en": "Page Overview"
        },
        "body": {
          "th": "หน้านี้ออกแบบเป็น card-based layout ตามโครง prototype ใช้สำหรับดูข้อมูลแจ้งเตือน พร้อมปุ่มเชื่อมต่อไปยังขั้นตอนถัดไป",
          "en": "This page uses the card-based prototype layout to show notification information and continue to the next workflow."
        },
        "items": [
          {
            "th": "แสดง KPI cards ด้านบนเพื่อสรุปสถานะสำคัญ",
            "en": "Top KPI cards summarize important status values."
          },
          {
            "th": "ใช้ตารางหรือการ์ดรายการสำหรับข้อมูลหลัก",
            "en": "Tables or list cards display the main records."
          },
          {
            "th": "มีปุ่ม Action เพื่อกดไปหน้าถัดไปใน Demo",
            "en": "Action buttons navigate to related demo pages."
          }
        ]
      },
      {
        "title": {
          "th": "ข้อมูลตัวอย่างสำหรับ Demo",
          "en": "Demo Data"
        },
        "body": {
          "th": "ข้อมูลทั้งหมดเป็น mock data เพื่อใช้ทดสอบ flow ก่อนเชื่อมต่อ backend จริง",
          "en": "All information is mock data for testing the workflow before backend integration."
        },
        "items": [
          {
            "th": "รองรับภาษาไทยและอังกฤษผ่านปุ่มใน Topbar",
            "en": "Thai and English are supported from the Topbar toggle."
          },
          {
            "th": "รองรับธีมสว่างและมืดผ่าน Theme Toggle",
            "en": "Light and dark themes are supported from the Theme Toggle."
          },
          {
            "th": "Sidebar และปุ่มในหน้าเชื่อมต่อ route จริงทุกหน้า",
            "en": "Sidebar and page buttons connect to real demo routes."
          }
        ]
      }
    ],
    "rows": [
      {
        "name": "Create Impact",
        "status": "Active",
        "owner": "System",
        "progress": "Ready"
      },
      {
        "name": "Adaptive Learning",
        "status": "Pending",
        "owner": "AI",
        "progress": "In review"
      },
      {
        "name": "Reward Pickup",
        "status": "Completed",
        "owner": "Admin",
        "progress": "Closed"
      }
    ],
    "actions": [
      {
        "label": {
          "th": "กลับ Dashboard",
          "en": "Back to Dashboard"
        },
        "href": "/manager/dashboard"
      },
      {
        "label": {
          "th": "ไป Team Assessment",
          "en": "Go to Team Assessment"
        },
        "href": "/manager/team-assessment"
      },
      {
        "label": {
          "th": "ไป Team Competency",
          "en": "Go to Team Competency"
        },
        "href": "/manager/team-competency"
      }
    ],
    "tags": [
      "notification"
    ]
  },
  "manager-team-assessment": {
    "id": "manager-team-assessment",
    "role": "manager",
    "path": "/manager/team-assessment",
    "title": {
      "th": "การประเมินทีม",
      "en": "Team Assessment"
    },
    "description": {
      "th": "หน้าการประเมินทีมสำหรับ Manager ใช้ติดตามข้อมูลของทีม วิเคราะห์สถานะ และกดเข้าสู่รายละเอียดรายบุคคล โดย Admin เป็นผู้ assign เฉพาะ Assessment",
      "en": "Team Assessment page for managers to monitor team status, review insights, and navigate to individual details. Assessment assignment is controlled by Admin."
    },
    "kpis": [
      {
        "label": {
          "th": "รอบปัจจุบัน",
          "en": "Active Cycle"
        },
        "value": "Q2/2026",
        "trend": "Active"
      },
      {
        "label": {
          "th": "ทำเสร็จแล้ว",
          "en": "Completed"
        },
        "value": "18",
        "trend": "+4"
      },
      {
        "label": {
          "th": "รอดำเนินการ",
          "en": "Pending"
        },
        "value": "6",
        "trend": "Due soon"
      },
      {
        "label": {
          "th": "เกินกำหนด",
          "en": "Overdue"
        },
        "value": "2",
        "trend": "Alert"
      }
    ],
    "sections": [
      {
        "title": {
          "th": "ภาพรวมหน้า",
          "en": "Page Overview"
        },
        "body": {
          "th": "หน้านี้ออกแบบเป็น card-based layout ตามโครง prototype ใช้สำหรับดูข้อมูลการประเมิน, ทีม พร้อมปุ่มเชื่อมต่อไปยังขั้นตอนถัดไป",
          "en": "This page uses the card-based prototype layout to show assessment, team information and continue to the next workflow."
        },
        "items": [
          {
            "th": "แสดง KPI cards ด้านบนเพื่อสรุปสถานะสำคัญ",
            "en": "Top KPI cards summarize important status values."
          },
          {
            "th": "ใช้ตารางหรือการ์ดรายการสำหรับข้อมูลหลัก",
            "en": "Tables or list cards display the main records."
          },
          {
            "th": "มีปุ่ม Action เพื่อกดไปหน้าถัดไปใน Demo",
            "en": "Action buttons navigate to related demo pages."
          }
        ]
      },
      {
        "title": {
          "th": "ข้อมูลตัวอย่างสำหรับ Demo",
          "en": "Demo Data"
        },
        "body": {
          "th": "ข้อมูลทั้งหมดเป็น mock data เพื่อใช้ทดสอบ flow ก่อนเชื่อมต่อ backend จริง",
          "en": "All information is mock data for testing the workflow before backend integration."
        },
        "items": [
          {
            "th": "รองรับภาษาไทยและอังกฤษผ่านปุ่มใน Topbar",
            "en": "Thai and English are supported from the Topbar toggle."
          },
          {
            "th": "รองรับธีมสว่างและมืดผ่าน Theme Toggle",
            "en": "Light and dark themes are supported from the Theme Toggle."
          },
          {
            "th": "Sidebar และปุ่มในหน้าเชื่อมต่อ route จริงทุกหน้า",
            "en": "Sidebar and page buttons connect to real demo routes."
          }
        ]
      }
    ],
    "rows": [
      {
        "name": "Core Competency Assessment",
        "status": "In Progress",
        "owner": "Nattawan",
        "progress": "60%"
      },
      {
        "name": "Functional Skill Assessment",
        "status": "Pending",
        "owner": "Somchai",
        "progress": "0%"
      },
      {
        "name": "Manager Evaluation",
        "status": "Completed",
        "owner": "Manager",
        "progress": "100%"
      }
    ],
    "actions": [
      {
        "label": {
          "th": "ประเมินลูกทีม",
          "en": "Evaluate Employee"
        },
        "href": "/manager/team-assessment/evaluate-employee"
      },
      {
        "label": {
          "th": "ดูผลทีม",
          "en": "Team Result"
        },
        "href": "/manager/team-assessment/team-assessment-result"
      }
    ],
    "tags": [
      "assessment",
      "team"
    ]
  },
  "manager-team-assessment-evaluate-employee": {
    "id": "manager-team-assessment-evaluate-employee",
    "role": "manager",
    "path": "/manager/team-assessment/evaluate-employee",
    "title": {
      "th": "ประเมินลูกทีม",
      "en": "Evaluate Employee"
    },
    "description": {
      "th": "หน้าประเมินลูกทีมสำหรับ Manager ใช้ติดตามข้อมูลของทีม วิเคราะห์สถานะ และกดเข้าสู่รายละเอียดรายบุคคล โดย Admin เป็นผู้ assign เฉพาะ Assessment",
      "en": "Evaluate Employee page for managers to monitor team status, review insights, and navigate to individual details. Assessment assignment is controlled by Admin."
    },
    "kpis": [
      {
        "label": {
          "th": "รอบปัจจุบัน",
          "en": "Active Cycle"
        },
        "value": "Q2/2026",
        "trend": "Active"
      },
      {
        "label": {
          "th": "ทำเสร็จแล้ว",
          "en": "Completed"
        },
        "value": "18",
        "trend": "+4"
      },
      {
        "label": {
          "th": "รอดำเนินการ",
          "en": "Pending"
        },
        "value": "6",
        "trend": "Due soon"
      },
      {
        "label": {
          "th": "เกินกำหนด",
          "en": "Overdue"
        },
        "value": "2",
        "trend": "Alert"
      }
    ],
    "sections": [
      {
        "title": {
          "th": "ภาพรวมหน้า",
          "en": "Page Overview"
        },
        "body": {
          "th": "หน้านี้ออกแบบเป็น card-based layout ตามโครง prototype ใช้สำหรับดูข้อมูลการประเมิน, ทีม พร้อมปุ่มเชื่อมต่อไปยังขั้นตอนถัดไป",
          "en": "This page uses the card-based prototype layout to show assessment, team information and continue to the next workflow."
        },
        "items": [
          {
            "th": "แสดง KPI cards ด้านบนเพื่อสรุปสถานะสำคัญ",
            "en": "Top KPI cards summarize important status values."
          },
          {
            "th": "ใช้ตารางหรือการ์ดรายการสำหรับข้อมูลหลัก",
            "en": "Tables or list cards display the main records."
          },
          {
            "th": "มีปุ่ม Action เพื่อกดไปหน้าถัดไปใน Demo",
            "en": "Action buttons navigate to related demo pages."
          }
        ]
      },
      {
        "title": {
          "th": "ข้อมูลตัวอย่างสำหรับ Demo",
          "en": "Demo Data"
        },
        "body": {
          "th": "ข้อมูลทั้งหมดเป็น mock data เพื่อใช้ทดสอบ flow ก่อนเชื่อมต่อ backend จริง",
          "en": "All information is mock data for testing the workflow before backend integration."
        },
        "items": [
          {
            "th": "รองรับภาษาไทยและอังกฤษผ่านปุ่มใน Topbar",
            "en": "Thai and English are supported from the Topbar toggle."
          },
          {
            "th": "รองรับธีมสว่างและมืดผ่าน Theme Toggle",
            "en": "Light and dark themes are supported from the Theme Toggle."
          },
          {
            "th": "Sidebar และปุ่มในหน้าเชื่อมต่อ route จริงทุกหน้า",
            "en": "Sidebar and page buttons connect to real demo routes."
          }
        ]
      }
    ],
    "rows": [
      {
        "name": "Core Competency Assessment",
        "status": "In Progress",
        "owner": "Nattawan",
        "progress": "60%"
      },
      {
        "name": "Functional Skill Assessment",
        "status": "Pending",
        "owner": "Somchai",
        "progress": "0%"
      },
      {
        "name": "Manager Evaluation",
        "status": "Completed",
        "owner": "Manager",
        "progress": "100%"
      }
    ],
    "actions": [
      {
        "label": {
          "th": "ประเมินลูกทีม",
          "en": "Evaluate Employee"
        },
        "href": "/manager/team-assessment/evaluate-employee"
      },
      {
        "label": {
          "th": "ดูผลทีม",
          "en": "Team Result"
        },
        "href": "/manager/team-assessment/team-assessment-result"
      }
    ],
    "tags": [
      "assessment",
      "team"
    ]
  },
  "manager-team-assessment-team-assessment-result": {
    "id": "manager-team-assessment-team-assessment-result",
    "role": "manager",
    "path": "/manager/team-assessment/team-assessment-result",
    "title": {
      "th": "ผลการประเมินทีม",
      "en": "Team Assessment Result"
    },
    "description": {
      "th": "หน้าผลการประเมินทีมสำหรับ Manager ใช้ติดตามข้อมูลของทีม วิเคราะห์สถานะ และกดเข้าสู่รายละเอียดรายบุคคล โดย Admin เป็นผู้ assign เฉพาะ Assessment",
      "en": "Team Assessment Result page for managers to monitor team status, review insights, and navigate to individual details. Assessment assignment is controlled by Admin."
    },
    "kpis": [
      {
        "label": {
          "th": "รอบปัจจุบัน",
          "en": "Active Cycle"
        },
        "value": "Q2/2026",
        "trend": "Active"
      },
      {
        "label": {
          "th": "ทำเสร็จแล้ว",
          "en": "Completed"
        },
        "value": "18",
        "trend": "+4"
      },
      {
        "label": {
          "th": "รอดำเนินการ",
          "en": "Pending"
        },
        "value": "6",
        "trend": "Due soon"
      },
      {
        "label": {
          "th": "เกินกำหนด",
          "en": "Overdue"
        },
        "value": "2",
        "trend": "Alert"
      }
    ],
    "sections": [
      {
        "title": {
          "th": "ภาพรวมหน้า",
          "en": "Page Overview"
        },
        "body": {
          "th": "หน้านี้ออกแบบเป็น card-based layout ตามโครง prototype ใช้สำหรับดูข้อมูลการประเมิน, ทีม พร้อมปุ่มเชื่อมต่อไปยังขั้นตอนถัดไป",
          "en": "This page uses the card-based prototype layout to show assessment, team information and continue to the next workflow."
        },
        "items": [
          {
            "th": "แสดง KPI cards ด้านบนเพื่อสรุปสถานะสำคัญ",
            "en": "Top KPI cards summarize important status values."
          },
          {
            "th": "ใช้ตารางหรือการ์ดรายการสำหรับข้อมูลหลัก",
            "en": "Tables or list cards display the main records."
          },
          {
            "th": "มีปุ่ม Action เพื่อกดไปหน้าถัดไปใน Demo",
            "en": "Action buttons navigate to related demo pages."
          }
        ]
      },
      {
        "title": {
          "th": "ข้อมูลตัวอย่างสำหรับ Demo",
          "en": "Demo Data"
        },
        "body": {
          "th": "ข้อมูลทั้งหมดเป็น mock data เพื่อใช้ทดสอบ flow ก่อนเชื่อมต่อ backend จริง",
          "en": "All information is mock data for testing the workflow before backend integration."
        },
        "items": [
          {
            "th": "รองรับภาษาไทยและอังกฤษผ่านปุ่มใน Topbar",
            "en": "Thai and English are supported from the Topbar toggle."
          },
          {
            "th": "รองรับธีมสว่างและมืดผ่าน Theme Toggle",
            "en": "Light and dark themes are supported from the Theme Toggle."
          },
          {
            "th": "Sidebar และปุ่มในหน้าเชื่อมต่อ route จริงทุกหน้า",
            "en": "Sidebar and page buttons connect to real demo routes."
          }
        ]
      }
    ],
    "rows": [
      {
        "name": "Core Competency Assessment",
        "status": "In Progress",
        "owner": "Nattawan",
        "progress": "60%"
      },
      {
        "name": "Functional Skill Assessment",
        "status": "Pending",
        "owner": "Somchai",
        "progress": "0%"
      },
      {
        "name": "Manager Evaluation",
        "status": "Completed",
        "owner": "Manager",
        "progress": "100%"
      }
    ],
    "actions": [
      {
        "label": {
          "th": "ประเมินลูกทีม",
          "en": "Evaluate Employee"
        },
        "href": "/manager/team-assessment/evaluate-employee"
      },
      {
        "label": {
          "th": "ดูผลทีม",
          "en": "Team Result"
        },
        "href": "/manager/team-assessment/team-assessment-result"
      }
    ],
    "tags": [
      "assessment",
      "team"
    ]
  },
  "manager-team-competency": {
    "id": "manager-team-competency",
    "role": "manager",
    "path": "/manager/team-competency",
    "title": {
      "th": "สมรรถนะทีม",
      "en": "Team Competency"
    },
    "description": {
      "th": "หน้าสมรรถนะทีมสำหรับ Manager ใช้ติดตามข้อมูลของทีม วิเคราะห์สถานะ และกดเข้าสู่รายละเอียดรายบุคคล",
      "en": "Team Competency page for managers to monitor team status, review insights, and navigate to individual details."
    },
    "kpis": [
      {
        "label": {
          "th": "Average Score",
          "en": "Average Score"
        },
        "value": "3.2",
        "trend": "/4"
      },
      {
        "label": {
          "th": "High Gap",
          "en": "High Gap"
        },
        "value": "2",
        "trend": "Priority"
      },
      {
        "label": {
          "th": "Strengths",
          "en": "Strengths"
        },
        "value": "4",
        "trend": "Top"
      },
      {
        "label": {
          "th": "AI Insights",
          "en": "AI Insights"
        },
        "value": "7",
        "trend": "Ready"
      }
    ],
    "sections": [
      {
        "title": {
          "th": "ภาพรวมหน้า",
          "en": "Page Overview"
        },
        "body": {
          "th": "หน้านี้ออกแบบเป็น card-based layout ตามโครง prototype ใช้สำหรับดูข้อมูลสมรรถนะ, ทีม พร้อมปุ่มเชื่อมต่อไปยังขั้นตอนถัดไป",
          "en": "This page uses the card-based prototype layout to show competency, team information and continue to the next workflow."
        },
        "items": [
          {
            "th": "แสดง KPI cards ด้านบนเพื่อสรุปสถานะสำคัญ",
            "en": "Top KPI cards summarize important status values."
          },
          {
            "th": "ใช้ตารางหรือการ์ดรายการสำหรับข้อมูลหลัก",
            "en": "Tables or list cards display the main records."
          },
          {
            "th": "มีปุ่ม Action เพื่อกดไปหน้าถัดไปใน Demo",
            "en": "Action buttons navigate to related demo pages."
          }
        ]
      },
      {
        "title": {
          "th": "ข้อมูลตัวอย่างสำหรับ Demo",
          "en": "Demo Data"
        },
        "body": {
          "th": "ข้อมูลทั้งหมดเป็น mock data เพื่อใช้ทดสอบ flow ก่อนเชื่อมต่อ backend จริง",
          "en": "All information is mock data for testing the workflow before backend integration."
        },
        "items": [
          {
            "th": "รองรับภาษาไทยและอังกฤษผ่านปุ่มใน Topbar",
            "en": "Thai and English are supported from the Topbar toggle."
          },
          {
            "th": "รองรับธีมสว่างและมืดผ่าน Theme Toggle",
            "en": "Light and dark themes are supported from the Theme Toggle."
          },
          {
            "th": "Sidebar และปุ่มในหน้าเชื่อมต่อ route จริงทุกหน้า",
            "en": "Sidebar and page buttons connect to real demo routes."
          }
        ]
      },
      {
        "title": {
          "th": "AI Recommendation Logic",
          "en": "AI Recommendation Logic"
        },
        "body": {
          "th": "หลัง Assessment ระบบจะคำนวณคะแนนและ Gap แล้วใช้ AI แนะนำ IDP และคอร์สที่เหมาะสม โดย Employee สามารถเลือกลงเรียนเองได้",
          "en": "After assessment, the system calculates scores and gaps, then uses AI to recommend suitable IDPs and courses. Employees can self-enroll."
        },
        "items": [
          {
            "th": "Competency Gap → AI Insight → Recommended IDP",
            "en": "Competency Gap → AI Insight → Recommended IDP"
          },
          {
            "th": "Competency-Course Mapping → AI Recommended Courses",
            "en": "Competency-Course Mapping → AI Recommended Courses"
          },
          {
            "th": "Employee Self-enrollment + Manager Tracking",
            "en": "Employee self-enrollment + manager tracking"
          }
        ]
      }
    ],
    "rows": [
      {
        "name": "Create Impact",
        "status": "Strength",
        "owner": "Core",
        "progress": "3.8/4"
      },
      {
        "name": "Take Ownership",
        "status": "Medium Gap",
        "owner": "Core",
        "progress": "2.7/4"
      },
      {
        "name": "Project Execution",
        "status": "High Gap",
        "owner": "Functional",
        "progress": "2.0/4"
      }
    ],
    "actions": [
      {
        "label": {
          "th": "ดู Heatmap",
          "en": "View Heatmap"
        },
        "href": "/manager/team-competency/heatmap"
      },
      {
        "label": {
          "th": "ดูสมาชิกทีม",
          "en": "View Team Members"
        },
        "href": "/manager/team-members"
      }
    ],
    "tags": [
      "competency",
      "team"
    ]
  },
  "manager-team-competency-heatmap": {
    "id": "manager-team-competency-heatmap",
    "role": "manager",
    "path": "/manager/team-competency/heatmap",
    "title": {
      "th": "แผนภาพสมรรถนะทีม",
      "en": "Team Competency Heatmap"
    },
    "description": {
      "th": "หน้าแผนภาพสมรรถนะทีมสำหรับ Manager ใช้ติดตามข้อมูลของทีม วิเคราะห์สถานะ และกดเข้าสู่รายละเอียดรายบุคคล",
      "en": "Team Competency Heatmap page for managers to monitor team status, review insights, and navigate to individual details."
    },
    "kpis": [
      {
        "label": {
          "th": "Average Score",
          "en": "Average Score"
        },
        "value": "3.2",
        "trend": "/4"
      },
      {
        "label": {
          "th": "High Gap",
          "en": "High Gap"
        },
        "value": "2",
        "trend": "Priority"
      },
      {
        "label": {
          "th": "Strengths",
          "en": "Strengths"
        },
        "value": "4",
        "trend": "Top"
      },
      {
        "label": {
          "th": "AI Insights",
          "en": "AI Insights"
        },
        "value": "7",
        "trend": "Ready"
      }
    ],
    "sections": [
      {
        "title": {
          "th": "ภาพรวมหน้า",
          "en": "Page Overview"
        },
        "body": {
          "th": "หน้านี้ออกแบบเป็น card-based layout ตามโครง prototype ใช้สำหรับดูข้อมูลสมรรถนะ, ทีม พร้อมปุ่มเชื่อมต่อไปยังขั้นตอนถัดไป",
          "en": "This page uses the card-based prototype layout to show competency, team information and continue to the next workflow."
        },
        "items": [
          {
            "th": "แสดง KPI cards ด้านบนเพื่อสรุปสถานะสำคัญ",
            "en": "Top KPI cards summarize important status values."
          },
          {
            "th": "ใช้ตารางหรือการ์ดรายการสำหรับข้อมูลหลัก",
            "en": "Tables or list cards display the main records."
          },
          {
            "th": "มีปุ่ม Action เพื่อกดไปหน้าถัดไปใน Demo",
            "en": "Action buttons navigate to related demo pages."
          }
        ]
      },
      {
        "title": {
          "th": "ข้อมูลตัวอย่างสำหรับ Demo",
          "en": "Demo Data"
        },
        "body": {
          "th": "ข้อมูลทั้งหมดเป็น mock data เพื่อใช้ทดสอบ flow ก่อนเชื่อมต่อ backend จริง",
          "en": "All information is mock data for testing the workflow before backend integration."
        },
        "items": [
          {
            "th": "รองรับภาษาไทยและอังกฤษผ่านปุ่มใน Topbar",
            "en": "Thai and English are supported from the Topbar toggle."
          },
          {
            "th": "รองรับธีมสว่างและมืดผ่าน Theme Toggle",
            "en": "Light and dark themes are supported from the Theme Toggle."
          },
          {
            "th": "Sidebar และปุ่มในหน้าเชื่อมต่อ route จริงทุกหน้า",
            "en": "Sidebar and page buttons connect to real demo routes."
          }
        ]
      },
      {
        "title": {
          "th": "AI Recommendation Logic",
          "en": "AI Recommendation Logic"
        },
        "body": {
          "th": "หลัง Assessment ระบบจะคำนวณคะแนนและ Gap แล้วใช้ AI แนะนำ IDP และคอร์สที่เหมาะสม โดย Employee สามารถเลือกลงเรียนเองได้",
          "en": "After assessment, the system calculates scores and gaps, then uses AI to recommend suitable IDPs and courses. Employees can self-enroll."
        },
        "items": [
          {
            "th": "Competency Gap → AI Insight → Recommended IDP",
            "en": "Competency Gap → AI Insight → Recommended IDP"
          },
          {
            "th": "Competency-Course Mapping → AI Recommended Courses",
            "en": "Competency-Course Mapping → AI Recommended Courses"
          },
          {
            "th": "Employee Self-enrollment + Manager Tracking",
            "en": "Employee self-enrollment + manager tracking"
          }
        ]
      }
    ],
    "rows": [
      {
        "name": "Create Impact",
        "status": "Strength",
        "owner": "Core",
        "progress": "3.8/4"
      },
      {
        "name": "Take Ownership",
        "status": "Medium Gap",
        "owner": "Core",
        "progress": "2.7/4"
      },
      {
        "name": "Project Execution",
        "status": "High Gap",
        "owner": "Functional",
        "progress": "2.0/4"
      }
    ],
    "actions": [
      {
        "label": {
          "th": "ดู Heatmap",
          "en": "View Heatmap"
        },
        "href": "/manager/team-competency/heatmap"
      },
      {
        "label": {
          "th": "ดูสมาชิกทีม",
          "en": "View Team Members"
        },
        "href": "/manager/team-members"
      }
    ],
    "tags": [
      "competency",
      "team"
    ]
  },
  "manager-team-members": {
    "id": "manager-team-members",
    "role": "manager",
    "path": "/manager/team-members",
    "title": {
      "th": "สมาชิกทีม",
      "en": "Team Members"
    },
    "description": {
      "th": "หน้าสมาชิกทีมสำหรับ Manager ใช้ติดตามข้อมูลของทีม วิเคราะห์สถานะ และกดเข้าสู่รายละเอียดรายบุคคล",
      "en": "Team Members page for managers to monitor team status, review insights, and navigate to individual details."
    },
    "kpis": [
      {
        "label": {
          "th": "Total Records",
          "en": "Total Records"
        },
        "value": "128",
        "trend": "+8"
      },
      {
        "label": {
          "th": "Active",
          "en": "Active"
        },
        "value": "94",
        "trend": "Good"
      },
      {
        "label": {
          "th": "Pending",
          "en": "Pending"
        },
        "value": "21",
        "trend": "Review"
      },
      {
        "label": {
          "th": "Completed",
          "en": "Completed"
        },
        "value": "86%",
        "trend": "+6%"
      }
    ],
    "sections": [
      {
        "title": {
          "th": "ภาพรวมหน้า",
          "en": "Page Overview"
        },
        "body": {
          "th": "หน้านี้ออกแบบเป็น card-based layout ตามโครง prototype ใช้สำหรับดูข้อมูลทีม พร้อมปุ่มเชื่อมต่อไปยังขั้นตอนถัดไป",
          "en": "This page uses the card-based prototype layout to show team information and continue to the next workflow."
        },
        "items": [
          {
            "th": "แสดง KPI cards ด้านบนเพื่อสรุปสถานะสำคัญ",
            "en": "Top KPI cards summarize important status values."
          },
          {
            "th": "ใช้ตารางหรือการ์ดรายการสำหรับข้อมูลหลัก",
            "en": "Tables or list cards display the main records."
          },
          {
            "th": "มีปุ่ม Action เพื่อกดไปหน้าถัดไปใน Demo",
            "en": "Action buttons navigate to related demo pages."
          }
        ]
      },
      {
        "title": {
          "th": "ข้อมูลตัวอย่างสำหรับ Demo",
          "en": "Demo Data"
        },
        "body": {
          "th": "ข้อมูลทั้งหมดเป็น mock data เพื่อใช้ทดสอบ flow ก่อนเชื่อมต่อ backend จริง",
          "en": "All information is mock data for testing the workflow before backend integration."
        },
        "items": [
          {
            "th": "รองรับภาษาไทยและอังกฤษผ่านปุ่มใน Topbar",
            "en": "Thai and English are supported from the Topbar toggle."
          },
          {
            "th": "รองรับธีมสว่างและมืดผ่าน Theme Toggle",
            "en": "Light and dark themes are supported from the Theme Toggle."
          },
          {
            "th": "Sidebar และปุ่มในหน้าเชื่อมต่อ route จริงทุกหน้า",
            "en": "Sidebar and page buttons connect to real demo routes."
          }
        ]
      }
    ],
    "rows": [
      {
        "name": "Create Impact",
        "status": "Active",
        "owner": "System",
        "progress": "Ready"
      },
      {
        "name": "Adaptive Learning",
        "status": "Pending",
        "owner": "AI",
        "progress": "In review"
      },
      {
        "name": "Reward Pickup",
        "status": "Completed",
        "owner": "Admin",
        "progress": "Closed"
      }
    ],
    "actions": [
      {
        "label": {
          "th": "ดูโปรไฟล์สมาชิก",
          "en": "View Member Profile"
        },
        "href": "/manager/team-members/member-profile"
      },
      {
        "label": {
          "th": "ดู Team IDP",
          "en": "View Team IDP"
        },
        "href": "/manager/team-idp"
      }
    ],
    "tags": [
      "team"
    ]
  },
  "manager-team-members-member-profile": {
    "id": "manager-team-members-member-profile",
    "role": "manager",
    "path": "/manager/team-members/member-profile",
    "title": {
      "th": "โปรไฟล์สมาชิกทีม",
      "en": "Team Member Profile"
    },
    "description": {
      "th": "หน้าโปรไฟล์สมาชิกทีมสำหรับ Manager ใช้ติดตามข้อมูลของทีม วิเคราะห์สถานะ และกดเข้าสู่รายละเอียดรายบุคคล",
      "en": "Team Member Profile page for managers to monitor team status, review insights, and navigate to individual details."
    },
    "kpis": [
      {
        "label": {
          "th": "Total Records",
          "en": "Total Records"
        },
        "value": "128",
        "trend": "+8"
      },
      {
        "label": {
          "th": "Active",
          "en": "Active"
        },
        "value": "94",
        "trend": "Good"
      },
      {
        "label": {
          "th": "Pending",
          "en": "Pending"
        },
        "value": "21",
        "trend": "Review"
      },
      {
        "label": {
          "th": "Completed",
          "en": "Completed"
        },
        "value": "86%",
        "trend": "+6%"
      }
    ],
    "sections": [
      {
        "title": {
          "th": "ภาพรวมหน้า",
          "en": "Page Overview"
        },
        "body": {
          "th": "หน้านี้ออกแบบเป็น card-based layout ตามโครง prototype ใช้สำหรับดูข้อมูลทีม พร้อมปุ่มเชื่อมต่อไปยังขั้นตอนถัดไป",
          "en": "This page uses the card-based prototype layout to show team information and continue to the next workflow."
        },
        "items": [
          {
            "th": "แสดง KPI cards ด้านบนเพื่อสรุปสถานะสำคัญ",
            "en": "Top KPI cards summarize important status values."
          },
          {
            "th": "ใช้ตารางหรือการ์ดรายการสำหรับข้อมูลหลัก",
            "en": "Tables or list cards display the main records."
          },
          {
            "th": "มีปุ่ม Action เพื่อกดไปหน้าถัดไปใน Demo",
            "en": "Action buttons navigate to related demo pages."
          }
        ]
      },
      {
        "title": {
          "th": "ข้อมูลตัวอย่างสำหรับ Demo",
          "en": "Demo Data"
        },
        "body": {
          "th": "ข้อมูลทั้งหมดเป็น mock data เพื่อใช้ทดสอบ flow ก่อนเชื่อมต่อ backend จริง",
          "en": "All information is mock data for testing the workflow before backend integration."
        },
        "items": [
          {
            "th": "รองรับภาษาไทยและอังกฤษผ่านปุ่มใน Topbar",
            "en": "Thai and English are supported from the Topbar toggle."
          },
          {
            "th": "รองรับธีมสว่างและมืดผ่าน Theme Toggle",
            "en": "Light and dark themes are supported from the Theme Toggle."
          },
          {
            "th": "Sidebar และปุ่มในหน้าเชื่อมต่อ route จริงทุกหน้า",
            "en": "Sidebar and page buttons connect to real demo routes."
          }
        ]
      }
    ],
    "rows": [
      {
        "name": "Create Impact",
        "status": "Active",
        "owner": "System",
        "progress": "Ready"
      },
      {
        "name": "Adaptive Learning",
        "status": "Pending",
        "owner": "AI",
        "progress": "In review"
      },
      {
        "name": "Reward Pickup",
        "status": "Completed",
        "owner": "Admin",
        "progress": "Closed"
      }
    ],
    "actions": [
      {
        "label": {
          "th": "ดูโปรไฟล์สมาชิก",
          "en": "View Member Profile"
        },
        "href": "/manager/team-members/member-profile"
      },
      {
        "label": {
          "th": "ดู Team IDP",
          "en": "View Team IDP"
        },
        "href": "/manager/team-idp"
      }
    ],
    "tags": [
      "team"
    ]
  },
  "manager-team-idp": {
    "id": "manager-team-idp",
    "role": "manager",
    "path": "/manager/team-idp",
    "title": {
      "th": "IDP ของทีม",
      "en": "Team IDP"
    },
    "description": {
      "th": "หน้าIDP ของทีมสำหรับ Manager ใช้ติดตามข้อมูลของทีม วิเคราะห์สถานะ และกดเข้าสู่รายละเอียดรายบุคคล โดยรองรับ AI วิเคราะห์ Gap และแนะนำ IDP / คอร์สเรียนอัตโนมัติ",
      "en": "Team IDP page for managers to monitor team status, review insights, and navigate to individual details. It includes AI gap analysis and automatic IDP/course recommendations."
    },
    "kpis": [
      {
        "label": {
          "th": "AI Recommended",
          "en": "AI Recommended"
        },
        "value": "5",
        "trend": "Plans"
      },
      {
        "label": {
          "th": "In Progress",
          "en": "In Progress"
        },
        "value": "68%",
        "trend": "+15%"
      },
      {
        "label": {
          "th": "Evidence",
          "en": "Evidence"
        },
        "value": "12",
        "trend": "Files"
      },
      {
        "label": {
          "th": "Overdue",
          "en": "Overdue"
        },
        "value": "1",
        "trend": "Need review"
      }
    ],
    "sections": [
      {
        "title": {
          "th": "ภาพรวมหน้า",
          "en": "Page Overview"
        },
        "body": {
          "th": "หน้านี้ออกแบบเป็น card-based layout ตามโครง prototype ใช้สำหรับดูข้อมูลแผนพัฒนา, ทีม พร้อมปุ่มเชื่อมต่อไปยังขั้นตอนถัดไป",
          "en": "This page uses the card-based prototype layout to show individual development plan, team information and continue to the next workflow."
        },
        "items": [
          {
            "th": "แสดง KPI cards ด้านบนเพื่อสรุปสถานะสำคัญ",
            "en": "Top KPI cards summarize important status values."
          },
          {
            "th": "ใช้ตารางหรือการ์ดรายการสำหรับข้อมูลหลัก",
            "en": "Tables or list cards display the main records."
          },
          {
            "th": "มีปุ่ม Action เพื่อกดไปหน้าถัดไปใน Demo",
            "en": "Action buttons navigate to related demo pages."
          }
        ]
      },
      {
        "title": {
          "th": "ข้อมูลตัวอย่างสำหรับ Demo",
          "en": "Demo Data"
        },
        "body": {
          "th": "ข้อมูลทั้งหมดเป็น mock data เพื่อใช้ทดสอบ flow ก่อนเชื่อมต่อ backend จริง",
          "en": "All information is mock data for testing the workflow before backend integration."
        },
        "items": [
          {
            "th": "รองรับภาษาไทยและอังกฤษผ่านปุ่มใน Topbar",
            "en": "Thai and English are supported from the Topbar toggle."
          },
          {
            "th": "รองรับธีมสว่างและมืดผ่าน Theme Toggle",
            "en": "Light and dark themes are supported from the Theme Toggle."
          },
          {
            "th": "Sidebar และปุ่มในหน้าเชื่อมต่อ route จริงทุกหน้า",
            "en": "Sidebar and page buttons connect to real demo routes."
          }
        ]
      },
      {
        "title": {
          "th": "AI Recommendation Logic",
          "en": "AI Recommendation Logic"
        },
        "body": {
          "th": "หลัง Assessment ระบบจะคำนวณคะแนนและ Gap แล้วใช้ AI แนะนำ IDP และคอร์สที่เหมาะสม โดย Employee สามารถเลือกลงเรียนเองได้",
          "en": "After assessment, the system calculates scores and gaps, then uses AI to recommend suitable IDPs and courses. Employees can self-enroll."
        },
        "items": [
          {
            "th": "Competency Gap → AI Insight → Recommended IDP",
            "en": "Competency Gap → AI Insight → Recommended IDP"
          },
          {
            "th": "Competency-Course Mapping → AI Recommended Courses",
            "en": "Competency-Course Mapping → AI Recommended Courses"
          },
          {
            "th": "Employee Self-enrollment + Manager Tracking",
            "en": "Employee self-enrollment + manager tracking"
          }
        ]
      }
    ],
    "rows": [
      {
        "name": "Project Planning Development",
        "status": "In Progress",
        "owner": "AI Recommended",
        "progress": "65%"
      },
      {
        "name": "Coaching: Take Ownership",
        "status": "Not Started",
        "owner": "Manager",
        "progress": "0%"
      },
      {
        "name": "OJT: Quality Delivery",
        "status": "Completed",
        "owner": "Employee",
        "progress": "100%"
      }
    ],
    "actions": [
      {
        "label": {
          "th": "ดูรายละเอียด IDP ลูกทีม",
          "en": "Employee IDP Detail"
        },
        "href": "/manager/team-idp/employee-idp-detail"
      },
      {
        "label": {
          "th": "ดู Team Learning",
          "en": "View Team Learning"
        },
        "href": "/manager/team-learning"
      }
    ],
    "tags": [
      "individual development plan",
      "team"
    ]
  },
  "manager-team-idp-employee-idp-detail": {
    "id": "manager-team-idp-employee-idp-detail",
    "role": "manager",
    "path": "/manager/team-idp/employee-idp-detail",
    "title": {
      "th": "รายละเอียด IDP ลูกทีม",
      "en": "Employee IDP Detail"
    },
    "description": {
      "th": "หน้ารายละเอียด IDP ลูกทีมสำหรับ Manager ใช้ติดตามข้อมูลของทีม วิเคราะห์สถานะ และกดเข้าสู่รายละเอียดรายบุคคล โดยรองรับ AI วิเคราะห์ Gap และแนะนำ IDP / คอร์สเรียนอัตโนมัติ",
      "en": "Employee IDP Detail page for managers to monitor team status, review insights, and navigate to individual details. It includes AI gap analysis and automatic IDP/course recommendations."
    },
    "kpis": [
      {
        "label": {
          "th": "AI Recommended",
          "en": "AI Recommended"
        },
        "value": "5",
        "trend": "Plans"
      },
      {
        "label": {
          "th": "In Progress",
          "en": "In Progress"
        },
        "value": "68%",
        "trend": "+15%"
      },
      {
        "label": {
          "th": "Evidence",
          "en": "Evidence"
        },
        "value": "12",
        "trend": "Files"
      },
      {
        "label": {
          "th": "Overdue",
          "en": "Overdue"
        },
        "value": "1",
        "trend": "Need review"
      }
    ],
    "sections": [
      {
        "title": {
          "th": "ภาพรวมหน้า",
          "en": "Page Overview"
        },
        "body": {
          "th": "หน้านี้ออกแบบเป็น card-based layout ตามโครง prototype ใช้สำหรับดูข้อมูลแผนพัฒนา, ทีม พร้อมปุ่มเชื่อมต่อไปยังขั้นตอนถัดไป",
          "en": "This page uses the card-based prototype layout to show individual development plan, team information and continue to the next workflow."
        },
        "items": [
          {
            "th": "แสดง KPI cards ด้านบนเพื่อสรุปสถานะสำคัญ",
            "en": "Top KPI cards summarize important status values."
          },
          {
            "th": "ใช้ตารางหรือการ์ดรายการสำหรับข้อมูลหลัก",
            "en": "Tables or list cards display the main records."
          },
          {
            "th": "มีปุ่ม Action เพื่อกดไปหน้าถัดไปใน Demo",
            "en": "Action buttons navigate to related demo pages."
          }
        ]
      },
      {
        "title": {
          "th": "ข้อมูลตัวอย่างสำหรับ Demo",
          "en": "Demo Data"
        },
        "body": {
          "th": "ข้อมูลทั้งหมดเป็น mock data เพื่อใช้ทดสอบ flow ก่อนเชื่อมต่อ backend จริง",
          "en": "All information is mock data for testing the workflow before backend integration."
        },
        "items": [
          {
            "th": "รองรับภาษาไทยและอังกฤษผ่านปุ่มใน Topbar",
            "en": "Thai and English are supported from the Topbar toggle."
          },
          {
            "th": "รองรับธีมสว่างและมืดผ่าน Theme Toggle",
            "en": "Light and dark themes are supported from the Theme Toggle."
          },
          {
            "th": "Sidebar และปุ่มในหน้าเชื่อมต่อ route จริงทุกหน้า",
            "en": "Sidebar and page buttons connect to real demo routes."
          }
        ]
      },
      {
        "title": {
          "th": "AI Recommendation Logic",
          "en": "AI Recommendation Logic"
        },
        "body": {
          "th": "หลัง Assessment ระบบจะคำนวณคะแนนและ Gap แล้วใช้ AI แนะนำ IDP และคอร์สที่เหมาะสม โดย Employee สามารถเลือกลงเรียนเองได้",
          "en": "After assessment, the system calculates scores and gaps, then uses AI to recommend suitable IDPs and courses. Employees can self-enroll."
        },
        "items": [
          {
            "th": "Competency Gap → AI Insight → Recommended IDP",
            "en": "Competency Gap → AI Insight → Recommended IDP"
          },
          {
            "th": "Competency-Course Mapping → AI Recommended Courses",
            "en": "Competency-Course Mapping → AI Recommended Courses"
          },
          {
            "th": "Employee Self-enrollment + Manager Tracking",
            "en": "Employee self-enrollment + manager tracking"
          }
        ]
      }
    ],
    "rows": [
      {
        "name": "Project Planning Development",
        "status": "In Progress",
        "owner": "AI Recommended",
        "progress": "65%"
      },
      {
        "name": "Coaching: Take Ownership",
        "status": "Not Started",
        "owner": "Manager",
        "progress": "0%"
      },
      {
        "name": "OJT: Quality Delivery",
        "status": "Completed",
        "owner": "Employee",
        "progress": "100%"
      }
    ],
    "actions": [
      {
        "label": {
          "th": "ดูรายละเอียด IDP ลูกทีม",
          "en": "Employee IDP Detail"
        },
        "href": "/manager/team-idp/employee-idp-detail"
      },
      {
        "label": {
          "th": "ดู Team Learning",
          "en": "View Team Learning"
        },
        "href": "/manager/team-learning"
      }
    ],
    "tags": [
      "individual development plan",
      "team"
    ]
  },
  "manager-team-learning": {
    "id": "manager-team-learning",
    "role": "manager",
    "path": "/manager/team-learning",
    "title": {
      "th": "การเรียนของทีม",
      "en": "Team Learning"
    },
    "description": {
      "th": "หน้าการเรียนของทีมสำหรับ Manager ใช้ติดตามข้อมูลของทีม วิเคราะห์สถานะ และกดเข้าสู่รายละเอียดรายบุคคล โดยรองรับ AI วิเคราะห์ Gap และแนะนำ IDP / คอร์สเรียนอัตโนมัติ",
      "en": "Team Learning page for managers to monitor team status, review insights, and navigate to individual details. It includes AI gap analysis and automatic IDP/course recommendations."
    },
    "kpis": [
      {
        "label": {
          "th": "AI Recommended Courses",
          "en": "AI Recommended Courses"
        },
        "value": "8",
        "trend": "From Gap"
      },
      {
        "label": {
          "th": "Self-Enrolled",
          "en": "Self-Enrolled"
        },
        "value": "4",
        "trend": "Active"
      },
      {
        "label": {
          "th": "Completion",
          "en": "Completion"
        },
        "value": "74%",
        "trend": "+9%"
      },
      {
        "label": {
          "th": "Certificates",
          "en": "Certificates"
        },
        "value": "3",
        "trend": "Issued"
      }
    ],
    "sections": [
      {
        "title": {
          "th": "ภาพรวมหน้า",
          "en": "Page Overview"
        },
        "body": {
          "th": "หน้านี้ออกแบบเป็น card-based layout ตามโครง prototype ใช้สำหรับดูข้อมูลการเรียน, ทีม พร้อมปุ่มเชื่อมต่อไปยังขั้นตอนถัดไป",
          "en": "This page uses the card-based prototype layout to show learning, team information and continue to the next workflow."
        },
        "items": [
          {
            "th": "แสดง KPI cards ด้านบนเพื่อสรุปสถานะสำคัญ",
            "en": "Top KPI cards summarize important status values."
          },
          {
            "th": "ใช้ตารางหรือการ์ดรายการสำหรับข้อมูลหลัก",
            "en": "Tables or list cards display the main records."
          },
          {
            "th": "มีปุ่ม Action เพื่อกดไปหน้าถัดไปใน Demo",
            "en": "Action buttons navigate to related demo pages."
          }
        ]
      },
      {
        "title": {
          "th": "ข้อมูลตัวอย่างสำหรับ Demo",
          "en": "Demo Data"
        },
        "body": {
          "th": "ข้อมูลทั้งหมดเป็น mock data เพื่อใช้ทดสอบ flow ก่อนเชื่อมต่อ backend จริง",
          "en": "All information is mock data for testing the workflow before backend integration."
        },
        "items": [
          {
            "th": "รองรับภาษาไทยและอังกฤษผ่านปุ่มใน Topbar",
            "en": "Thai and English are supported from the Topbar toggle."
          },
          {
            "th": "รองรับธีมสว่างและมืดผ่าน Theme Toggle",
            "en": "Light and dark themes are supported from the Theme Toggle."
          },
          {
            "th": "Sidebar และปุ่มในหน้าเชื่อมต่อ route จริงทุกหน้า",
            "en": "Sidebar and page buttons connect to real demo routes."
          }
        ]
      },
      {
        "title": {
          "th": "AI Recommendation Logic",
          "en": "AI Recommendation Logic"
        },
        "body": {
          "th": "หลัง Assessment ระบบจะคำนวณคะแนนและ Gap แล้วใช้ AI แนะนำ IDP และคอร์สที่เหมาะสม โดย Employee สามารถเลือกลงเรียนเองได้",
          "en": "After assessment, the system calculates scores and gaps, then uses AI to recommend suitable IDPs and courses. Employees can self-enroll."
        },
        "items": [
          {
            "th": "Competency Gap → AI Insight → Recommended IDP",
            "en": "Competency Gap → AI Insight → Recommended IDP"
          },
          {
            "th": "Competency-Course Mapping → AI Recommended Courses",
            "en": "Competency-Course Mapping → AI Recommended Courses"
          },
          {
            "th": "Employee Self-enrollment + Manager Tracking",
            "en": "Employee self-enrollment + manager tracking"
          }
        ]
      }
    ],
    "rows": [
      {
        "name": "Effective Team Communication",
        "status": "Continue",
        "owner": "AI Recommended",
        "progress": "72%"
      },
      {
        "name": "Project Planning Foundation",
        "status": "Enrolled",
        "owner": "Self-Enrolled",
        "progress": "35%"
      },
      {
        "name": "Ownership Mindset at Work",
        "status": "Completed",
        "owner": "AI Recommended",
        "progress": "100%"
      }
    ],
    "actions": [
      {
        "label": {
          "th": "ดูรายละเอียดการเรียนลูกทีม",
          "en": "Employee Learning Detail"
        },
        "href": "/manager/team-learning/employee-learning-detail"
      },
      {
        "label": {
          "th": "กลับ Dashboard",
          "en": "Back to Dashboard"
        },
        "href": "/manager/dashboard"
      }
    ],
    "tags": [
      "learning",
      "team"
    ]
  },
  "manager-team-learning-employee-learning-detail": {
    "id": "manager-team-learning-employee-learning-detail",
    "role": "manager",
    "path": "/manager/team-learning/employee-learning-detail",
    "title": {
      "th": "รายละเอียดการเรียนลูกทีม",
      "en": "Employee Learning Detail"
    },
    "description": {
      "th": "หน้ารายละเอียดการเรียนลูกทีมสำหรับ Manager ใช้ติดตามข้อมูลของทีม วิเคราะห์สถานะ และกดเข้าสู่รายละเอียดรายบุคคล โดยรองรับ AI วิเคราะห์ Gap และแนะนำ IDP / คอร์สเรียนอัตโนมัติ",
      "en": "Employee Learning Detail page for managers to monitor team status, review insights, and navigate to individual details. It includes AI gap analysis and automatic IDP/course recommendations."
    },
    "kpis": [
      {
        "label": {
          "th": "AI Recommended Courses",
          "en": "AI Recommended Courses"
        },
        "value": "8",
        "trend": "From Gap"
      },
      {
        "label": {
          "th": "Self-Enrolled",
          "en": "Self-Enrolled"
        },
        "value": "4",
        "trend": "Active"
      },
      {
        "label": {
          "th": "Completion",
          "en": "Completion"
        },
        "value": "74%",
        "trend": "+9%"
      },
      {
        "label": {
          "th": "Certificates",
          "en": "Certificates"
        },
        "value": "3",
        "trend": "Issued"
      }
    ],
    "sections": [
      {
        "title": {
          "th": "ภาพรวมหน้า",
          "en": "Page Overview"
        },
        "body": {
          "th": "หน้านี้ออกแบบเป็น card-based layout ตามโครง prototype ใช้สำหรับดูข้อมูลการเรียน, ทีม พร้อมปุ่มเชื่อมต่อไปยังขั้นตอนถัดไป",
          "en": "This page uses the card-based prototype layout to show learning, team information and continue to the next workflow."
        },
        "items": [
          {
            "th": "แสดง KPI cards ด้านบนเพื่อสรุปสถานะสำคัญ",
            "en": "Top KPI cards summarize important status values."
          },
          {
            "th": "ใช้ตารางหรือการ์ดรายการสำหรับข้อมูลหลัก",
            "en": "Tables or list cards display the main records."
          },
          {
            "th": "มีปุ่ม Action เพื่อกดไปหน้าถัดไปใน Demo",
            "en": "Action buttons navigate to related demo pages."
          }
        ]
      },
      {
        "title": {
          "th": "ข้อมูลตัวอย่างสำหรับ Demo",
          "en": "Demo Data"
        },
        "body": {
          "th": "ข้อมูลทั้งหมดเป็น mock data เพื่อใช้ทดสอบ flow ก่อนเชื่อมต่อ backend จริง",
          "en": "All information is mock data for testing the workflow before backend integration."
        },
        "items": [
          {
            "th": "รองรับภาษาไทยและอังกฤษผ่านปุ่มใน Topbar",
            "en": "Thai and English are supported from the Topbar toggle."
          },
          {
            "th": "รองรับธีมสว่างและมืดผ่าน Theme Toggle",
            "en": "Light and dark themes are supported from the Theme Toggle."
          },
          {
            "th": "Sidebar และปุ่มในหน้าเชื่อมต่อ route จริงทุกหน้า",
            "en": "Sidebar and page buttons connect to real demo routes."
          }
        ]
      },
      {
        "title": {
          "th": "AI Recommendation Logic",
          "en": "AI Recommendation Logic"
        },
        "body": {
          "th": "หลัง Assessment ระบบจะคำนวณคะแนนและ Gap แล้วใช้ AI แนะนำ IDP และคอร์สที่เหมาะสม โดย Employee สามารถเลือกลงเรียนเองได้",
          "en": "After assessment, the system calculates scores and gaps, then uses AI to recommend suitable IDPs and courses. Employees can self-enroll."
        },
        "items": [
          {
            "th": "Competency Gap → AI Insight → Recommended IDP",
            "en": "Competency Gap → AI Insight → Recommended IDP"
          },
          {
            "th": "Competency-Course Mapping → AI Recommended Courses",
            "en": "Competency-Course Mapping → AI Recommended Courses"
          },
          {
            "th": "Employee Self-enrollment + Manager Tracking",
            "en": "Employee self-enrollment + manager tracking"
          }
        ]
      }
    ],
    "rows": [
      {
        "name": "Effective Team Communication",
        "status": "Continue",
        "owner": "AI Recommended",
        "progress": "72%"
      },
      {
        "name": "Project Planning Foundation",
        "status": "Enrolled",
        "owner": "Self-Enrolled",
        "progress": "35%"
      },
      {
        "name": "Ownership Mindset at Work",
        "status": "Completed",
        "owner": "AI Recommended",
        "progress": "100%"
      }
    ],
    "actions": [
      {
        "label": {
          "th": "ดูรายละเอียดการเรียนลูกทีม",
          "en": "Employee Learning Detail"
        },
        "href": "/manager/team-learning/employee-learning-detail"
      },
      {
        "label": {
          "th": "กลับ Dashboard",
          "en": "Back to Dashboard"
        },
        "href": "/manager/dashboard"
      }
    ],
    "tags": [
      "learning",
      "team"
    ]
  },
  "admin-dashboard": {
    "id": "admin-dashboard",
    "role": "admin",
    "path": "/admin/dashboard",
    "title": {
      "th": "แดชบอร์ดผู้ดูแลระบบ",
      "en": "Admin Dashboard"
    },
    "description": {
      "th": "หน้าแดชบอร์ดผู้ดูแลระบบสำหรับผู้ดูแลระบบ ใช้บริหารข้อมูล ติดตามสถานะ และจัดการข้อมูลตัวอย่างสำหรับ demo",
      "en": "Admin Dashboard page for admins to manage data, monitor status, and operate the demo workflow."
    },
    "kpis": [
      {
        "label": {
          "th": "Assessment Completion",
          "en": "Assessment Completion"
        },
        "value": "86%",
        "trend": "+12%"
      },
      {
        "label": {
          "th": "Competency Score",
          "en": "Competency Score"
        },
        "value": "3.2/4",
        "trend": "+0.3"
      },
      {
        "label": {
          "th": "IDP Progress",
          "en": "IDP Progress"
        },
        "value": "68%",
        "trend": "+18%"
      },
      {
        "label": {
          "th": "Learning Progress",
          "en": "Learning Progress"
        },
        "value": "74%",
        "trend": "+9%"
      }
    ],
    "sections": [
      {
        "title": {
          "th": "ภาพรวมหน้า",
          "en": "Page Overview"
        },
        "body": {
          "th": "หน้านี้ออกแบบเป็น card-based layout ตามโครง prototype ใช้สำหรับดูข้อมูลภาพรวม พร้อมปุ่มเชื่อมต่อไปยังขั้นตอนถัดไป",
          "en": "This page uses the card-based prototype layout to show overview information and continue to the next workflow."
        },
        "items": [
          {
            "th": "แสดง KPI cards ด้านบนเพื่อสรุปสถานะสำคัญ",
            "en": "Top KPI cards summarize important status values."
          },
          {
            "th": "ใช้ตารางหรือการ์ดรายการสำหรับข้อมูลหลัก",
            "en": "Tables or list cards display the main records."
          },
          {
            "th": "มีปุ่ม Action เพื่อกดไปหน้าถัดไปใน Demo",
            "en": "Action buttons navigate to related demo pages."
          }
        ]
      },
      {
        "title": {
          "th": "ข้อมูลตัวอย่างสำหรับ Demo",
          "en": "Demo Data"
        },
        "body": {
          "th": "ข้อมูลทั้งหมดเป็น mock data เพื่อใช้ทดสอบ flow ก่อนเชื่อมต่อ backend จริง",
          "en": "All information is mock data for testing the workflow before backend integration."
        },
        "items": [
          {
            "th": "รองรับภาษาไทยและอังกฤษผ่านปุ่มใน Topbar",
            "en": "Thai and English are supported from the Topbar toggle."
          },
          {
            "th": "รองรับธีมสว่างและมืดผ่าน Theme Toggle",
            "en": "Light and dark themes are supported from the Theme Toggle."
          },
          {
            "th": "Sidebar และปุ่มในหน้าเชื่อมต่อ route จริงทุกหน้า",
            "en": "Sidebar and page buttons connect to real demo routes."
          }
        ]
      }
    ],
    "rows": [
      {
        "name": "Create Impact",
        "status": "Active",
        "owner": "System",
        "progress": "Ready"
      },
      {
        "name": "Adaptive Learning",
        "status": "Pending",
        "owner": "AI",
        "progress": "In review"
      },
      {
        "name": "Reward Pickup",
        "status": "Completed",
        "owner": "Admin",
        "progress": "Closed"
      }
    ],
    "actions": [
      {
        "label": {
          "th": "จัดการการประเมิน",
          "en": "Manage Assessments"
        },
        "href": "/admin/assessment-management"
      },
      {
        "label": {
          "th": "จัดการคอร์ส",
          "en": "Manage Courses"
        },
        "href": "/admin/course-management"
      },
      {
        "label": {
          "th": "ดูรายงาน",
          "en": "View Reports"
        },
        "href": "/admin/reports"
      }
    ],
    "tags": [
      "overview"
    ]
  },
  "admin-user-management": {
    "id": "admin-user-management",
    "role": "admin",
    "path": "/admin/user-management",
    "title": {
      "th": "จัดการผู้ใช้",
      "en": "User Management"
    },
    "description": {
      "th": "หน้าจัดการผู้ใช้สำหรับผู้ดูแลระบบ ใช้บริหารข้อมูล ติดตามสถานะ และจัดการข้อมูลตัวอย่างสำหรับ demo",
      "en": "User Management page for admins to manage data, monitor status, and operate the demo workflow."
    },
    "kpis": [
      {
        "label": {
          "th": "Total Users",
          "en": "Total Users"
        },
        "value": "248",
        "trend": "+12"
      },
      {
        "label": {
          "th": "Active Users",
          "en": "Active Users"
        },
        "value": "231",
        "trend": "93%"
      },
      {
        "label": {
          "th": "Managers",
          "en": "Managers"
        },
        "value": "28",
        "trend": "Mapped"
      },
      {
        "label": {
          "th": "Roles",
          "en": "Roles"
        },
        "value": "3",
        "trend": "Admin/Manager/Employee"
      }
    ],
    "sections": [
      {
        "title": {
          "th": "ภาพรวมหน้า",
          "en": "Page Overview"
        },
        "body": {
          "th": "หน้านี้ออกแบบเป็น card-based layout ตามโครง prototype ใช้สำหรับดูข้อมูลผู้ใช้, การจัดการ พร้อมปุ่มเชื่อมต่อไปยังขั้นตอนถัดไป",
          "en": "This page uses the card-based prototype layout to show user, management information and continue to the next workflow."
        },
        "items": [
          {
            "th": "แสดง KPI cards ด้านบนเพื่อสรุปสถานะสำคัญ",
            "en": "Top KPI cards summarize important status values."
          },
          {
            "th": "ใช้ตารางหรือการ์ดรายการสำหรับข้อมูลหลัก",
            "en": "Tables or list cards display the main records."
          },
          {
            "th": "มีปุ่ม Action เพื่อกดไปหน้าถัดไปใน Demo",
            "en": "Action buttons navigate to related demo pages."
          }
        ]
      },
      {
        "title": {
          "th": "ข้อมูลตัวอย่างสำหรับ Demo",
          "en": "Demo Data"
        },
        "body": {
          "th": "ข้อมูลทั้งหมดเป็น mock data เพื่อใช้ทดสอบ flow ก่อนเชื่อมต่อ backend จริง",
          "en": "All information is mock data for testing the workflow before backend integration."
        },
        "items": [
          {
            "th": "รองรับภาษาไทยและอังกฤษผ่านปุ่มใน Topbar",
            "en": "Thai and English are supported from the Topbar toggle."
          },
          {
            "th": "รองรับธีมสว่างและมืดผ่าน Theme Toggle",
            "en": "Light and dark themes are supported from the Theme Toggle."
          },
          {
            "th": "Sidebar และปุ่มในหน้าเชื่อมต่อ route จริงทุกหน้า",
            "en": "Sidebar and page buttons connect to real demo routes."
          }
        ]
      }
    ],
    "rows": [
      {
        "name": "Nattawan P.",
        "status": "Active",
        "owner": "Employee",
        "progress": "Engineering"
      },
      {
        "name": "Somchai K.",
        "status": "Active",
        "owner": "Manager",
        "progress": "Product"
      },
      {
        "name": "Admin 1Moby",
        "status": "Active",
        "owner": "Admin",
        "progress": "HR"
      }
    ],
    "actions": [
      {
        "label": {
          "th": "เพิ่มผู้ใช้",
          "en": "Add User"
        },
        "href": "/admin/user-management/add-edit-user"
      },
      {
        "label": {
          "th": "Import Users",
          "en": "Import Users"
        },
        "href": "/admin/user-management/import-users"
      },
      {
        "label": {
          "th": "Manager Mapping",
          "en": "Manager Mapping"
        },
        "href": "/admin/user-management/manager-mapping"
      }
    ],
    "tags": [
      "user",
      "management"
    ]
  },
  "admin-user-management-user-detail": {
    "id": "admin-user-management-user-detail",
    "role": "admin",
    "path": "/admin/user-management/user-detail",
    "title": {
      "th": "รายละเอียดผู้ใช้",
      "en": "User Detail"
    },
    "description": {
      "th": "หน้ารายละเอียดผู้ใช้สำหรับผู้ดูแลระบบ ใช้บริหารข้อมูล ติดตามสถานะ และจัดการข้อมูลตัวอย่างสำหรับ demo",
      "en": "User Detail page for admins to manage data, monitor status, and operate the demo workflow."
    },
    "kpis": [
      {
        "label": {
          "th": "Total Users",
          "en": "Total Users"
        },
        "value": "248",
        "trend": "+12"
      },
      {
        "label": {
          "th": "Active Users",
          "en": "Active Users"
        },
        "value": "231",
        "trend": "93%"
      },
      {
        "label": {
          "th": "Managers",
          "en": "Managers"
        },
        "value": "28",
        "trend": "Mapped"
      },
      {
        "label": {
          "th": "Roles",
          "en": "Roles"
        },
        "value": "3",
        "trend": "Admin/Manager/Employee"
      }
    ],
    "sections": [
      {
        "title": {
          "th": "ภาพรวมหน้า",
          "en": "Page Overview"
        },
        "body": {
          "th": "หน้านี้ออกแบบเป็น card-based layout ตามโครง prototype ใช้สำหรับดูข้อมูลผู้ใช้, การจัดการ พร้อมปุ่มเชื่อมต่อไปยังขั้นตอนถัดไป",
          "en": "This page uses the card-based prototype layout to show user, management information and continue to the next workflow."
        },
        "items": [
          {
            "th": "แสดง KPI cards ด้านบนเพื่อสรุปสถานะสำคัญ",
            "en": "Top KPI cards summarize important status values."
          },
          {
            "th": "ใช้ตารางหรือการ์ดรายการสำหรับข้อมูลหลัก",
            "en": "Tables or list cards display the main records."
          },
          {
            "th": "มีปุ่ม Action เพื่อกดไปหน้าถัดไปใน Demo",
            "en": "Action buttons navigate to related demo pages."
          }
        ]
      },
      {
        "title": {
          "th": "ข้อมูลตัวอย่างสำหรับ Demo",
          "en": "Demo Data"
        },
        "body": {
          "th": "ข้อมูลทั้งหมดเป็น mock data เพื่อใช้ทดสอบ flow ก่อนเชื่อมต่อ backend จริง",
          "en": "All information is mock data for testing the workflow before backend integration."
        },
        "items": [
          {
            "th": "รองรับภาษาไทยและอังกฤษผ่านปุ่มใน Topbar",
            "en": "Thai and English are supported from the Topbar toggle."
          },
          {
            "th": "รองรับธีมสว่างและมืดผ่าน Theme Toggle",
            "en": "Light and dark themes are supported from the Theme Toggle."
          },
          {
            "th": "Sidebar และปุ่มในหน้าเชื่อมต่อ route จริงทุกหน้า",
            "en": "Sidebar and page buttons connect to real demo routes."
          }
        ]
      }
    ],
    "rows": [
      {
        "name": "Nattawan P.",
        "status": "Active",
        "owner": "Employee",
        "progress": "Engineering"
      },
      {
        "name": "Somchai K.",
        "status": "Active",
        "owner": "Manager",
        "progress": "Product"
      },
      {
        "name": "Admin 1Moby",
        "status": "Active",
        "owner": "Admin",
        "progress": "HR"
      }
    ],
    "actions": [
      {
        "label": {
          "th": "เพิ่มผู้ใช้",
          "en": "Add User"
        },
        "href": "/admin/user-management/add-edit-user"
      },
      {
        "label": {
          "th": "Import Users",
          "en": "Import Users"
        },
        "href": "/admin/user-management/import-users"
      },
      {
        "label": {
          "th": "Manager Mapping",
          "en": "Manager Mapping"
        },
        "href": "/admin/user-management/manager-mapping"
      }
    ],
    "tags": [
      "user",
      "management"
    ]
  },
  "admin-user-management-add-edit-user": {
    "id": "admin-user-management-add-edit-user",
    "role": "admin",
    "path": "/admin/user-management/add-edit-user",
    "title": {
      "th": "เพิ่ม / แก้ไขผู้ใช้",
      "en": "Add / Edit User"
    },
    "description": {
      "th": "หน้าเพิ่ม / แก้ไขผู้ใช้สำหรับผู้ดูแลระบบ ใช้บริหารข้อมูล ติดตามสถานะ และจัดการข้อมูลตัวอย่างสำหรับ demo",
      "en": "Add / Edit User page for admins to manage data, monitor status, and operate the demo workflow."
    },
    "kpis": [
      {
        "label": {
          "th": "Total Users",
          "en": "Total Users"
        },
        "value": "248",
        "trend": "+12"
      },
      {
        "label": {
          "th": "Active Users",
          "en": "Active Users"
        },
        "value": "231",
        "trend": "93%"
      },
      {
        "label": {
          "th": "Managers",
          "en": "Managers"
        },
        "value": "28",
        "trend": "Mapped"
      },
      {
        "label": {
          "th": "Roles",
          "en": "Roles"
        },
        "value": "3",
        "trend": "Admin/Manager/Employee"
      }
    ],
    "sections": [
      {
        "title": {
          "th": "ภาพรวมหน้า",
          "en": "Page Overview"
        },
        "body": {
          "th": "หน้านี้ออกแบบเป็น card-based layout ตามโครง prototype ใช้สำหรับดูข้อมูลผู้ใช้, การจัดการ พร้อมปุ่มเชื่อมต่อไปยังขั้นตอนถัดไป",
          "en": "This page uses the card-based prototype layout to show user, management information and continue to the next workflow."
        },
        "items": [
          {
            "th": "แสดง KPI cards ด้านบนเพื่อสรุปสถานะสำคัญ",
            "en": "Top KPI cards summarize important status values."
          },
          {
            "th": "ใช้ตารางหรือการ์ดรายการสำหรับข้อมูลหลัก",
            "en": "Tables or list cards display the main records."
          },
          {
            "th": "มีปุ่ม Action เพื่อกดไปหน้าถัดไปใน Demo",
            "en": "Action buttons navigate to related demo pages."
          }
        ]
      },
      {
        "title": {
          "th": "ข้อมูลตัวอย่างสำหรับ Demo",
          "en": "Demo Data"
        },
        "body": {
          "th": "ข้อมูลทั้งหมดเป็น mock data เพื่อใช้ทดสอบ flow ก่อนเชื่อมต่อ backend จริง",
          "en": "All information is mock data for testing the workflow before backend integration."
        },
        "items": [
          {
            "th": "รองรับภาษาไทยและอังกฤษผ่านปุ่มใน Topbar",
            "en": "Thai and English are supported from the Topbar toggle."
          },
          {
            "th": "รองรับธีมสว่างและมืดผ่าน Theme Toggle",
            "en": "Light and dark themes are supported from the Theme Toggle."
          },
          {
            "th": "Sidebar และปุ่มในหน้าเชื่อมต่อ route จริงทุกหน้า",
            "en": "Sidebar and page buttons connect to real demo routes."
          }
        ]
      }
    ],
    "rows": [
      {
        "name": "Nattawan P.",
        "status": "Active",
        "owner": "Employee",
        "progress": "Engineering"
      },
      {
        "name": "Somchai K.",
        "status": "Active",
        "owner": "Manager",
        "progress": "Product"
      },
      {
        "name": "Admin 1Moby",
        "status": "Active",
        "owner": "Admin",
        "progress": "HR"
      }
    ],
    "actions": [
      {
        "label": {
          "th": "เพิ่มผู้ใช้",
          "en": "Add User"
        },
        "href": "/admin/user-management/add-edit-user"
      },
      {
        "label": {
          "th": "Import Users",
          "en": "Import Users"
        },
        "href": "/admin/user-management/import-users"
      },
      {
        "label": {
          "th": "Manager Mapping",
          "en": "Manager Mapping"
        },
        "href": "/admin/user-management/manager-mapping"
      }
    ],
    "tags": [
      "user",
      "management"
    ]
  },
  "admin-user-management-import-users": {
    "id": "admin-user-management-import-users",
    "role": "admin",
    "path": "/admin/user-management/import-users",
    "title": {
      "th": "นำเข้าผู้ใช้",
      "en": "Import Users"
    },
    "description": {
      "th": "หน้านำเข้าผู้ใช้สำหรับผู้ดูแลระบบ ใช้บริหารข้อมูล ติดตามสถานะ และจัดการข้อมูลตัวอย่างสำหรับ demo",
      "en": "Import Users page for admins to manage data, monitor status, and operate the demo workflow."
    },
    "kpis": [
      {
        "label": {
          "th": "Total Users",
          "en": "Total Users"
        },
        "value": "248",
        "trend": "+12"
      },
      {
        "label": {
          "th": "Active Users",
          "en": "Active Users"
        },
        "value": "231",
        "trend": "93%"
      },
      {
        "label": {
          "th": "Managers",
          "en": "Managers"
        },
        "value": "28",
        "trend": "Mapped"
      },
      {
        "label": {
          "th": "Roles",
          "en": "Roles"
        },
        "value": "3",
        "trend": "Admin/Manager/Employee"
      }
    ],
    "sections": [
      {
        "title": {
          "th": "ภาพรวมหน้า",
          "en": "Page Overview"
        },
        "body": {
          "th": "หน้านี้ออกแบบเป็น card-based layout ตามโครง prototype ใช้สำหรับดูข้อมูลผู้ใช้, การจัดการ พร้อมปุ่มเชื่อมต่อไปยังขั้นตอนถัดไป",
          "en": "This page uses the card-based prototype layout to show user, management information and continue to the next workflow."
        },
        "items": [
          {
            "th": "แสดง KPI cards ด้านบนเพื่อสรุปสถานะสำคัญ",
            "en": "Top KPI cards summarize important status values."
          },
          {
            "th": "ใช้ตารางหรือการ์ดรายการสำหรับข้อมูลหลัก",
            "en": "Tables or list cards display the main records."
          },
          {
            "th": "มีปุ่ม Action เพื่อกดไปหน้าถัดไปใน Demo",
            "en": "Action buttons navigate to related demo pages."
          }
        ]
      },
      {
        "title": {
          "th": "ข้อมูลตัวอย่างสำหรับ Demo",
          "en": "Demo Data"
        },
        "body": {
          "th": "ข้อมูลทั้งหมดเป็น mock data เพื่อใช้ทดสอบ flow ก่อนเชื่อมต่อ backend จริง",
          "en": "All information is mock data for testing the workflow before backend integration."
        },
        "items": [
          {
            "th": "รองรับภาษาไทยและอังกฤษผ่านปุ่มใน Topbar",
            "en": "Thai and English are supported from the Topbar toggle."
          },
          {
            "th": "รองรับธีมสว่างและมืดผ่าน Theme Toggle",
            "en": "Light and dark themes are supported from the Theme Toggle."
          },
          {
            "th": "Sidebar และปุ่มในหน้าเชื่อมต่อ route จริงทุกหน้า",
            "en": "Sidebar and page buttons connect to real demo routes."
          }
        ]
      }
    ],
    "rows": [
      {
        "name": "Nattawan P.",
        "status": "Active",
        "owner": "Employee",
        "progress": "Engineering"
      },
      {
        "name": "Somchai K.",
        "status": "Active",
        "owner": "Manager",
        "progress": "Product"
      },
      {
        "name": "Admin 1Moby",
        "status": "Active",
        "owner": "Admin",
        "progress": "HR"
      }
    ],
    "actions": [
      {
        "label": {
          "th": "เพิ่มผู้ใช้",
          "en": "Add User"
        },
        "href": "/admin/user-management/add-edit-user"
      },
      {
        "label": {
          "th": "Import Users",
          "en": "Import Users"
        },
        "href": "/admin/user-management/import-users"
      },
      {
        "label": {
          "th": "Manager Mapping",
          "en": "Manager Mapping"
        },
        "href": "/admin/user-management/manager-mapping"
      }
    ],
    "tags": [
      "user",
      "management"
    ]
  },
  "admin-user-management-organization-structure": {
    "id": "admin-user-management-organization-structure",
    "role": "admin",
    "path": "/admin/user-management/organization-structure",
    "title": {
      "th": "โครงสร้างองค์กร",
      "en": "Organization Structure"
    },
    "description": {
      "th": "หน้าโครงสร้างองค์กรสำหรับผู้ดูแลระบบ ใช้บริหารข้อมูล ติดตามสถานะ และจัดการข้อมูลตัวอย่างสำหรับ demo",
      "en": "Organization Structure page for admins to manage data, monitor status, and operate the demo workflow."
    },
    "kpis": [
      {
        "label": {
          "th": "Total Users",
          "en": "Total Users"
        },
        "value": "248",
        "trend": "+12"
      },
      {
        "label": {
          "th": "Active Users",
          "en": "Active Users"
        },
        "value": "231",
        "trend": "93%"
      },
      {
        "label": {
          "th": "Managers",
          "en": "Managers"
        },
        "value": "28",
        "trend": "Mapped"
      },
      {
        "label": {
          "th": "Roles",
          "en": "Roles"
        },
        "value": "3",
        "trend": "Admin/Manager/Employee"
      }
    ],
    "sections": [
      {
        "title": {
          "th": "ภาพรวมหน้า",
          "en": "Page Overview"
        },
        "body": {
          "th": "หน้านี้ออกแบบเป็น card-based layout ตามโครง prototype ใช้สำหรับดูข้อมูลผู้ใช้, การจัดการ พร้อมปุ่มเชื่อมต่อไปยังขั้นตอนถัดไป",
          "en": "This page uses the card-based prototype layout to show user, management information and continue to the next workflow."
        },
        "items": [
          {
            "th": "แสดง KPI cards ด้านบนเพื่อสรุปสถานะสำคัญ",
            "en": "Top KPI cards summarize important status values."
          },
          {
            "th": "ใช้ตารางหรือการ์ดรายการสำหรับข้อมูลหลัก",
            "en": "Tables or list cards display the main records."
          },
          {
            "th": "มีปุ่ม Action เพื่อกดไปหน้าถัดไปใน Demo",
            "en": "Action buttons navigate to related demo pages."
          }
        ]
      },
      {
        "title": {
          "th": "ข้อมูลตัวอย่างสำหรับ Demo",
          "en": "Demo Data"
        },
        "body": {
          "th": "ข้อมูลทั้งหมดเป็น mock data เพื่อใช้ทดสอบ flow ก่อนเชื่อมต่อ backend จริง",
          "en": "All information is mock data for testing the workflow before backend integration."
        },
        "items": [
          {
            "th": "รองรับภาษาไทยและอังกฤษผ่านปุ่มใน Topbar",
            "en": "Thai and English are supported from the Topbar toggle."
          },
          {
            "th": "รองรับธีมสว่างและมืดผ่าน Theme Toggle",
            "en": "Light and dark themes are supported from the Theme Toggle."
          },
          {
            "th": "Sidebar และปุ่มในหน้าเชื่อมต่อ route จริงทุกหน้า",
            "en": "Sidebar and page buttons connect to real demo routes."
          }
        ]
      }
    ],
    "rows": [
      {
        "name": "Nattawan P.",
        "status": "Active",
        "owner": "Employee",
        "progress": "Engineering"
      },
      {
        "name": "Somchai K.",
        "status": "Active",
        "owner": "Manager",
        "progress": "Product"
      },
      {
        "name": "Admin 1Moby",
        "status": "Active",
        "owner": "Admin",
        "progress": "HR"
      }
    ],
    "actions": [
      {
        "label": {
          "th": "เพิ่มผู้ใช้",
          "en": "Add User"
        },
        "href": "/admin/user-management/add-edit-user"
      },
      {
        "label": {
          "th": "Import Users",
          "en": "Import Users"
        },
        "href": "/admin/user-management/import-users"
      },
      {
        "label": {
          "th": "Manager Mapping",
          "en": "Manager Mapping"
        },
        "href": "/admin/user-management/manager-mapping"
      }
    ],
    "tags": [
      "user",
      "management"
    ]
  },
  "admin-user-management-manager-mapping": {
    "id": "admin-user-management-manager-mapping",
    "role": "admin",
    "path": "/admin/user-management/manager-mapping",
    "title": {
      "th": "กำหนดหัวหน้าและลูกทีม",
      "en": "Manager Mapping"
    },
    "description": {
      "th": "หน้ากำหนดหัวหน้าและลูกทีมสำหรับผู้ดูแลระบบ ใช้บริหารข้อมูล ติดตามสถานะ และจัดการข้อมูลตัวอย่างสำหรับ demo",
      "en": "Manager Mapping page for admins to manage data, monitor status, and operate the demo workflow."
    },
    "kpis": [
      {
        "label": {
          "th": "Total Users",
          "en": "Total Users"
        },
        "value": "248",
        "trend": "+12"
      },
      {
        "label": {
          "th": "Active Users",
          "en": "Active Users"
        },
        "value": "231",
        "trend": "93%"
      },
      {
        "label": {
          "th": "Managers",
          "en": "Managers"
        },
        "value": "28",
        "trend": "Mapped"
      },
      {
        "label": {
          "th": "Roles",
          "en": "Roles"
        },
        "value": "3",
        "trend": "Admin/Manager/Employee"
      }
    ],
    "sections": [
      {
        "title": {
          "th": "ภาพรวมหน้า",
          "en": "Page Overview"
        },
        "body": {
          "th": "หน้านี้ออกแบบเป็น card-based layout ตามโครง prototype ใช้สำหรับดูข้อมูลผู้ใช้, การจัดการ พร้อมปุ่มเชื่อมต่อไปยังขั้นตอนถัดไป",
          "en": "This page uses the card-based prototype layout to show user, management information and continue to the next workflow."
        },
        "items": [
          {
            "th": "แสดง KPI cards ด้านบนเพื่อสรุปสถานะสำคัญ",
            "en": "Top KPI cards summarize important status values."
          },
          {
            "th": "ใช้ตารางหรือการ์ดรายการสำหรับข้อมูลหลัก",
            "en": "Tables or list cards display the main records."
          },
          {
            "th": "มีปุ่ม Action เพื่อกดไปหน้าถัดไปใน Demo",
            "en": "Action buttons navigate to related demo pages."
          }
        ]
      },
      {
        "title": {
          "th": "ข้อมูลตัวอย่างสำหรับ Demo",
          "en": "Demo Data"
        },
        "body": {
          "th": "ข้อมูลทั้งหมดเป็น mock data เพื่อใช้ทดสอบ flow ก่อนเชื่อมต่อ backend จริง",
          "en": "All information is mock data for testing the workflow before backend integration."
        },
        "items": [
          {
            "th": "รองรับภาษาไทยและอังกฤษผ่านปุ่มใน Topbar",
            "en": "Thai and English are supported from the Topbar toggle."
          },
          {
            "th": "รองรับธีมสว่างและมืดผ่าน Theme Toggle",
            "en": "Light and dark themes are supported from the Theme Toggle."
          },
          {
            "th": "Sidebar และปุ่มในหน้าเชื่อมต่อ route จริงทุกหน้า",
            "en": "Sidebar and page buttons connect to real demo routes."
          }
        ]
      }
    ],
    "rows": [
      {
        "name": "Nattawan P.",
        "status": "Active",
        "owner": "Employee",
        "progress": "Engineering"
      },
      {
        "name": "Somchai K.",
        "status": "Active",
        "owner": "Manager",
        "progress": "Product"
      },
      {
        "name": "Admin 1Moby",
        "status": "Active",
        "owner": "Admin",
        "progress": "HR"
      }
    ],
    "actions": [
      {
        "label": {
          "th": "เพิ่มผู้ใช้",
          "en": "Add User"
        },
        "href": "/admin/user-management/add-edit-user"
      },
      {
        "label": {
          "th": "Import Users",
          "en": "Import Users"
        },
        "href": "/admin/user-management/import-users"
      },
      {
        "label": {
          "th": "Manager Mapping",
          "en": "Manager Mapping"
        },
        "href": "/admin/user-management/manager-mapping"
      }
    ],
    "tags": [
      "user",
      "management"
    ]
  },
  "admin-user-management-level-management": {
    "id": "admin-user-management-level-management",
    "role": "admin",
    "path": "/admin/user-management/level-management",
    "title": {
      "th": "จัดการระดับพนักงาน",
      "en": "Level Management"
    },
    "description": {
      "th": "หน้าจัดการระดับพนักงานสำหรับผู้ดูแลระบบ ใช้บริหารข้อมูล ติดตามสถานะ และจัดการข้อมูลตัวอย่างสำหรับ demo",
      "en": "Level Management page for admins to manage data, monitor status, and operate the demo workflow."
    },
    "kpis": [
      {
        "label": {
          "th": "Total Users",
          "en": "Total Users"
        },
        "value": "248",
        "trend": "+12"
      },
      {
        "label": {
          "th": "Active Users",
          "en": "Active Users"
        },
        "value": "231",
        "trend": "93%"
      },
      {
        "label": {
          "th": "Managers",
          "en": "Managers"
        },
        "value": "28",
        "trend": "Mapped"
      },
      {
        "label": {
          "th": "Roles",
          "en": "Roles"
        },
        "value": "3",
        "trend": "Admin/Manager/Employee"
      }
    ],
    "sections": [
      {
        "title": {
          "th": "ภาพรวมหน้า",
          "en": "Page Overview"
        },
        "body": {
          "th": "หน้านี้ออกแบบเป็น card-based layout ตามโครง prototype ใช้สำหรับดูข้อมูลผู้ใช้, การจัดการ พร้อมปุ่มเชื่อมต่อไปยังขั้นตอนถัดไป",
          "en": "This page uses the card-based prototype layout to show user, management information and continue to the next workflow."
        },
        "items": [
          {
            "th": "แสดง KPI cards ด้านบนเพื่อสรุปสถานะสำคัญ",
            "en": "Top KPI cards summarize important status values."
          },
          {
            "th": "ใช้ตารางหรือการ์ดรายการสำหรับข้อมูลหลัก",
            "en": "Tables or list cards display the main records."
          },
          {
            "th": "มีปุ่ม Action เพื่อกดไปหน้าถัดไปใน Demo",
            "en": "Action buttons navigate to related demo pages."
          }
        ]
      },
      {
        "title": {
          "th": "ข้อมูลตัวอย่างสำหรับ Demo",
          "en": "Demo Data"
        },
        "body": {
          "th": "ข้อมูลทั้งหมดเป็น mock data เพื่อใช้ทดสอบ flow ก่อนเชื่อมต่อ backend จริง",
          "en": "All information is mock data for testing the workflow before backend integration."
        },
        "items": [
          {
            "th": "รองรับภาษาไทยและอังกฤษผ่านปุ่มใน Topbar",
            "en": "Thai and English are supported from the Topbar toggle."
          },
          {
            "th": "รองรับธีมสว่างและมืดผ่าน Theme Toggle",
            "en": "Light and dark themes are supported from the Theme Toggle."
          },
          {
            "th": "Sidebar และปุ่มในหน้าเชื่อมต่อ route จริงทุกหน้า",
            "en": "Sidebar and page buttons connect to real demo routes."
          }
        ]
      }
    ],
    "rows": [
      {
        "name": "Nattawan P.",
        "status": "Active",
        "owner": "Employee",
        "progress": "Engineering"
      },
      {
        "name": "Somchai K.",
        "status": "Active",
        "owner": "Manager",
        "progress": "Product"
      },
      {
        "name": "Admin 1Moby",
        "status": "Active",
        "owner": "Admin",
        "progress": "HR"
      }
    ],
    "actions": [
      {
        "label": {
          "th": "เพิ่มผู้ใช้",
          "en": "Add User"
        },
        "href": "/admin/user-management/add-edit-user"
      },
      {
        "label": {
          "th": "Import Users",
          "en": "Import Users"
        },
        "href": "/admin/user-management/import-users"
      },
      {
        "label": {
          "th": "Manager Mapping",
          "en": "Manager Mapping"
        },
        "href": "/admin/user-management/manager-mapping"
      }
    ],
    "tags": [
      "user",
      "management"
    ]
  },
  "admin-role-permission": {
    "id": "admin-role-permission",
    "role": "admin",
    "path": "/admin/role-permission",
    "title": {
      "th": "บทบาทและสิทธิ์",
      "en": "Role & Permission"
    },
    "description": {
      "th": "หน้าบทบาทและสิทธิ์สำหรับผู้ดูแลระบบ ใช้บริหารข้อมูล ติดตามสถานะ และจัดการข้อมูลตัวอย่างสำหรับ demo",
      "en": "Role & Permission page for admins to manage data, monitor status, and operate the demo workflow."
    },
    "kpis": [
      {
        "label": {
          "th": "Daily Missions",
          "en": "Daily Missions"
        },
        "value": "3",
        "trend": "Today"
      },
      {
        "label": {
          "th": "Weekly Missions",
          "en": "Weekly Missions"
        },
        "value": "2",
        "trend": "This week"
      },
      {
        "label": {
          "th": "Completed",
          "en": "Completed"
        },
        "value": "7",
        "trend": "+2"
      },
      {
        "label": {
          "th": "Mission Points",
          "en": "Mission Points"
        },
        "value": "180",
        "trend": "+50"
      }
    ],
    "sections": [
      {
        "title": {
          "th": "ภาพรวมหน้า",
          "en": "Page Overview"
        },
        "body": {
          "th": "หน้านี้ออกแบบเป็น card-based layout ตามโครง prototype ใช้สำหรับดูข้อมูลภารกิจ, บทบาท, สิทธิ์ พร้อมปุ่มเชื่อมต่อไปยังขั้นตอนถัดไป",
          "en": "This page uses the card-based prototype layout to show mission, role, permission information and continue to the next workflow."
        },
        "items": [
          {
            "th": "แสดง KPI cards ด้านบนเพื่อสรุปสถานะสำคัญ",
            "en": "Top KPI cards summarize important status values."
          },
          {
            "th": "ใช้ตารางหรือการ์ดรายการสำหรับข้อมูลหลัก",
            "en": "Tables or list cards display the main records."
          },
          {
            "th": "มีปุ่ม Action เพื่อกดไปหน้าถัดไปใน Demo",
            "en": "Action buttons navigate to related demo pages."
          }
        ]
      },
      {
        "title": {
          "th": "ข้อมูลตัวอย่างสำหรับ Demo",
          "en": "Demo Data"
        },
        "body": {
          "th": "ข้อมูลทั้งหมดเป็น mock data เพื่อใช้ทดสอบ flow ก่อนเชื่อมต่อ backend จริง",
          "en": "All information is mock data for testing the workflow before backend integration."
        },
        "items": [
          {
            "th": "รองรับภาษาไทยและอังกฤษผ่านปุ่มใน Topbar",
            "en": "Thai and English are supported from the Topbar toggle."
          },
          {
            "th": "รองรับธีมสว่างและมืดผ่าน Theme Toggle",
            "en": "Light and dark themes are supported from the Theme Toggle."
          },
          {
            "th": "Sidebar และปุ่มในหน้าเชื่อมต่อ route จริงทุกหน้า",
            "en": "Sidebar and page buttons connect to real demo routes."
          }
        ]
      }
    ],
    "rows": [
      {
        "name": "Complete one lesson",
        "status": "Active",
        "owner": "Daily",
        "progress": "1/1"
      },
      {
        "name": "Pass one quiz",
        "status": "Active",
        "owner": "Daily",
        "progress": "0/1"
      },
      {
        "name": "Update IDP progress",
        "status": "Completed",
        "owner": "Weekly",
        "progress": "1/1"
      }
    ],
    "actions": [
      {
        "label": {
          "th": "กลับ Dashboard",
          "en": "Back to Dashboard"
        },
        "href": "/admin/dashboard"
      },
      {
        "label": {
          "th": "ดู Reports",
          "en": "View Reports"
        },
        "href": "/admin/reports"
      }
    ],
    "tags": [
      "mission",
      "role",
      "permission"
    ]
  },
  "admin-competency-management": {
    "id": "admin-competency-management",
    "role": "admin",
    "path": "/admin/competency-management",
    "title": {
      "th": "จัดการสมรรถนะ",
      "en": "Competency Management"
    },
    "description": {
      "th": "หน้าจัดการสมรรถนะสำหรับผู้ดูแลระบบ ใช้บริหารข้อมูล ติดตามสถานะ และจัดการข้อมูลตัวอย่างสำหรับ demo",
      "en": "Competency Management page for admins to manage data, monitor status, and operate the demo workflow."
    },
    "kpis": [
      {
        "label": {
          "th": "Average Score",
          "en": "Average Score"
        },
        "value": "3.2",
        "trend": "/4"
      },
      {
        "label": {
          "th": "High Gap",
          "en": "High Gap"
        },
        "value": "2",
        "trend": "Priority"
      },
      {
        "label": {
          "th": "Strengths",
          "en": "Strengths"
        },
        "value": "4",
        "trend": "Top"
      },
      {
        "label": {
          "th": "AI Insights",
          "en": "AI Insights"
        },
        "value": "7",
        "trend": "Ready"
      }
    ],
    "sections": [
      {
        "title": {
          "th": "ภาพรวมหน้า",
          "en": "Page Overview"
        },
        "body": {
          "th": "หน้านี้ออกแบบเป็น card-based layout ตามโครง prototype ใช้สำหรับดูข้อมูลสมรรถนะ, การจัดการ พร้อมปุ่มเชื่อมต่อไปยังขั้นตอนถัดไป",
          "en": "This page uses the card-based prototype layout to show competency, management information and continue to the next workflow."
        },
        "items": [
          {
            "th": "แสดง KPI cards ด้านบนเพื่อสรุปสถานะสำคัญ",
            "en": "Top KPI cards summarize important status values."
          },
          {
            "th": "ใช้ตารางหรือการ์ดรายการสำหรับข้อมูลหลัก",
            "en": "Tables or list cards display the main records."
          },
          {
            "th": "มีปุ่ม Action เพื่อกดไปหน้าถัดไปใน Demo",
            "en": "Action buttons navigate to related demo pages."
          }
        ]
      },
      {
        "title": {
          "th": "ข้อมูลตัวอย่างสำหรับ Demo",
          "en": "Demo Data"
        },
        "body": {
          "th": "ข้อมูลทั้งหมดเป็น mock data เพื่อใช้ทดสอบ flow ก่อนเชื่อมต่อ backend จริง",
          "en": "All information is mock data for testing the workflow before backend integration."
        },
        "items": [
          {
            "th": "รองรับภาษาไทยและอังกฤษผ่านปุ่มใน Topbar",
            "en": "Thai and English are supported from the Topbar toggle."
          },
          {
            "th": "รองรับธีมสว่างและมืดผ่าน Theme Toggle",
            "en": "Light and dark themes are supported from the Theme Toggle."
          },
          {
            "th": "Sidebar และปุ่มในหน้าเชื่อมต่อ route จริงทุกหน้า",
            "en": "Sidebar and page buttons connect to real demo routes."
          }
        ]
      },
      {
        "title": {
          "th": "AI Recommendation Logic",
          "en": "AI Recommendation Logic"
        },
        "body": {
          "th": "หลัง Assessment ระบบจะคำนวณคะแนนและ Gap แล้วใช้ AI แนะนำ IDP และคอร์สที่เหมาะสม โดย Employee สามารถเลือกลงเรียนเองได้",
          "en": "After assessment, the system calculates scores and gaps, then uses AI to recommend suitable IDPs and courses. Employees can self-enroll."
        },
        "items": [
          {
            "th": "Competency Gap → AI Insight → Recommended IDP",
            "en": "Competency Gap → AI Insight → Recommended IDP"
          },
          {
            "th": "Competency-Course Mapping → AI Recommended Courses",
            "en": "Competency-Course Mapping → AI Recommended Courses"
          },
          {
            "th": "Employee Self-enrollment + Manager Tracking",
            "en": "Employee self-enrollment + manager tracking"
          }
        ]
      }
    ],
    "rows": [
      {
        "name": "Create Impact",
        "status": "Strength",
        "owner": "Core",
        "progress": "3.8/4"
      },
      {
        "name": "Take Ownership",
        "status": "Medium Gap",
        "owner": "Core",
        "progress": "2.7/4"
      },
      {
        "name": "Project Execution",
        "status": "High Gap",
        "owner": "Functional",
        "progress": "2.0/4"
      }
    ],
    "actions": [
      {
        "label": {
          "th": "จัดการ Indicator",
          "en": "Manage Indicators"
        },
        "href": "/admin/competency-management/behavioral-indicator"
      },
      {
        "label": {
          "th": "Expected Level",
          "en": "Expected Level"
        },
        "href": "/admin/competency-management/expected-level"
      },
      {
        "label": {
          "th": "Weighting",
          "en": "Weighting"
        },
        "href": "/admin/competency-management/weighting-setting"
      }
    ],
    "tags": [
      "competency",
      "management"
    ]
  },
  "admin-competency-management-competency-detail": {
    "id": "admin-competency-management-competency-detail",
    "role": "admin",
    "path": "/admin/competency-management/competency-detail",
    "title": {
      "th": "รายละเอียดสมรรถนะ",
      "en": "Competency Detail"
    },
    "description": {
      "th": "หน้ารายละเอียดสมรรถนะสำหรับผู้ดูแลระบบ ใช้บริหารข้อมูล ติดตามสถานะ และจัดการข้อมูลตัวอย่างสำหรับ demo",
      "en": "Competency Detail page for admins to manage data, monitor status, and operate the demo workflow."
    },
    "kpis": [
      {
        "label": {
          "th": "Average Score",
          "en": "Average Score"
        },
        "value": "3.2",
        "trend": "/4"
      },
      {
        "label": {
          "th": "High Gap",
          "en": "High Gap"
        },
        "value": "2",
        "trend": "Priority"
      },
      {
        "label": {
          "th": "Strengths",
          "en": "Strengths"
        },
        "value": "4",
        "trend": "Top"
      },
      {
        "label": {
          "th": "AI Insights",
          "en": "AI Insights"
        },
        "value": "7",
        "trend": "Ready"
      }
    ],
    "sections": [
      {
        "title": {
          "th": "ภาพรวมหน้า",
          "en": "Page Overview"
        },
        "body": {
          "th": "หน้านี้ออกแบบเป็น card-based layout ตามโครง prototype ใช้สำหรับดูข้อมูลสมรรถนะ, การจัดการ พร้อมปุ่มเชื่อมต่อไปยังขั้นตอนถัดไป",
          "en": "This page uses the card-based prototype layout to show competency, management information and continue to the next workflow."
        },
        "items": [
          {
            "th": "แสดง KPI cards ด้านบนเพื่อสรุปสถานะสำคัญ",
            "en": "Top KPI cards summarize important status values."
          },
          {
            "th": "ใช้ตารางหรือการ์ดรายการสำหรับข้อมูลหลัก",
            "en": "Tables or list cards display the main records."
          },
          {
            "th": "มีปุ่ม Action เพื่อกดไปหน้าถัดไปใน Demo",
            "en": "Action buttons navigate to related demo pages."
          }
        ]
      },
      {
        "title": {
          "th": "ข้อมูลตัวอย่างสำหรับ Demo",
          "en": "Demo Data"
        },
        "body": {
          "th": "ข้อมูลทั้งหมดเป็น mock data เพื่อใช้ทดสอบ flow ก่อนเชื่อมต่อ backend จริง",
          "en": "All information is mock data for testing the workflow before backend integration."
        },
        "items": [
          {
            "th": "รองรับภาษาไทยและอังกฤษผ่านปุ่มใน Topbar",
            "en": "Thai and English are supported from the Topbar toggle."
          },
          {
            "th": "รองรับธีมสว่างและมืดผ่าน Theme Toggle",
            "en": "Light and dark themes are supported from the Theme Toggle."
          },
          {
            "th": "Sidebar และปุ่มในหน้าเชื่อมต่อ route จริงทุกหน้า",
            "en": "Sidebar and page buttons connect to real demo routes."
          }
        ]
      },
      {
        "title": {
          "th": "AI Recommendation Logic",
          "en": "AI Recommendation Logic"
        },
        "body": {
          "th": "หลัง Assessment ระบบจะคำนวณคะแนนและ Gap แล้วใช้ AI แนะนำ IDP และคอร์สที่เหมาะสม โดย Employee สามารถเลือกลงเรียนเองได้",
          "en": "After assessment, the system calculates scores and gaps, then uses AI to recommend suitable IDPs and courses. Employees can self-enroll."
        },
        "items": [
          {
            "th": "Competency Gap → AI Insight → Recommended IDP",
            "en": "Competency Gap → AI Insight → Recommended IDP"
          },
          {
            "th": "Competency-Course Mapping → AI Recommended Courses",
            "en": "Competency-Course Mapping → AI Recommended Courses"
          },
          {
            "th": "Employee Self-enrollment + Manager Tracking",
            "en": "Employee self-enrollment + manager tracking"
          }
        ]
      }
    ],
    "rows": [
      {
        "name": "Create Impact",
        "status": "Strength",
        "owner": "Core",
        "progress": "3.8/4"
      },
      {
        "name": "Take Ownership",
        "status": "Medium Gap",
        "owner": "Core",
        "progress": "2.7/4"
      },
      {
        "name": "Project Execution",
        "status": "High Gap",
        "owner": "Functional",
        "progress": "2.0/4"
      }
    ],
    "actions": [
      {
        "label": {
          "th": "จัดการ Indicator",
          "en": "Manage Indicators"
        },
        "href": "/admin/competency-management/behavioral-indicator"
      },
      {
        "label": {
          "th": "Expected Level",
          "en": "Expected Level"
        },
        "href": "/admin/competency-management/expected-level"
      },
      {
        "label": {
          "th": "Weighting",
          "en": "Weighting"
        },
        "href": "/admin/competency-management/weighting-setting"
      }
    ],
    "tags": [
      "competency",
      "management"
    ]
  },
  "admin-competency-management-behavioral-indicator": {
    "id": "admin-competency-management-behavioral-indicator",
    "role": "admin",
    "path": "/admin/competency-management/behavioral-indicator",
    "title": {
      "th": "ตัวชี้วัดพฤติกรรม",
      "en": "Behavioral Indicator"
    },
    "description": {
      "th": "หน้าตัวชี้วัดพฤติกรรมสำหรับผู้ดูแลระบบ ใช้บริหารข้อมูล ติดตามสถานะ และจัดการข้อมูลตัวอย่างสำหรับ demo",
      "en": "Behavioral Indicator page for admins to manage data, monitor status, and operate the demo workflow."
    },
    "kpis": [
      {
        "label": {
          "th": "Average Score",
          "en": "Average Score"
        },
        "value": "3.2",
        "trend": "/4"
      },
      {
        "label": {
          "th": "High Gap",
          "en": "High Gap"
        },
        "value": "2",
        "trend": "Priority"
      },
      {
        "label": {
          "th": "Strengths",
          "en": "Strengths"
        },
        "value": "4",
        "trend": "Top"
      },
      {
        "label": {
          "th": "AI Insights",
          "en": "AI Insights"
        },
        "value": "7",
        "trend": "Ready"
      }
    ],
    "sections": [
      {
        "title": {
          "th": "ภาพรวมหน้า",
          "en": "Page Overview"
        },
        "body": {
          "th": "หน้านี้ออกแบบเป็น card-based layout ตามโครง prototype ใช้สำหรับดูข้อมูลสมรรถนะ, การจัดการ พร้อมปุ่มเชื่อมต่อไปยังขั้นตอนถัดไป",
          "en": "This page uses the card-based prototype layout to show competency, management information and continue to the next workflow."
        },
        "items": [
          {
            "th": "แสดง KPI cards ด้านบนเพื่อสรุปสถานะสำคัญ",
            "en": "Top KPI cards summarize important status values."
          },
          {
            "th": "ใช้ตารางหรือการ์ดรายการสำหรับข้อมูลหลัก",
            "en": "Tables or list cards display the main records."
          },
          {
            "th": "มีปุ่ม Action เพื่อกดไปหน้าถัดไปใน Demo",
            "en": "Action buttons navigate to related demo pages."
          }
        ]
      },
      {
        "title": {
          "th": "ข้อมูลตัวอย่างสำหรับ Demo",
          "en": "Demo Data"
        },
        "body": {
          "th": "ข้อมูลทั้งหมดเป็น mock data เพื่อใช้ทดสอบ flow ก่อนเชื่อมต่อ backend จริง",
          "en": "All information is mock data for testing the workflow before backend integration."
        },
        "items": [
          {
            "th": "รองรับภาษาไทยและอังกฤษผ่านปุ่มใน Topbar",
            "en": "Thai and English are supported from the Topbar toggle."
          },
          {
            "th": "รองรับธีมสว่างและมืดผ่าน Theme Toggle",
            "en": "Light and dark themes are supported from the Theme Toggle."
          },
          {
            "th": "Sidebar และปุ่มในหน้าเชื่อมต่อ route จริงทุกหน้า",
            "en": "Sidebar and page buttons connect to real demo routes."
          }
        ]
      },
      {
        "title": {
          "th": "AI Recommendation Logic",
          "en": "AI Recommendation Logic"
        },
        "body": {
          "th": "หลัง Assessment ระบบจะคำนวณคะแนนและ Gap แล้วใช้ AI แนะนำ IDP และคอร์สที่เหมาะสม โดย Employee สามารถเลือกลงเรียนเองได้",
          "en": "After assessment, the system calculates scores and gaps, then uses AI to recommend suitable IDPs and courses. Employees can self-enroll."
        },
        "items": [
          {
            "th": "Competency Gap → AI Insight → Recommended IDP",
            "en": "Competency Gap → AI Insight → Recommended IDP"
          },
          {
            "th": "Competency-Course Mapping → AI Recommended Courses",
            "en": "Competency-Course Mapping → AI Recommended Courses"
          },
          {
            "th": "Employee Self-enrollment + Manager Tracking",
            "en": "Employee self-enrollment + manager tracking"
          }
        ]
      }
    ],
    "rows": [
      {
        "name": "Create Impact",
        "status": "Strength",
        "owner": "Core",
        "progress": "3.8/4"
      },
      {
        "name": "Take Ownership",
        "status": "Medium Gap",
        "owner": "Core",
        "progress": "2.7/4"
      },
      {
        "name": "Project Execution",
        "status": "High Gap",
        "owner": "Functional",
        "progress": "2.0/4"
      }
    ],
    "actions": [
      {
        "label": {
          "th": "จัดการ Indicator",
          "en": "Manage Indicators"
        },
        "href": "/admin/competency-management/behavioral-indicator"
      },
      {
        "label": {
          "th": "Expected Level",
          "en": "Expected Level"
        },
        "href": "/admin/competency-management/expected-level"
      },
      {
        "label": {
          "th": "Weighting",
          "en": "Weighting"
        },
        "href": "/admin/competency-management/weighting-setting"
      }
    ],
    "tags": [
      "competency",
      "management"
    ]
  },
  "admin-competency-management-expected-level": {
    "id": "admin-competency-management-expected-level",
    "role": "admin",
    "path": "/admin/competency-management/expected-level",
    "title": {
      "th": "ระดับที่คาดหวัง",
      "en": "Expected Level"
    },
    "description": {
      "th": "หน้าระดับที่คาดหวังสำหรับผู้ดูแลระบบ ใช้บริหารข้อมูล ติดตามสถานะ และจัดการข้อมูลตัวอย่างสำหรับ demo",
      "en": "Expected Level page for admins to manage data, monitor status, and operate the demo workflow."
    },
    "kpis": [
      {
        "label": {
          "th": "Average Score",
          "en": "Average Score"
        },
        "value": "3.2",
        "trend": "/4"
      },
      {
        "label": {
          "th": "High Gap",
          "en": "High Gap"
        },
        "value": "2",
        "trend": "Priority"
      },
      {
        "label": {
          "th": "Strengths",
          "en": "Strengths"
        },
        "value": "4",
        "trend": "Top"
      },
      {
        "label": {
          "th": "AI Insights",
          "en": "AI Insights"
        },
        "value": "7",
        "trend": "Ready"
      }
    ],
    "sections": [
      {
        "title": {
          "th": "ภาพรวมหน้า",
          "en": "Page Overview"
        },
        "body": {
          "th": "หน้านี้ออกแบบเป็น card-based layout ตามโครง prototype ใช้สำหรับดูข้อมูลสมรรถนะ, การจัดการ พร้อมปุ่มเชื่อมต่อไปยังขั้นตอนถัดไป",
          "en": "This page uses the card-based prototype layout to show competency, management information and continue to the next workflow."
        },
        "items": [
          {
            "th": "แสดง KPI cards ด้านบนเพื่อสรุปสถานะสำคัญ",
            "en": "Top KPI cards summarize important status values."
          },
          {
            "th": "ใช้ตารางหรือการ์ดรายการสำหรับข้อมูลหลัก",
            "en": "Tables or list cards display the main records."
          },
          {
            "th": "มีปุ่ม Action เพื่อกดไปหน้าถัดไปใน Demo",
            "en": "Action buttons navigate to related demo pages."
          }
        ]
      },
      {
        "title": {
          "th": "ข้อมูลตัวอย่างสำหรับ Demo",
          "en": "Demo Data"
        },
        "body": {
          "th": "ข้อมูลทั้งหมดเป็น mock data เพื่อใช้ทดสอบ flow ก่อนเชื่อมต่อ backend จริง",
          "en": "All information is mock data for testing the workflow before backend integration."
        },
        "items": [
          {
            "th": "รองรับภาษาไทยและอังกฤษผ่านปุ่มใน Topbar",
            "en": "Thai and English are supported from the Topbar toggle."
          },
          {
            "th": "รองรับธีมสว่างและมืดผ่าน Theme Toggle",
            "en": "Light and dark themes are supported from the Theme Toggle."
          },
          {
            "th": "Sidebar และปุ่มในหน้าเชื่อมต่อ route จริงทุกหน้า",
            "en": "Sidebar and page buttons connect to real demo routes."
          }
        ]
      },
      {
        "title": {
          "th": "AI Recommendation Logic",
          "en": "AI Recommendation Logic"
        },
        "body": {
          "th": "หลัง Assessment ระบบจะคำนวณคะแนนและ Gap แล้วใช้ AI แนะนำ IDP และคอร์สที่เหมาะสม โดย Employee สามารถเลือกลงเรียนเองได้",
          "en": "After assessment, the system calculates scores and gaps, then uses AI to recommend suitable IDPs and courses. Employees can self-enroll."
        },
        "items": [
          {
            "th": "Competency Gap → AI Insight → Recommended IDP",
            "en": "Competency Gap → AI Insight → Recommended IDP"
          },
          {
            "th": "Competency-Course Mapping → AI Recommended Courses",
            "en": "Competency-Course Mapping → AI Recommended Courses"
          },
          {
            "th": "Employee Self-enrollment + Manager Tracking",
            "en": "Employee self-enrollment + manager tracking"
          }
        ]
      }
    ],
    "rows": [
      {
        "name": "Create Impact",
        "status": "Strength",
        "owner": "Core",
        "progress": "3.8/4"
      },
      {
        "name": "Take Ownership",
        "status": "Medium Gap",
        "owner": "Core",
        "progress": "2.7/4"
      },
      {
        "name": "Project Execution",
        "status": "High Gap",
        "owner": "Functional",
        "progress": "2.0/4"
      }
    ],
    "actions": [
      {
        "label": {
          "th": "จัดการ Indicator",
          "en": "Manage Indicators"
        },
        "href": "/admin/competency-management/behavioral-indicator"
      },
      {
        "label": {
          "th": "Expected Level",
          "en": "Expected Level"
        },
        "href": "/admin/competency-management/expected-level"
      },
      {
        "label": {
          "th": "Weighting",
          "en": "Weighting"
        },
        "href": "/admin/competency-management/weighting-setting"
      }
    ],
    "tags": [
      "competency",
      "management"
    ]
  },
  "admin-competency-management-weighting-setting": {
    "id": "admin-competency-management-weighting-setting",
    "role": "admin",
    "path": "/admin/competency-management/weighting-setting",
    "title": {
      "th": "ตั้งค่าน้ำหนักคะแนน",
      "en": "Weighting Setting"
    },
    "description": {
      "th": "หน้าตั้งค่าน้ำหนักคะแนนสำหรับผู้ดูแลระบบ ใช้บริหารข้อมูล ติดตามสถานะ และจัดการข้อมูลตัวอย่างสำหรับ demo",
      "en": "Weighting Setting page for admins to manage data, monitor status, and operate the demo workflow."
    },
    "kpis": [
      {
        "label": {
          "th": "Average Score",
          "en": "Average Score"
        },
        "value": "3.2",
        "trend": "/4"
      },
      {
        "label": {
          "th": "High Gap",
          "en": "High Gap"
        },
        "value": "2",
        "trend": "Priority"
      },
      {
        "label": {
          "th": "Strengths",
          "en": "Strengths"
        },
        "value": "4",
        "trend": "Top"
      },
      {
        "label": {
          "th": "AI Insights",
          "en": "AI Insights"
        },
        "value": "7",
        "trend": "Ready"
      }
    ],
    "sections": [
      {
        "title": {
          "th": "ภาพรวมหน้า",
          "en": "Page Overview"
        },
        "body": {
          "th": "หน้านี้ออกแบบเป็น card-based layout ตามโครง prototype ใช้สำหรับดูข้อมูลสมรรถนะ, การตั้งค่า, การจัดการ พร้อมปุ่มเชื่อมต่อไปยังขั้นตอนถัดไป",
          "en": "This page uses the card-based prototype layout to show competency, setting, management information and continue to the next workflow."
        },
        "items": [
          {
            "th": "แสดง KPI cards ด้านบนเพื่อสรุปสถานะสำคัญ",
            "en": "Top KPI cards summarize important status values."
          },
          {
            "th": "ใช้ตารางหรือการ์ดรายการสำหรับข้อมูลหลัก",
            "en": "Tables or list cards display the main records."
          },
          {
            "th": "มีปุ่ม Action เพื่อกดไปหน้าถัดไปใน Demo",
            "en": "Action buttons navigate to related demo pages."
          }
        ]
      },
      {
        "title": {
          "th": "ข้อมูลตัวอย่างสำหรับ Demo",
          "en": "Demo Data"
        },
        "body": {
          "th": "ข้อมูลทั้งหมดเป็น mock data เพื่อใช้ทดสอบ flow ก่อนเชื่อมต่อ backend จริง",
          "en": "All information is mock data for testing the workflow before backend integration."
        },
        "items": [
          {
            "th": "รองรับภาษาไทยและอังกฤษผ่านปุ่มใน Topbar",
            "en": "Thai and English are supported from the Topbar toggle."
          },
          {
            "th": "รองรับธีมสว่างและมืดผ่าน Theme Toggle",
            "en": "Light and dark themes are supported from the Theme Toggle."
          },
          {
            "th": "Sidebar และปุ่มในหน้าเชื่อมต่อ route จริงทุกหน้า",
            "en": "Sidebar and page buttons connect to real demo routes."
          }
        ]
      },
      {
        "title": {
          "th": "AI Recommendation Logic",
          "en": "AI Recommendation Logic"
        },
        "body": {
          "th": "หลัง Assessment ระบบจะคำนวณคะแนนและ Gap แล้วใช้ AI แนะนำ IDP และคอร์สที่เหมาะสม โดย Employee สามารถเลือกลงเรียนเองได้",
          "en": "After assessment, the system calculates scores and gaps, then uses AI to recommend suitable IDPs and courses. Employees can self-enroll."
        },
        "items": [
          {
            "th": "Competency Gap → AI Insight → Recommended IDP",
            "en": "Competency Gap → AI Insight → Recommended IDP"
          },
          {
            "th": "Competency-Course Mapping → AI Recommended Courses",
            "en": "Competency-Course Mapping → AI Recommended Courses"
          },
          {
            "th": "Employee Self-enrollment + Manager Tracking",
            "en": "Employee self-enrollment + manager tracking"
          }
        ]
      }
    ],
    "rows": [
      {
        "name": "Create Impact",
        "status": "Strength",
        "owner": "Core",
        "progress": "3.8/4"
      },
      {
        "name": "Take Ownership",
        "status": "Medium Gap",
        "owner": "Core",
        "progress": "2.7/4"
      },
      {
        "name": "Project Execution",
        "status": "High Gap",
        "owner": "Functional",
        "progress": "2.0/4"
      }
    ],
    "actions": [
      {
        "label": {
          "th": "จัดการ Indicator",
          "en": "Manage Indicators"
        },
        "href": "/admin/competency-management/behavioral-indicator"
      },
      {
        "label": {
          "th": "Expected Level",
          "en": "Expected Level"
        },
        "href": "/admin/competency-management/expected-level"
      },
      {
        "label": {
          "th": "Weighting",
          "en": "Weighting"
        },
        "href": "/admin/competency-management/weighting-setting"
      }
    ],
    "tags": [
      "competency",
      "setting",
      "management"
    ]
  },
  "admin-competency-management-competency-mapping": {
    "id": "admin-competency-management-competency-mapping",
    "role": "admin",
    "path": "/admin/competency-management/competency-mapping",
    "title": {
      "th": "การจับคู่สมรรถนะ",
      "en": "Competency Mapping"
    },
    "description": {
      "th": "หน้าการจับคู่สมรรถนะสำหรับผู้ดูแลระบบ ใช้บริหารข้อมูล ติดตามสถานะ และจัดการข้อมูลตัวอย่างสำหรับ demo",
      "en": "Competency Mapping page for admins to manage data, monitor status, and operate the demo workflow."
    },
    "kpis": [
      {
        "label": {
          "th": "Average Score",
          "en": "Average Score"
        },
        "value": "3.2",
        "trend": "/4"
      },
      {
        "label": {
          "th": "High Gap",
          "en": "High Gap"
        },
        "value": "2",
        "trend": "Priority"
      },
      {
        "label": {
          "th": "Strengths",
          "en": "Strengths"
        },
        "value": "4",
        "trend": "Top"
      },
      {
        "label": {
          "th": "AI Insights",
          "en": "AI Insights"
        },
        "value": "7",
        "trend": "Ready"
      }
    ],
    "sections": [
      {
        "title": {
          "th": "ภาพรวมหน้า",
          "en": "Page Overview"
        },
        "body": {
          "th": "หน้านี้ออกแบบเป็น card-based layout ตามโครง prototype ใช้สำหรับดูข้อมูลสมรรถนะ, การจัดการ พร้อมปุ่มเชื่อมต่อไปยังขั้นตอนถัดไป",
          "en": "This page uses the card-based prototype layout to show competency, management information and continue to the next workflow."
        },
        "items": [
          {
            "th": "แสดง KPI cards ด้านบนเพื่อสรุปสถานะสำคัญ",
            "en": "Top KPI cards summarize important status values."
          },
          {
            "th": "ใช้ตารางหรือการ์ดรายการสำหรับข้อมูลหลัก",
            "en": "Tables or list cards display the main records."
          },
          {
            "th": "มีปุ่ม Action เพื่อกดไปหน้าถัดไปใน Demo",
            "en": "Action buttons navigate to related demo pages."
          }
        ]
      },
      {
        "title": {
          "th": "ข้อมูลตัวอย่างสำหรับ Demo",
          "en": "Demo Data"
        },
        "body": {
          "th": "ข้อมูลทั้งหมดเป็น mock data เพื่อใช้ทดสอบ flow ก่อนเชื่อมต่อ backend จริง",
          "en": "All information is mock data for testing the workflow before backend integration."
        },
        "items": [
          {
            "th": "รองรับภาษาไทยและอังกฤษผ่านปุ่มใน Topbar",
            "en": "Thai and English are supported from the Topbar toggle."
          },
          {
            "th": "รองรับธีมสว่างและมืดผ่าน Theme Toggle",
            "en": "Light and dark themes are supported from the Theme Toggle."
          },
          {
            "th": "Sidebar และปุ่มในหน้าเชื่อมต่อ route จริงทุกหน้า",
            "en": "Sidebar and page buttons connect to real demo routes."
          }
        ]
      },
      {
        "title": {
          "th": "AI Recommendation Logic",
          "en": "AI Recommendation Logic"
        },
        "body": {
          "th": "หลัง Assessment ระบบจะคำนวณคะแนนและ Gap แล้วใช้ AI แนะนำ IDP และคอร์สที่เหมาะสม โดย Employee สามารถเลือกลงเรียนเองได้",
          "en": "After assessment, the system calculates scores and gaps, then uses AI to recommend suitable IDPs and courses. Employees can self-enroll."
        },
        "items": [
          {
            "th": "Competency Gap → AI Insight → Recommended IDP",
            "en": "Competency Gap → AI Insight → Recommended IDP"
          },
          {
            "th": "Competency-Course Mapping → AI Recommended Courses",
            "en": "Competency-Course Mapping → AI Recommended Courses"
          },
          {
            "th": "Employee Self-enrollment + Manager Tracking",
            "en": "Employee self-enrollment + manager tracking"
          }
        ]
      }
    ],
    "rows": [
      {
        "name": "Create Impact",
        "status": "Strength",
        "owner": "Core",
        "progress": "3.8/4"
      },
      {
        "name": "Take Ownership",
        "status": "Medium Gap",
        "owner": "Core",
        "progress": "2.7/4"
      },
      {
        "name": "Project Execution",
        "status": "High Gap",
        "owner": "Functional",
        "progress": "2.0/4"
      }
    ],
    "actions": [
      {
        "label": {
          "th": "จัดการ Indicator",
          "en": "Manage Indicators"
        },
        "href": "/admin/competency-management/behavioral-indicator"
      },
      {
        "label": {
          "th": "Expected Level",
          "en": "Expected Level"
        },
        "href": "/admin/competency-management/expected-level"
      },
      {
        "label": {
          "th": "Weighting",
          "en": "Weighting"
        },
        "href": "/admin/competency-management/weighting-setting"
      }
    ],
    "tags": [
      "competency",
      "management"
    ]
  },
  "admin-assessment-management": {
    "id": "admin-assessment-management",
    "role": "admin",
    "path": "/admin/assessment-management",
    "title": {
      "th": "จัดการการประเมิน",
      "en": "Assessment Management"
    },
    "description": {
      "th": "หน้าจัดการการประเมินสำหรับผู้ดูแลระบบ ใช้บริหารข้อมูล ติดตามสถานะ และจัดการข้อมูลตัวอย่างสำหรับ demo โดย Admin เป็นผู้ assign เฉพาะ Assessment",
      "en": "Assessment Management page for admins to manage data, monitor status, and operate the demo workflow. Assessment assignment is controlled by Admin."
    },
    "kpis": [
      {
        "label": {
          "th": "รอบปัจจุบัน",
          "en": "Active Cycle"
        },
        "value": "Q2/2026",
        "trend": "Active"
      },
      {
        "label": {
          "th": "ทำเสร็จแล้ว",
          "en": "Completed"
        },
        "value": "18",
        "trend": "+4"
      },
      {
        "label": {
          "th": "รอดำเนินการ",
          "en": "Pending"
        },
        "value": "6",
        "trend": "Due soon"
      },
      {
        "label": {
          "th": "เกินกำหนด",
          "en": "Overdue"
        },
        "value": "2",
        "trend": "Alert"
      }
    ],
    "sections": [
      {
        "title": {
          "th": "ภาพรวมหน้า",
          "en": "Page Overview"
        },
        "body": {
          "th": "หน้านี้ออกแบบเป็น card-based layout ตามโครง prototype ใช้สำหรับดูข้อมูลการประเมิน, การจัดการ พร้อมปุ่มเชื่อมต่อไปยังขั้นตอนถัดไป",
          "en": "This page uses the card-based prototype layout to show assessment, management information and continue to the next workflow."
        },
        "items": [
          {
            "th": "แสดง KPI cards ด้านบนเพื่อสรุปสถานะสำคัญ",
            "en": "Top KPI cards summarize important status values."
          },
          {
            "th": "ใช้ตารางหรือการ์ดรายการสำหรับข้อมูลหลัก",
            "en": "Tables or list cards display the main records."
          },
          {
            "th": "มีปุ่ม Action เพื่อกดไปหน้าถัดไปใน Demo",
            "en": "Action buttons navigate to related demo pages."
          }
        ]
      },
      {
        "title": {
          "th": "ข้อมูลตัวอย่างสำหรับ Demo",
          "en": "Demo Data"
        },
        "body": {
          "th": "ข้อมูลทั้งหมดเป็น mock data เพื่อใช้ทดสอบ flow ก่อนเชื่อมต่อ backend จริง",
          "en": "All information is mock data for testing the workflow before backend integration."
        },
        "items": [
          {
            "th": "รองรับภาษาไทยและอังกฤษผ่านปุ่มใน Topbar",
            "en": "Thai and English are supported from the Topbar toggle."
          },
          {
            "th": "รองรับธีมสว่างและมืดผ่าน Theme Toggle",
            "en": "Light and dark themes are supported from the Theme Toggle."
          },
          {
            "th": "Sidebar และปุ่มในหน้าเชื่อมต่อ route จริงทุกหน้า",
            "en": "Sidebar and page buttons connect to real demo routes."
          }
        ]
      },
      {
        "title": {
          "th": "Admin Assignment Scope",
          "en": "Admin Assignment Scope"
        },
        "body": {
          "th": "Admin จะ assign เฉพาะ Assessment ส่วน IDP และ Course เป็นการแนะนำจาก AI และการลงเรียนเองของ Employee",
          "en": "Admin assigns assessments only. IDP and courses are driven by AI recommendations and employee self-enrollment."
        },
        "items": [
          {
            "th": "สร้างรอบประเมิน",
            "en": "Create assessment cycles"
          },
          {
            "th": "Assign Assessment",
            "en": "Assign assessments"
          },
          {
            "th": "ติดตาม completion และส่ง reminder",
            "en": "Monitor completion and send reminders"
          }
        ]
      }
    ],
    "rows": [
      {
        "name": "Core Competency Assessment",
        "status": "In Progress",
        "owner": "Nattawan",
        "progress": "60%"
      },
      {
        "name": "Functional Skill Assessment",
        "status": "Pending",
        "owner": "Somchai",
        "progress": "0%"
      },
      {
        "name": "Manager Evaluation",
        "status": "Completed",
        "owner": "Manager",
        "progress": "100%"
      }
    ],
    "actions": [
      {
        "label": {
          "th": "สร้างรอบประเมิน",
          "en": "Create Cycle"
        },
        "href": "/admin/assessment-management/create-edit-cycle"
      },
      {
        "label": {
          "th": "Assign Assessment",
          "en": "Assign Assessment"
        },
        "href": "/admin/assessment-management/assessment-assignment"
      },
      {
        "label": {
          "th": "ติดตามผล",
          "en": "Monitor"
        },
        "href": "/admin/assessment-management/assessment-monitoring"
      }
    ],
    "tags": [
      "assessment",
      "management"
    ]
  },
  "admin-assessment-management-assessment-cycle": {
    "id": "admin-assessment-management-assessment-cycle",
    "role": "admin",
    "path": "/admin/assessment-management/assessment-cycle",
    "title": {
      "th": "รอบการประเมิน",
      "en": "Assessment Cycle"
    },
    "description": {
      "th": "หน้ารอบการประเมินสำหรับผู้ดูแลระบบ ใช้บริหารข้อมูล ติดตามสถานะ และจัดการข้อมูลตัวอย่างสำหรับ demo โดย Admin เป็นผู้ assign เฉพาะ Assessment",
      "en": "Assessment Cycle page for admins to manage data, monitor status, and operate the demo workflow. Assessment assignment is controlled by Admin."
    },
    "kpis": [
      {
        "label": {
          "th": "รอบปัจจุบัน",
          "en": "Active Cycle"
        },
        "value": "Q2/2026",
        "trend": "Active"
      },
      {
        "label": {
          "th": "ทำเสร็จแล้ว",
          "en": "Completed"
        },
        "value": "18",
        "trend": "+4"
      },
      {
        "label": {
          "th": "รอดำเนินการ",
          "en": "Pending"
        },
        "value": "6",
        "trend": "Due soon"
      },
      {
        "label": {
          "th": "เกินกำหนด",
          "en": "Overdue"
        },
        "value": "2",
        "trend": "Alert"
      }
    ],
    "sections": [
      {
        "title": {
          "th": "ภาพรวมหน้า",
          "en": "Page Overview"
        },
        "body": {
          "th": "หน้านี้ออกแบบเป็น card-based layout ตามโครง prototype ใช้สำหรับดูข้อมูลการประเมิน, การจัดการ พร้อมปุ่มเชื่อมต่อไปยังขั้นตอนถัดไป",
          "en": "This page uses the card-based prototype layout to show assessment, management information and continue to the next workflow."
        },
        "items": [
          {
            "th": "แสดง KPI cards ด้านบนเพื่อสรุปสถานะสำคัญ",
            "en": "Top KPI cards summarize important status values."
          },
          {
            "th": "ใช้ตารางหรือการ์ดรายการสำหรับข้อมูลหลัก",
            "en": "Tables or list cards display the main records."
          },
          {
            "th": "มีปุ่ม Action เพื่อกดไปหน้าถัดไปใน Demo",
            "en": "Action buttons navigate to related demo pages."
          }
        ]
      },
      {
        "title": {
          "th": "ข้อมูลตัวอย่างสำหรับ Demo",
          "en": "Demo Data"
        },
        "body": {
          "th": "ข้อมูลทั้งหมดเป็น mock data เพื่อใช้ทดสอบ flow ก่อนเชื่อมต่อ backend จริง",
          "en": "All information is mock data for testing the workflow before backend integration."
        },
        "items": [
          {
            "th": "รองรับภาษาไทยและอังกฤษผ่านปุ่มใน Topbar",
            "en": "Thai and English are supported from the Topbar toggle."
          },
          {
            "th": "รองรับธีมสว่างและมืดผ่าน Theme Toggle",
            "en": "Light and dark themes are supported from the Theme Toggle."
          },
          {
            "th": "Sidebar และปุ่มในหน้าเชื่อมต่อ route จริงทุกหน้า",
            "en": "Sidebar and page buttons connect to real demo routes."
          }
        ]
      },
      {
        "title": {
          "th": "Admin Assignment Scope",
          "en": "Admin Assignment Scope"
        },
        "body": {
          "th": "Admin จะ assign เฉพาะ Assessment ส่วน IDP และ Course เป็นการแนะนำจาก AI และการลงเรียนเองของ Employee",
          "en": "Admin assigns assessments only. IDP and courses are driven by AI recommendations and employee self-enrollment."
        },
        "items": [
          {
            "th": "สร้างรอบประเมิน",
            "en": "Create assessment cycles"
          },
          {
            "th": "Assign Assessment",
            "en": "Assign assessments"
          },
          {
            "th": "ติดตาม completion และส่ง reminder",
            "en": "Monitor completion and send reminders"
          }
        ]
      }
    ],
    "rows": [
      {
        "name": "Core Competency Assessment",
        "status": "In Progress",
        "owner": "Nattawan",
        "progress": "60%"
      },
      {
        "name": "Functional Skill Assessment",
        "status": "Pending",
        "owner": "Somchai",
        "progress": "0%"
      },
      {
        "name": "Manager Evaluation",
        "status": "Completed",
        "owner": "Manager",
        "progress": "100%"
      }
    ],
    "actions": [
      {
        "label": {
          "th": "กลับ Dashboard",
          "en": "Back to Dashboard"
        },
        "href": "/admin/dashboard"
      },
      {
        "label": {
          "th": "ดู Reports",
          "en": "View Reports"
        },
        "href": "/admin/reports"
      }
    ],
    "tags": [
      "assessment",
      "management"
    ]
  },
  "admin-assessment-management-create-edit-cycle": {
    "id": "admin-assessment-management-create-edit-cycle",
    "role": "admin",
    "path": "/admin/assessment-management/create-edit-cycle",
    "title": {
      "th": "สร้าง / แก้ไขรอบการประเมิน",
      "en": "Create / Edit Assessment Cycle"
    },
    "description": {
      "th": "หน้าสร้าง / แก้ไขรอบการประเมินสำหรับผู้ดูแลระบบ ใช้บริหารข้อมูล ติดตามสถานะ และจัดการข้อมูลตัวอย่างสำหรับ demo โดย Admin เป็นผู้ assign เฉพาะ Assessment",
      "en": "Create / Edit Assessment Cycle page for admins to manage data, monitor status, and operate the demo workflow. Assessment assignment is controlled by Admin."
    },
    "kpis": [
      {
        "label": {
          "th": "รอบปัจจุบัน",
          "en": "Active Cycle"
        },
        "value": "Q2/2026",
        "trend": "Active"
      },
      {
        "label": {
          "th": "ทำเสร็จแล้ว",
          "en": "Completed"
        },
        "value": "18",
        "trend": "+4"
      },
      {
        "label": {
          "th": "รอดำเนินการ",
          "en": "Pending"
        },
        "value": "6",
        "trend": "Due soon"
      },
      {
        "label": {
          "th": "เกินกำหนด",
          "en": "Overdue"
        },
        "value": "2",
        "trend": "Alert"
      }
    ],
    "sections": [
      {
        "title": {
          "th": "ภาพรวมหน้า",
          "en": "Page Overview"
        },
        "body": {
          "th": "หน้านี้ออกแบบเป็น card-based layout ตามโครง prototype ใช้สำหรับดูข้อมูลการประเมิน, การจัดการ พร้อมปุ่มเชื่อมต่อไปยังขั้นตอนถัดไป",
          "en": "This page uses the card-based prototype layout to show assessment, management information and continue to the next workflow."
        },
        "items": [
          {
            "th": "แสดง KPI cards ด้านบนเพื่อสรุปสถานะสำคัญ",
            "en": "Top KPI cards summarize important status values."
          },
          {
            "th": "ใช้ตารางหรือการ์ดรายการสำหรับข้อมูลหลัก",
            "en": "Tables or list cards display the main records."
          },
          {
            "th": "มีปุ่ม Action เพื่อกดไปหน้าถัดไปใน Demo",
            "en": "Action buttons navigate to related demo pages."
          }
        ]
      },
      {
        "title": {
          "th": "ข้อมูลตัวอย่างสำหรับ Demo",
          "en": "Demo Data"
        },
        "body": {
          "th": "ข้อมูลทั้งหมดเป็น mock data เพื่อใช้ทดสอบ flow ก่อนเชื่อมต่อ backend จริง",
          "en": "All information is mock data for testing the workflow before backend integration."
        },
        "items": [
          {
            "th": "รองรับภาษาไทยและอังกฤษผ่านปุ่มใน Topbar",
            "en": "Thai and English are supported from the Topbar toggle."
          },
          {
            "th": "รองรับธีมสว่างและมืดผ่าน Theme Toggle",
            "en": "Light and dark themes are supported from the Theme Toggle."
          },
          {
            "th": "Sidebar และปุ่มในหน้าเชื่อมต่อ route จริงทุกหน้า",
            "en": "Sidebar and page buttons connect to real demo routes."
          }
        ]
      },
      {
        "title": {
          "th": "Admin Assignment Scope",
          "en": "Admin Assignment Scope"
        },
        "body": {
          "th": "Admin จะ assign เฉพาะ Assessment ส่วน IDP และ Course เป็นการแนะนำจาก AI และการลงเรียนเองของ Employee",
          "en": "Admin assigns assessments only. IDP and courses are driven by AI recommendations and employee self-enrollment."
        },
        "items": [
          {
            "th": "สร้างรอบประเมิน",
            "en": "Create assessment cycles"
          },
          {
            "th": "Assign Assessment",
            "en": "Assign assessments"
          },
          {
            "th": "ติดตาม completion และส่ง reminder",
            "en": "Monitor completion and send reminders"
          }
        ]
      }
    ],
    "rows": [
      {
        "name": "Core Competency Assessment",
        "status": "In Progress",
        "owner": "Nattawan",
        "progress": "60%"
      },
      {
        "name": "Functional Skill Assessment",
        "status": "Pending",
        "owner": "Somchai",
        "progress": "0%"
      },
      {
        "name": "Manager Evaluation",
        "status": "Completed",
        "owner": "Manager",
        "progress": "100%"
      }
    ],
    "actions": [
      {
        "label": {
          "th": "กลับ Dashboard",
          "en": "Back to Dashboard"
        },
        "href": "/admin/dashboard"
      },
      {
        "label": {
          "th": "ดู Reports",
          "en": "View Reports"
        },
        "href": "/admin/reports"
      }
    ],
    "tags": [
      "assessment",
      "management"
    ]
  },
  "admin-assessment-management-assessment-assignment": {
    "id": "admin-assessment-management-assessment-assignment",
    "role": "admin",
    "path": "/admin/assessment-management/assessment-assignment",
    "title": {
      "th": "มอบหมายการประเมิน",
      "en": "Assessment Assignment"
    },
    "description": {
      "th": "หน้ามอบหมายการประเมินสำหรับผู้ดูแลระบบ ใช้บริหารข้อมูล ติดตามสถานะ และจัดการข้อมูลตัวอย่างสำหรับ demo โดย Admin เป็นผู้ assign เฉพาะ Assessment",
      "en": "Assessment Assignment page for admins to manage data, monitor status, and operate the demo workflow. Assessment assignment is controlled by Admin."
    },
    "kpis": [
      {
        "label": {
          "th": "รอบปัจจุบัน",
          "en": "Active Cycle"
        },
        "value": "Q2/2026",
        "trend": "Active"
      },
      {
        "label": {
          "th": "ทำเสร็จแล้ว",
          "en": "Completed"
        },
        "value": "18",
        "trend": "+4"
      },
      {
        "label": {
          "th": "รอดำเนินการ",
          "en": "Pending"
        },
        "value": "6",
        "trend": "Due soon"
      },
      {
        "label": {
          "th": "เกินกำหนด",
          "en": "Overdue"
        },
        "value": "2",
        "trend": "Alert"
      }
    ],
    "sections": [
      {
        "title": {
          "th": "ภาพรวมหน้า",
          "en": "Page Overview"
        },
        "body": {
          "th": "หน้านี้ออกแบบเป็น card-based layout ตามโครง prototype ใช้สำหรับดูข้อมูลการประเมิน, การจัดการ พร้อมปุ่มเชื่อมต่อไปยังขั้นตอนถัดไป",
          "en": "This page uses the card-based prototype layout to show assessment, management information and continue to the next workflow."
        },
        "items": [
          {
            "th": "แสดง KPI cards ด้านบนเพื่อสรุปสถานะสำคัญ",
            "en": "Top KPI cards summarize important status values."
          },
          {
            "th": "ใช้ตารางหรือการ์ดรายการสำหรับข้อมูลหลัก",
            "en": "Tables or list cards display the main records."
          },
          {
            "th": "มีปุ่ม Action เพื่อกดไปหน้าถัดไปใน Demo",
            "en": "Action buttons navigate to related demo pages."
          }
        ]
      },
      {
        "title": {
          "th": "ข้อมูลตัวอย่างสำหรับ Demo",
          "en": "Demo Data"
        },
        "body": {
          "th": "ข้อมูลทั้งหมดเป็น mock data เพื่อใช้ทดสอบ flow ก่อนเชื่อมต่อ backend จริง",
          "en": "All information is mock data for testing the workflow before backend integration."
        },
        "items": [
          {
            "th": "รองรับภาษาไทยและอังกฤษผ่านปุ่มใน Topbar",
            "en": "Thai and English are supported from the Topbar toggle."
          },
          {
            "th": "รองรับธีมสว่างและมืดผ่าน Theme Toggle",
            "en": "Light and dark themes are supported from the Theme Toggle."
          },
          {
            "th": "Sidebar และปุ่มในหน้าเชื่อมต่อ route จริงทุกหน้า",
            "en": "Sidebar and page buttons connect to real demo routes."
          }
        ]
      },
      {
        "title": {
          "th": "Admin Assignment Scope",
          "en": "Admin Assignment Scope"
        },
        "body": {
          "th": "Admin จะ assign เฉพาะ Assessment ส่วน IDP และ Course เป็นการแนะนำจาก AI และการลงเรียนเองของ Employee",
          "en": "Admin assigns assessments only. IDP and courses are driven by AI recommendations and employee self-enrollment."
        },
        "items": [
          {
            "th": "สร้างรอบประเมิน",
            "en": "Create assessment cycles"
          },
          {
            "th": "Assign Assessment",
            "en": "Assign assessments"
          },
          {
            "th": "ติดตาม completion และส่ง reminder",
            "en": "Monitor completion and send reminders"
          }
        ]
      }
    ],
    "rows": [
      {
        "name": "Core Competency Assessment",
        "status": "In Progress",
        "owner": "Nattawan",
        "progress": "60%"
      },
      {
        "name": "Functional Skill Assessment",
        "status": "Pending",
        "owner": "Somchai",
        "progress": "0%"
      },
      {
        "name": "Manager Evaluation",
        "status": "Completed",
        "owner": "Manager",
        "progress": "100%"
      }
    ],
    "actions": [
      {
        "label": {
          "th": "กลับ Dashboard",
          "en": "Back to Dashboard"
        },
        "href": "/admin/dashboard"
      },
      {
        "label": {
          "th": "ดู Reports",
          "en": "View Reports"
        },
        "href": "/admin/reports"
      }
    ],
    "tags": [
      "assessment",
      "management"
    ]
  },
  "admin-assessment-management-assessment-monitoring": {
    "id": "admin-assessment-management-assessment-monitoring",
    "role": "admin",
    "path": "/admin/assessment-management/assessment-monitoring",
    "title": {
      "th": "ติดตามการประเมิน",
      "en": "Assessment Monitoring"
    },
    "description": {
      "th": "หน้าติดตามการประเมินสำหรับผู้ดูแลระบบ ใช้บริหารข้อมูล ติดตามสถานะ และจัดการข้อมูลตัวอย่างสำหรับ demo โดย Admin เป็นผู้ assign เฉพาะ Assessment",
      "en": "Assessment Monitoring page for admins to manage data, monitor status, and operate the demo workflow. Assessment assignment is controlled by Admin."
    },
    "kpis": [
      {
        "label": {
          "th": "รอบปัจจุบัน",
          "en": "Active Cycle"
        },
        "value": "Q2/2026",
        "trend": "Active"
      },
      {
        "label": {
          "th": "ทำเสร็จแล้ว",
          "en": "Completed"
        },
        "value": "18",
        "trend": "+4"
      },
      {
        "label": {
          "th": "รอดำเนินการ",
          "en": "Pending"
        },
        "value": "6",
        "trend": "Due soon"
      },
      {
        "label": {
          "th": "เกินกำหนด",
          "en": "Overdue"
        },
        "value": "2",
        "trend": "Alert"
      }
    ],
    "sections": [
      {
        "title": {
          "th": "ภาพรวมหน้า",
          "en": "Page Overview"
        },
        "body": {
          "th": "หน้านี้ออกแบบเป็น card-based layout ตามโครง prototype ใช้สำหรับดูข้อมูลการประเมิน, การจัดการ พร้อมปุ่มเชื่อมต่อไปยังขั้นตอนถัดไป",
          "en": "This page uses the card-based prototype layout to show assessment, management information and continue to the next workflow."
        },
        "items": [
          {
            "th": "แสดง KPI cards ด้านบนเพื่อสรุปสถานะสำคัญ",
            "en": "Top KPI cards summarize important status values."
          },
          {
            "th": "ใช้ตารางหรือการ์ดรายการสำหรับข้อมูลหลัก",
            "en": "Tables or list cards display the main records."
          },
          {
            "th": "มีปุ่ม Action เพื่อกดไปหน้าถัดไปใน Demo",
            "en": "Action buttons navigate to related demo pages."
          }
        ]
      },
      {
        "title": {
          "th": "ข้อมูลตัวอย่างสำหรับ Demo",
          "en": "Demo Data"
        },
        "body": {
          "th": "ข้อมูลทั้งหมดเป็น mock data เพื่อใช้ทดสอบ flow ก่อนเชื่อมต่อ backend จริง",
          "en": "All information is mock data for testing the workflow before backend integration."
        },
        "items": [
          {
            "th": "รองรับภาษาไทยและอังกฤษผ่านปุ่มใน Topbar",
            "en": "Thai and English are supported from the Topbar toggle."
          },
          {
            "th": "รองรับธีมสว่างและมืดผ่าน Theme Toggle",
            "en": "Light and dark themes are supported from the Theme Toggle."
          },
          {
            "th": "Sidebar และปุ่มในหน้าเชื่อมต่อ route จริงทุกหน้า",
            "en": "Sidebar and page buttons connect to real demo routes."
          }
        ]
      },
      {
        "title": {
          "th": "Admin Assignment Scope",
          "en": "Admin Assignment Scope"
        },
        "body": {
          "th": "Admin จะ assign เฉพาะ Assessment ส่วน IDP และ Course เป็นการแนะนำจาก AI และการลงเรียนเองของ Employee",
          "en": "Admin assigns assessments only. IDP and courses are driven by AI recommendations and employee self-enrollment."
        },
        "items": [
          {
            "th": "สร้างรอบประเมิน",
            "en": "Create assessment cycles"
          },
          {
            "th": "Assign Assessment",
            "en": "Assign assessments"
          },
          {
            "th": "ติดตาม completion และส่ง reminder",
            "en": "Monitor completion and send reminders"
          }
        ]
      }
    ],
    "rows": [
      {
        "name": "Core Competency Assessment",
        "status": "In Progress",
        "owner": "Nattawan",
        "progress": "60%"
      },
      {
        "name": "Functional Skill Assessment",
        "status": "Pending",
        "owner": "Somchai",
        "progress": "0%"
      },
      {
        "name": "Manager Evaluation",
        "status": "Completed",
        "owner": "Manager",
        "progress": "100%"
      }
    ],
    "actions": [
      {
        "label": {
          "th": "กลับ Dashboard",
          "en": "Back to Dashboard"
        },
        "href": "/admin/dashboard"
      },
      {
        "label": {
          "th": "ดู Reports",
          "en": "View Reports"
        },
        "href": "/admin/reports"
      }
    ],
    "tags": [
      "assessment",
      "management"
    ]
  },
  "admin-assessment-management-assessment-result-overview": {
    "id": "admin-assessment-management-assessment-result-overview",
    "role": "admin",
    "path": "/admin/assessment-management/assessment-result-overview",
    "title": {
      "th": "ภาพรวมผลการประเมิน",
      "en": "Assessment Result Overview"
    },
    "description": {
      "th": "หน้าภาพรวมผลการประเมินสำหรับผู้ดูแลระบบ ใช้บริหารข้อมูล ติดตามสถานะ และจัดการข้อมูลตัวอย่างสำหรับ demo โดย Admin เป็นผู้ assign เฉพาะ Assessment",
      "en": "Assessment Result Overview page for admins to manage data, monitor status, and operate the demo workflow. Assessment assignment is controlled by Admin."
    },
    "kpis": [
      {
        "label": {
          "th": "รอบปัจจุบัน",
          "en": "Active Cycle"
        },
        "value": "Q2/2026",
        "trend": "Active"
      },
      {
        "label": {
          "th": "ทำเสร็จแล้ว",
          "en": "Completed"
        },
        "value": "18",
        "trend": "+4"
      },
      {
        "label": {
          "th": "รอดำเนินการ",
          "en": "Pending"
        },
        "value": "6",
        "trend": "Due soon"
      },
      {
        "label": {
          "th": "เกินกำหนด",
          "en": "Overdue"
        },
        "value": "2",
        "trend": "Alert"
      }
    ],
    "sections": [
      {
        "title": {
          "th": "ภาพรวมหน้า",
          "en": "Page Overview"
        },
        "body": {
          "th": "หน้านี้ออกแบบเป็น card-based layout ตามโครง prototype ใช้สำหรับดูข้อมูลการประเมิน, การจัดการ พร้อมปุ่มเชื่อมต่อไปยังขั้นตอนถัดไป",
          "en": "This page uses the card-based prototype layout to show assessment, management information and continue to the next workflow."
        },
        "items": [
          {
            "th": "แสดง KPI cards ด้านบนเพื่อสรุปสถานะสำคัญ",
            "en": "Top KPI cards summarize important status values."
          },
          {
            "th": "ใช้ตารางหรือการ์ดรายการสำหรับข้อมูลหลัก",
            "en": "Tables or list cards display the main records."
          },
          {
            "th": "มีปุ่ม Action เพื่อกดไปหน้าถัดไปใน Demo",
            "en": "Action buttons navigate to related demo pages."
          }
        ]
      },
      {
        "title": {
          "th": "ข้อมูลตัวอย่างสำหรับ Demo",
          "en": "Demo Data"
        },
        "body": {
          "th": "ข้อมูลทั้งหมดเป็น mock data เพื่อใช้ทดสอบ flow ก่อนเชื่อมต่อ backend จริง",
          "en": "All information is mock data for testing the workflow before backend integration."
        },
        "items": [
          {
            "th": "รองรับภาษาไทยและอังกฤษผ่านปุ่มใน Topbar",
            "en": "Thai and English are supported from the Topbar toggle."
          },
          {
            "th": "รองรับธีมสว่างและมืดผ่าน Theme Toggle",
            "en": "Light and dark themes are supported from the Theme Toggle."
          },
          {
            "th": "Sidebar และปุ่มในหน้าเชื่อมต่อ route จริงทุกหน้า",
            "en": "Sidebar and page buttons connect to real demo routes."
          }
        ]
      },
      {
        "title": {
          "th": "Admin Assignment Scope",
          "en": "Admin Assignment Scope"
        },
        "body": {
          "th": "Admin จะ assign เฉพาะ Assessment ส่วน IDP และ Course เป็นการแนะนำจาก AI และการลงเรียนเองของ Employee",
          "en": "Admin assigns assessments only. IDP and courses are driven by AI recommendations and employee self-enrollment."
        },
        "items": [
          {
            "th": "สร้างรอบประเมิน",
            "en": "Create assessment cycles"
          },
          {
            "th": "Assign Assessment",
            "en": "Assign assessments"
          },
          {
            "th": "ติดตาม completion และส่ง reminder",
            "en": "Monitor completion and send reminders"
          }
        ]
      }
    ],
    "rows": [
      {
        "name": "Core Competency Assessment",
        "status": "In Progress",
        "owner": "Nattawan",
        "progress": "60%"
      },
      {
        "name": "Functional Skill Assessment",
        "status": "Pending",
        "owner": "Somchai",
        "progress": "0%"
      },
      {
        "name": "Manager Evaluation",
        "status": "Completed",
        "owner": "Manager",
        "progress": "100%"
      }
    ],
    "actions": [
      {
        "label": {
          "th": "กลับ Dashboard",
          "en": "Back to Dashboard"
        },
        "href": "/admin/dashboard"
      },
      {
        "label": {
          "th": "ดู Reports",
          "en": "View Reports"
        },
        "href": "/admin/reports"
      }
    ],
    "tags": [
      "assessment",
      "management"
    ]
  },
  "admin-idp-management": {
    "id": "admin-idp-management",
    "role": "admin",
    "path": "/admin/idp-management",
    "title": {
      "th": "จัดการ IDP",
      "en": "IDP Management"
    },
    "description": {
      "th": "หน้าจัดการ IDPสำหรับผู้ดูแลระบบ ใช้บริหารข้อมูล ติดตามสถานะ และจัดการข้อมูลตัวอย่างสำหรับ demo โดยรองรับ AI วิเคราะห์ Gap และแนะนำ IDP / คอร์สเรียนอัตโนมัติ",
      "en": "IDP Management page for admins to manage data, monitor status, and operate the demo workflow. It includes AI gap analysis and automatic IDP/course recommendations."
    },
    "kpis": [
      {
        "label": {
          "th": "AI Recommended",
          "en": "AI Recommended"
        },
        "value": "5",
        "trend": "Plans"
      },
      {
        "label": {
          "th": "In Progress",
          "en": "In Progress"
        },
        "value": "68%",
        "trend": "+15%"
      },
      {
        "label": {
          "th": "Evidence",
          "en": "Evidence"
        },
        "value": "12",
        "trend": "Files"
      },
      {
        "label": {
          "th": "Overdue",
          "en": "Overdue"
        },
        "value": "1",
        "trend": "Need review"
      }
    ],
    "sections": [
      {
        "title": {
          "th": "ภาพรวมหน้า",
          "en": "Page Overview"
        },
        "body": {
          "th": "หน้านี้ออกแบบเป็น card-based layout ตามโครง prototype ใช้สำหรับดูข้อมูลแผนพัฒนา, การจัดการ พร้อมปุ่มเชื่อมต่อไปยังขั้นตอนถัดไป",
          "en": "This page uses the card-based prototype layout to show individual development plan, management information and continue to the next workflow."
        },
        "items": [
          {
            "th": "แสดง KPI cards ด้านบนเพื่อสรุปสถานะสำคัญ",
            "en": "Top KPI cards summarize important status values."
          },
          {
            "th": "ใช้ตารางหรือการ์ดรายการสำหรับข้อมูลหลัก",
            "en": "Tables or list cards display the main records."
          },
          {
            "th": "มีปุ่ม Action เพื่อกดไปหน้าถัดไปใน Demo",
            "en": "Action buttons navigate to related demo pages."
          }
        ]
      },
      {
        "title": {
          "th": "ข้อมูลตัวอย่างสำหรับ Demo",
          "en": "Demo Data"
        },
        "body": {
          "th": "ข้อมูลทั้งหมดเป็น mock data เพื่อใช้ทดสอบ flow ก่อนเชื่อมต่อ backend จริง",
          "en": "All information is mock data for testing the workflow before backend integration."
        },
        "items": [
          {
            "th": "รองรับภาษาไทยและอังกฤษผ่านปุ่มใน Topbar",
            "en": "Thai and English are supported from the Topbar toggle."
          },
          {
            "th": "รองรับธีมสว่างและมืดผ่าน Theme Toggle",
            "en": "Light and dark themes are supported from the Theme Toggle."
          },
          {
            "th": "Sidebar และปุ่มในหน้าเชื่อมต่อ route จริงทุกหน้า",
            "en": "Sidebar and page buttons connect to real demo routes."
          }
        ]
      },
      {
        "title": {
          "th": "AI Recommendation Logic",
          "en": "AI Recommendation Logic"
        },
        "body": {
          "th": "หลัง Assessment ระบบจะคำนวณคะแนนและ Gap แล้วใช้ AI แนะนำ IDP และคอร์สที่เหมาะสม โดย Employee สามารถเลือกลงเรียนเองได้",
          "en": "After assessment, the system calculates scores and gaps, then uses AI to recommend suitable IDPs and courses. Employees can self-enroll."
        },
        "items": [
          {
            "th": "Competency Gap → AI Insight → Recommended IDP",
            "en": "Competency Gap → AI Insight → Recommended IDP"
          },
          {
            "th": "Competency-Course Mapping → AI Recommended Courses",
            "en": "Competency-Course Mapping → AI Recommended Courses"
          },
          {
            "th": "Employee Self-enrollment + Manager Tracking",
            "en": "Employee self-enrollment + manager tracking"
          }
        ]
      }
    ],
    "rows": [
      {
        "name": "Project Planning Development",
        "status": "In Progress",
        "owner": "AI Recommended",
        "progress": "65%"
      },
      {
        "name": "Coaching: Take Ownership",
        "status": "Not Started",
        "owner": "Manager",
        "progress": "0%"
      },
      {
        "name": "OJT: Quality Delivery",
        "status": "Completed",
        "owner": "Employee",
        "progress": "100%"
      }
    ],
    "actions": [
      {
        "label": {
          "th": "ดู AI Recommended IDP",
          "en": "View AI Recommended IDP"
        },
        "href": "/admin/idp-management/ai-recommended-idp"
      },
      {
        "label": {
          "th": "ติดตาม IDP",
          "en": "Track IDP"
        },
        "href": "/admin/idp-management/idp-progress-tracking"
      },
      {
        "label": {
          "th": "ตรวจ Evidence",
          "en": "Review Evidence"
        },
        "href": "/admin/idp-management/evidence-review"
      }
    ],
    "tags": [
      "individual development plan",
      "management"
    ]
  },
  "admin-idp-management-ai-recommended-idp": {
    "id": "admin-idp-management-ai-recommended-idp",
    "role": "admin",
    "path": "/admin/idp-management/ai-recommended-idp",
    "title": {
      "th": "ภาพรวม IDP ที่ AI แนะนำ",
      "en": "AI Recommended IDP Overview"
    },
    "description": {
      "th": "หน้าภาพรวม IDP ที่ AI แนะนำสำหรับผู้ดูแลระบบ ใช้บริหารข้อมูล ติดตามสถานะ และจัดการข้อมูลตัวอย่างสำหรับ demo โดยรองรับ AI วิเคราะห์ Gap และแนะนำ IDP / คอร์สเรียนอัตโนมัติ",
      "en": "AI Recommended IDP Overview page for admins to manage data, monitor status, and operate the demo workflow. It includes AI gap analysis and automatic IDP/course recommendations."
    },
    "kpis": [
      {
        "label": {
          "th": "AI Recommended",
          "en": "AI Recommended"
        },
        "value": "5",
        "trend": "Plans"
      },
      {
        "label": {
          "th": "In Progress",
          "en": "In Progress"
        },
        "value": "68%",
        "trend": "+15%"
      },
      {
        "label": {
          "th": "Evidence",
          "en": "Evidence"
        },
        "value": "12",
        "trend": "Files"
      },
      {
        "label": {
          "th": "Overdue",
          "en": "Overdue"
        },
        "value": "1",
        "trend": "Need review"
      }
    ],
    "sections": [
      {
        "title": {
          "th": "ภาพรวมหน้า",
          "en": "Page Overview"
        },
        "body": {
          "th": "หน้านี้ออกแบบเป็น card-based layout ตามโครง prototype ใช้สำหรับดูข้อมูลแผนพัฒนา, การจัดการ พร้อมปุ่มเชื่อมต่อไปยังขั้นตอนถัดไป",
          "en": "This page uses the card-based prototype layout to show individual development plan, management information and continue to the next workflow."
        },
        "items": [
          {
            "th": "แสดง KPI cards ด้านบนเพื่อสรุปสถานะสำคัญ",
            "en": "Top KPI cards summarize important status values."
          },
          {
            "th": "ใช้ตารางหรือการ์ดรายการสำหรับข้อมูลหลัก",
            "en": "Tables or list cards display the main records."
          },
          {
            "th": "มีปุ่ม Action เพื่อกดไปหน้าถัดไปใน Demo",
            "en": "Action buttons navigate to related demo pages."
          }
        ]
      },
      {
        "title": {
          "th": "ข้อมูลตัวอย่างสำหรับ Demo",
          "en": "Demo Data"
        },
        "body": {
          "th": "ข้อมูลทั้งหมดเป็น mock data เพื่อใช้ทดสอบ flow ก่อนเชื่อมต่อ backend จริง",
          "en": "All information is mock data for testing the workflow before backend integration."
        },
        "items": [
          {
            "th": "รองรับภาษาไทยและอังกฤษผ่านปุ่มใน Topbar",
            "en": "Thai and English are supported from the Topbar toggle."
          },
          {
            "th": "รองรับธีมสว่างและมืดผ่าน Theme Toggle",
            "en": "Light and dark themes are supported from the Theme Toggle."
          },
          {
            "th": "Sidebar และปุ่มในหน้าเชื่อมต่อ route จริงทุกหน้า",
            "en": "Sidebar and page buttons connect to real demo routes."
          }
        ]
      },
      {
        "title": {
          "th": "AI Recommendation Logic",
          "en": "AI Recommendation Logic"
        },
        "body": {
          "th": "หลัง Assessment ระบบจะคำนวณคะแนนและ Gap แล้วใช้ AI แนะนำ IDP และคอร์สที่เหมาะสม โดย Employee สามารถเลือกลงเรียนเองได้",
          "en": "After assessment, the system calculates scores and gaps, then uses AI to recommend suitable IDPs and courses. Employees can self-enroll."
        },
        "items": [
          {
            "th": "Competency Gap → AI Insight → Recommended IDP",
            "en": "Competency Gap → AI Insight → Recommended IDP"
          },
          {
            "th": "Competency-Course Mapping → AI Recommended Courses",
            "en": "Competency-Course Mapping → AI Recommended Courses"
          },
          {
            "th": "Employee Self-enrollment + Manager Tracking",
            "en": "Employee self-enrollment + manager tracking"
          }
        ]
      }
    ],
    "rows": [
      {
        "name": "Project Planning Development",
        "status": "In Progress",
        "owner": "AI Recommended",
        "progress": "65%"
      },
      {
        "name": "Coaching: Take Ownership",
        "status": "Not Started",
        "owner": "Manager",
        "progress": "0%"
      },
      {
        "name": "OJT: Quality Delivery",
        "status": "Completed",
        "owner": "Employee",
        "progress": "100%"
      }
    ],
    "actions": [
      {
        "label": {
          "th": "ดู AI Recommended IDP",
          "en": "View AI Recommended IDP"
        },
        "href": "/admin/idp-management/ai-recommended-idp"
      },
      {
        "label": {
          "th": "ติดตาม IDP",
          "en": "Track IDP"
        },
        "href": "/admin/idp-management/idp-progress-tracking"
      },
      {
        "label": {
          "th": "ตรวจ Evidence",
          "en": "Review Evidence"
        },
        "href": "/admin/idp-management/evidence-review"
      }
    ],
    "tags": [
      "individual development plan",
      "management"
    ]
  },
  "admin-idp-management-idp-activity-setting": {
    "id": "admin-idp-management-idp-activity-setting",
    "role": "admin",
    "path": "/admin/idp-management/idp-activity-setting",
    "title": {
      "th": "ตั้งค่ากิจกรรม IDP",
      "en": "IDP Activity Setting"
    },
    "description": {
      "th": "หน้าตั้งค่ากิจกรรม IDPสำหรับผู้ดูแลระบบ ใช้บริหารข้อมูล ติดตามสถานะ และจัดการข้อมูลตัวอย่างสำหรับ demo โดยรองรับ AI วิเคราะห์ Gap และแนะนำ IDP / คอร์สเรียนอัตโนมัติ",
      "en": "IDP Activity Setting page for admins to manage data, monitor status, and operate the demo workflow. It includes AI gap analysis and automatic IDP/course recommendations."
    },
    "kpis": [
      {
        "label": {
          "th": "AI Recommended",
          "en": "AI Recommended"
        },
        "value": "5",
        "trend": "Plans"
      },
      {
        "label": {
          "th": "In Progress",
          "en": "In Progress"
        },
        "value": "68%",
        "trend": "+15%"
      },
      {
        "label": {
          "th": "Evidence",
          "en": "Evidence"
        },
        "value": "12",
        "trend": "Files"
      },
      {
        "label": {
          "th": "Overdue",
          "en": "Overdue"
        },
        "value": "1",
        "trend": "Need review"
      }
    ],
    "sections": [
      {
        "title": {
          "th": "ภาพรวมหน้า",
          "en": "Page Overview"
        },
        "body": {
          "th": "หน้านี้ออกแบบเป็น card-based layout ตามโครง prototype ใช้สำหรับดูข้อมูลแผนพัฒนา, การตั้งค่า, การจัดการ พร้อมปุ่มเชื่อมต่อไปยังขั้นตอนถัดไป",
          "en": "This page uses the card-based prototype layout to show individual development plan, setting, management information and continue to the next workflow."
        },
        "items": [
          {
            "th": "แสดง KPI cards ด้านบนเพื่อสรุปสถานะสำคัญ",
            "en": "Top KPI cards summarize important status values."
          },
          {
            "th": "ใช้ตารางหรือการ์ดรายการสำหรับข้อมูลหลัก",
            "en": "Tables or list cards display the main records."
          },
          {
            "th": "มีปุ่ม Action เพื่อกดไปหน้าถัดไปใน Demo",
            "en": "Action buttons navigate to related demo pages."
          }
        ]
      },
      {
        "title": {
          "th": "ข้อมูลตัวอย่างสำหรับ Demo",
          "en": "Demo Data"
        },
        "body": {
          "th": "ข้อมูลทั้งหมดเป็น mock data เพื่อใช้ทดสอบ flow ก่อนเชื่อมต่อ backend จริง",
          "en": "All information is mock data for testing the workflow before backend integration."
        },
        "items": [
          {
            "th": "รองรับภาษาไทยและอังกฤษผ่านปุ่มใน Topbar",
            "en": "Thai and English are supported from the Topbar toggle."
          },
          {
            "th": "รองรับธีมสว่างและมืดผ่าน Theme Toggle",
            "en": "Light and dark themes are supported from the Theme Toggle."
          },
          {
            "th": "Sidebar และปุ่มในหน้าเชื่อมต่อ route จริงทุกหน้า",
            "en": "Sidebar and page buttons connect to real demo routes."
          }
        ]
      },
      {
        "title": {
          "th": "AI Recommendation Logic",
          "en": "AI Recommendation Logic"
        },
        "body": {
          "th": "หลัง Assessment ระบบจะคำนวณคะแนนและ Gap แล้วใช้ AI แนะนำ IDP และคอร์สที่เหมาะสม โดย Employee สามารถเลือกลงเรียนเองได้",
          "en": "After assessment, the system calculates scores and gaps, then uses AI to recommend suitable IDPs and courses. Employees can self-enroll."
        },
        "items": [
          {
            "th": "Competency Gap → AI Insight → Recommended IDP",
            "en": "Competency Gap → AI Insight → Recommended IDP"
          },
          {
            "th": "Competency-Course Mapping → AI Recommended Courses",
            "en": "Competency-Course Mapping → AI Recommended Courses"
          },
          {
            "th": "Employee Self-enrollment + Manager Tracking",
            "en": "Employee self-enrollment + manager tracking"
          }
        ]
      }
    ],
    "rows": [
      {
        "name": "Project Planning Development",
        "status": "In Progress",
        "owner": "AI Recommended",
        "progress": "65%"
      },
      {
        "name": "Coaching: Take Ownership",
        "status": "Not Started",
        "owner": "Manager",
        "progress": "0%"
      },
      {
        "name": "OJT: Quality Delivery",
        "status": "Completed",
        "owner": "Employee",
        "progress": "100%"
      }
    ],
    "actions": [
      {
        "label": {
          "th": "ดู AI Recommended IDP",
          "en": "View AI Recommended IDP"
        },
        "href": "/admin/idp-management/ai-recommended-idp"
      },
      {
        "label": {
          "th": "ติดตาม IDP",
          "en": "Track IDP"
        },
        "href": "/admin/idp-management/idp-progress-tracking"
      },
      {
        "label": {
          "th": "ตรวจ Evidence",
          "en": "Review Evidence"
        },
        "href": "/admin/idp-management/evidence-review"
      }
    ],
    "tags": [
      "individual development plan",
      "setting",
      "management"
    ]
  },
  "admin-idp-management-idp-progress-tracking": {
    "id": "admin-idp-management-idp-progress-tracking",
    "role": "admin",
    "path": "/admin/idp-management/idp-progress-tracking",
    "title": {
      "th": "ติดตามความคืบหน้า IDP",
      "en": "IDP Progress Tracking"
    },
    "description": {
      "th": "หน้าติดตามความคืบหน้า IDPสำหรับผู้ดูแลระบบ ใช้บริหารข้อมูล ติดตามสถานะ และจัดการข้อมูลตัวอย่างสำหรับ demo โดยรองรับ AI วิเคราะห์ Gap และแนะนำ IDP / คอร์สเรียนอัตโนมัติ",
      "en": "IDP Progress Tracking page for admins to manage data, monitor status, and operate the demo workflow. It includes AI gap analysis and automatic IDP/course recommendations."
    },
    "kpis": [
      {
        "label": {
          "th": "AI Recommended",
          "en": "AI Recommended"
        },
        "value": "5",
        "trend": "Plans"
      },
      {
        "label": {
          "th": "In Progress",
          "en": "In Progress"
        },
        "value": "68%",
        "trend": "+15%"
      },
      {
        "label": {
          "th": "Evidence",
          "en": "Evidence"
        },
        "value": "12",
        "trend": "Files"
      },
      {
        "label": {
          "th": "Overdue",
          "en": "Overdue"
        },
        "value": "1",
        "trend": "Need review"
      }
    ],
    "sections": [
      {
        "title": {
          "th": "ภาพรวมหน้า",
          "en": "Page Overview"
        },
        "body": {
          "th": "หน้านี้ออกแบบเป็น card-based layout ตามโครง prototype ใช้สำหรับดูข้อมูลแผนพัฒนา, การจัดการ พร้อมปุ่มเชื่อมต่อไปยังขั้นตอนถัดไป",
          "en": "This page uses the card-based prototype layout to show individual development plan, management information and continue to the next workflow."
        },
        "items": [
          {
            "th": "แสดง KPI cards ด้านบนเพื่อสรุปสถานะสำคัญ",
            "en": "Top KPI cards summarize important status values."
          },
          {
            "th": "ใช้ตารางหรือการ์ดรายการสำหรับข้อมูลหลัก",
            "en": "Tables or list cards display the main records."
          },
          {
            "th": "มีปุ่ม Action เพื่อกดไปหน้าถัดไปใน Demo",
            "en": "Action buttons navigate to related demo pages."
          }
        ]
      },
      {
        "title": {
          "th": "ข้อมูลตัวอย่างสำหรับ Demo",
          "en": "Demo Data"
        },
        "body": {
          "th": "ข้อมูลทั้งหมดเป็น mock data เพื่อใช้ทดสอบ flow ก่อนเชื่อมต่อ backend จริง",
          "en": "All information is mock data for testing the workflow before backend integration."
        },
        "items": [
          {
            "th": "รองรับภาษาไทยและอังกฤษผ่านปุ่มใน Topbar",
            "en": "Thai and English are supported from the Topbar toggle."
          },
          {
            "th": "รองรับธีมสว่างและมืดผ่าน Theme Toggle",
            "en": "Light and dark themes are supported from the Theme Toggle."
          },
          {
            "th": "Sidebar และปุ่มในหน้าเชื่อมต่อ route จริงทุกหน้า",
            "en": "Sidebar and page buttons connect to real demo routes."
          }
        ]
      },
      {
        "title": {
          "th": "AI Recommendation Logic",
          "en": "AI Recommendation Logic"
        },
        "body": {
          "th": "หลัง Assessment ระบบจะคำนวณคะแนนและ Gap แล้วใช้ AI แนะนำ IDP และคอร์สที่เหมาะสม โดย Employee สามารถเลือกลงเรียนเองได้",
          "en": "After assessment, the system calculates scores and gaps, then uses AI to recommend suitable IDPs and courses. Employees can self-enroll."
        },
        "items": [
          {
            "th": "Competency Gap → AI Insight → Recommended IDP",
            "en": "Competency Gap → AI Insight → Recommended IDP"
          },
          {
            "th": "Competency-Course Mapping → AI Recommended Courses",
            "en": "Competency-Course Mapping → AI Recommended Courses"
          },
          {
            "th": "Employee Self-enrollment + Manager Tracking",
            "en": "Employee self-enrollment + manager tracking"
          }
        ]
      }
    ],
    "rows": [
      {
        "name": "Project Planning Development",
        "status": "In Progress",
        "owner": "AI Recommended",
        "progress": "65%"
      },
      {
        "name": "Coaching: Take Ownership",
        "status": "Not Started",
        "owner": "Manager",
        "progress": "0%"
      },
      {
        "name": "OJT: Quality Delivery",
        "status": "Completed",
        "owner": "Employee",
        "progress": "100%"
      }
    ],
    "actions": [
      {
        "label": {
          "th": "ดู AI Recommended IDP",
          "en": "View AI Recommended IDP"
        },
        "href": "/admin/idp-management/ai-recommended-idp"
      },
      {
        "label": {
          "th": "ติดตาม IDP",
          "en": "Track IDP"
        },
        "href": "/admin/idp-management/idp-progress-tracking"
      },
      {
        "label": {
          "th": "ตรวจ Evidence",
          "en": "Review Evidence"
        },
        "href": "/admin/idp-management/evidence-review"
      }
    ],
    "tags": [
      "individual development plan",
      "management"
    ]
  },
  "admin-idp-management-evidence-review": {
    "id": "admin-idp-management-evidence-review",
    "role": "admin",
    "path": "/admin/idp-management/evidence-review",
    "title": {
      "th": "ตรวจหลักฐานการพัฒนา",
      "en": "Evidence Review"
    },
    "description": {
      "th": "หน้าตรวจหลักฐานการพัฒนาสำหรับผู้ดูแลระบบ ใช้บริหารข้อมูล ติดตามสถานะ และจัดการข้อมูลตัวอย่างสำหรับ demo โดยรองรับ AI วิเคราะห์ Gap และแนะนำ IDP / คอร์สเรียนอัตโนมัติ",
      "en": "Evidence Review page for admins to manage data, monitor status, and operate the demo workflow. It includes AI gap analysis and automatic IDP/course recommendations."
    },
    "kpis": [
      {
        "label": {
          "th": "AI Recommended",
          "en": "AI Recommended"
        },
        "value": "5",
        "trend": "Plans"
      },
      {
        "label": {
          "th": "In Progress",
          "en": "In Progress"
        },
        "value": "68%",
        "trend": "+15%"
      },
      {
        "label": {
          "th": "Evidence",
          "en": "Evidence"
        },
        "value": "12",
        "trend": "Files"
      },
      {
        "label": {
          "th": "Overdue",
          "en": "Overdue"
        },
        "value": "1",
        "trend": "Need review"
      }
    ],
    "sections": [
      {
        "title": {
          "th": "ภาพรวมหน้า",
          "en": "Page Overview"
        },
        "body": {
          "th": "หน้านี้ออกแบบเป็น card-based layout ตามโครง prototype ใช้สำหรับดูข้อมูลแผนพัฒนา, การจัดการ พร้อมปุ่มเชื่อมต่อไปยังขั้นตอนถัดไป",
          "en": "This page uses the card-based prototype layout to show individual development plan, management information and continue to the next workflow."
        },
        "items": [
          {
            "th": "แสดง KPI cards ด้านบนเพื่อสรุปสถานะสำคัญ",
            "en": "Top KPI cards summarize important status values."
          },
          {
            "th": "ใช้ตารางหรือการ์ดรายการสำหรับข้อมูลหลัก",
            "en": "Tables or list cards display the main records."
          },
          {
            "th": "มีปุ่ม Action เพื่อกดไปหน้าถัดไปใน Demo",
            "en": "Action buttons navigate to related demo pages."
          }
        ]
      },
      {
        "title": {
          "th": "ข้อมูลตัวอย่างสำหรับ Demo",
          "en": "Demo Data"
        },
        "body": {
          "th": "ข้อมูลทั้งหมดเป็น mock data เพื่อใช้ทดสอบ flow ก่อนเชื่อมต่อ backend จริง",
          "en": "All information is mock data for testing the workflow before backend integration."
        },
        "items": [
          {
            "th": "รองรับภาษาไทยและอังกฤษผ่านปุ่มใน Topbar",
            "en": "Thai and English are supported from the Topbar toggle."
          },
          {
            "th": "รองรับธีมสว่างและมืดผ่าน Theme Toggle",
            "en": "Light and dark themes are supported from the Theme Toggle."
          },
          {
            "th": "Sidebar และปุ่มในหน้าเชื่อมต่อ route จริงทุกหน้า",
            "en": "Sidebar and page buttons connect to real demo routes."
          }
        ]
      },
      {
        "title": {
          "th": "AI Recommendation Logic",
          "en": "AI Recommendation Logic"
        },
        "body": {
          "th": "หลัง Assessment ระบบจะคำนวณคะแนนและ Gap แล้วใช้ AI แนะนำ IDP และคอร์สที่เหมาะสม โดย Employee สามารถเลือกลงเรียนเองได้",
          "en": "After assessment, the system calculates scores and gaps, then uses AI to recommend suitable IDPs and courses. Employees can self-enroll."
        },
        "items": [
          {
            "th": "Competency Gap → AI Insight → Recommended IDP",
            "en": "Competency Gap → AI Insight → Recommended IDP"
          },
          {
            "th": "Competency-Course Mapping → AI Recommended Courses",
            "en": "Competency-Course Mapping → AI Recommended Courses"
          },
          {
            "th": "Employee Self-enrollment + Manager Tracking",
            "en": "Employee self-enrollment + manager tracking"
          }
        ]
      }
    ],
    "rows": [
      {
        "name": "Project Planning Development",
        "status": "In Progress",
        "owner": "AI Recommended",
        "progress": "65%"
      },
      {
        "name": "Coaching: Take Ownership",
        "status": "Not Started",
        "owner": "Manager",
        "progress": "0%"
      },
      {
        "name": "OJT: Quality Delivery",
        "status": "Completed",
        "owner": "Employee",
        "progress": "100%"
      }
    ],
    "actions": [
      {
        "label": {
          "th": "ดู AI Recommended IDP",
          "en": "View AI Recommended IDP"
        },
        "href": "/admin/idp-management/ai-recommended-idp"
      },
      {
        "label": {
          "th": "ติดตาม IDP",
          "en": "Track IDP"
        },
        "href": "/admin/idp-management/idp-progress-tracking"
      },
      {
        "label": {
          "th": "ตรวจ Evidence",
          "en": "Review Evidence"
        },
        "href": "/admin/idp-management/evidence-review"
      }
    ],
    "tags": [
      "individual development plan",
      "management"
    ]
  },
  "admin-course-management": {
    "id": "admin-course-management",
    "role": "admin",
    "path": "/admin/course-management",
    "title": {
      "th": "จัดการคอร์ส",
      "en": "Course Management"
    },
    "description": {
      "th": "หน้าจัดการคอร์สสำหรับผู้ดูแลระบบ ใช้บริหารข้อมูล ติดตามสถานะ และจัดการข้อมูลตัวอย่างสำหรับ demo โดยรองรับ AI วิเคราะห์ Gap และแนะนำ IDP / คอร์สเรียนอัตโนมัติ",
      "en": "Course Management page for admins to manage data, monitor status, and operate the demo workflow. It includes AI gap analysis and automatic IDP/course recommendations."
    },
    "kpis": [
      {
        "label": {
          "th": "AI Recommended Courses",
          "en": "AI Recommended Courses"
        },
        "value": "8",
        "trend": "From Gap"
      },
      {
        "label": {
          "th": "Self-Enrolled",
          "en": "Self-Enrolled"
        },
        "value": "4",
        "trend": "Active"
      },
      {
        "label": {
          "th": "Completion",
          "en": "Completion"
        },
        "value": "74%",
        "trend": "+9%"
      },
      {
        "label": {
          "th": "Certificates",
          "en": "Certificates"
        },
        "value": "3",
        "trend": "Issued"
      }
    ],
    "sections": [
      {
        "title": {
          "th": "ภาพรวมหน้า",
          "en": "Page Overview"
        },
        "body": {
          "th": "หน้านี้ออกแบบเป็น card-based layout ตามโครง prototype ใช้สำหรับดูข้อมูลคอร์สเรียน, การจัดการ พร้อมปุ่มเชื่อมต่อไปยังขั้นตอนถัดไป",
          "en": "This page uses the card-based prototype layout to show course, management information and continue to the next workflow."
        },
        "items": [
          {
            "th": "แสดง KPI cards ด้านบนเพื่อสรุปสถานะสำคัญ",
            "en": "Top KPI cards summarize important status values."
          },
          {
            "th": "ใช้ตารางหรือการ์ดรายการสำหรับข้อมูลหลัก",
            "en": "Tables or list cards display the main records."
          },
          {
            "th": "มีปุ่ม Action เพื่อกดไปหน้าถัดไปใน Demo",
            "en": "Action buttons navigate to related demo pages."
          }
        ]
      },
      {
        "title": {
          "th": "ข้อมูลตัวอย่างสำหรับ Demo",
          "en": "Demo Data"
        },
        "body": {
          "th": "ข้อมูลทั้งหมดเป็น mock data เพื่อใช้ทดสอบ flow ก่อนเชื่อมต่อ backend จริง",
          "en": "All information is mock data for testing the workflow before backend integration."
        },
        "items": [
          {
            "th": "รองรับภาษาไทยและอังกฤษผ่านปุ่มใน Topbar",
            "en": "Thai and English are supported from the Topbar toggle."
          },
          {
            "th": "รองรับธีมสว่างและมืดผ่าน Theme Toggle",
            "en": "Light and dark themes are supported from the Theme Toggle."
          },
          {
            "th": "Sidebar และปุ่มในหน้าเชื่อมต่อ route จริงทุกหน้า",
            "en": "Sidebar and page buttons connect to real demo routes."
          }
        ]
      },
      {
        "title": {
          "th": "AI Recommendation Logic",
          "en": "AI Recommendation Logic"
        },
        "body": {
          "th": "หลัง Assessment ระบบจะคำนวณคะแนนและ Gap แล้วใช้ AI แนะนำ IDP และคอร์สที่เหมาะสม โดย Employee สามารถเลือกลงเรียนเองได้",
          "en": "After assessment, the system calculates scores and gaps, then uses AI to recommend suitable IDPs and courses. Employees can self-enroll."
        },
        "items": [
          {
            "th": "Competency Gap → AI Insight → Recommended IDP",
            "en": "Competency Gap → AI Insight → Recommended IDP"
          },
          {
            "th": "Competency-Course Mapping → AI Recommended Courses",
            "en": "Competency-Course Mapping → AI Recommended Courses"
          },
          {
            "th": "Employee Self-enrollment + Manager Tracking",
            "en": "Employee self-enrollment + manager tracking"
          }
        ]
      }
    ],
    "rows": [
      {
        "name": "Effective Team Communication",
        "status": "Continue",
        "owner": "AI Recommended",
        "progress": "72%"
      },
      {
        "name": "Project Planning Foundation",
        "status": "Enrolled",
        "owner": "Self-Enrolled",
        "progress": "35%"
      },
      {
        "name": "Ownership Mindset at Work",
        "status": "Completed",
        "owner": "AI Recommended",
        "progress": "100%"
      }
    ],
    "actions": [
      {
        "label": {
          "th": "เพิ่มคอร์ส",
          "en": "Add Course"
        },
        "href": "/admin/course-management/create-edit-course"
      },
      {
        "label": {
          "th": "จัดการ Lesson",
          "en": "Manage Lessons"
        },
        "href": "/admin/course-management/lesson-management"
      },
      {
        "label": {
          "th": "Mapping AI Recommendation",
          "en": "Mapping AI Recommendation"
        },
        "href": "/admin/course-management/competency-course-mapping"
      }
    ],
    "tags": [
      "course",
      "management"
    ]
  },
  "admin-course-management-create-edit-course": {
    "id": "admin-course-management-create-edit-course",
    "role": "admin",
    "path": "/admin/course-management/create-edit-course",
    "title": {
      "th": "สร้าง / แก้ไขคอร์ส",
      "en": "Create / Edit Course"
    },
    "description": {
      "th": "หน้าสร้าง / แก้ไขคอร์สสำหรับผู้ดูแลระบบ ใช้บริหารข้อมูล ติดตามสถานะ และจัดการข้อมูลตัวอย่างสำหรับ demo โดยรองรับ AI วิเคราะห์ Gap และแนะนำ IDP / คอร์สเรียนอัตโนมัติ",
      "en": "Create / Edit Course page for admins to manage data, monitor status, and operate the demo workflow. It includes AI gap analysis and automatic IDP/course recommendations."
    },
    "kpis": [
      {
        "label": {
          "th": "AI Recommended Courses",
          "en": "AI Recommended Courses"
        },
        "value": "8",
        "trend": "From Gap"
      },
      {
        "label": {
          "th": "Self-Enrolled",
          "en": "Self-Enrolled"
        },
        "value": "4",
        "trend": "Active"
      },
      {
        "label": {
          "th": "Completion",
          "en": "Completion"
        },
        "value": "74%",
        "trend": "+9%"
      },
      {
        "label": {
          "th": "Certificates",
          "en": "Certificates"
        },
        "value": "3",
        "trend": "Issued"
      }
    ],
    "sections": [
      {
        "title": {
          "th": "ภาพรวมหน้า",
          "en": "Page Overview"
        },
        "body": {
          "th": "หน้านี้ออกแบบเป็น card-based layout ตามโครง prototype ใช้สำหรับดูข้อมูลคอร์สเรียน, การจัดการ พร้อมปุ่มเชื่อมต่อไปยังขั้นตอนถัดไป",
          "en": "This page uses the card-based prototype layout to show course, management information and continue to the next workflow."
        },
        "items": [
          {
            "th": "แสดง KPI cards ด้านบนเพื่อสรุปสถานะสำคัญ",
            "en": "Top KPI cards summarize important status values."
          },
          {
            "th": "ใช้ตารางหรือการ์ดรายการสำหรับข้อมูลหลัก",
            "en": "Tables or list cards display the main records."
          },
          {
            "th": "มีปุ่ม Action เพื่อกดไปหน้าถัดไปใน Demo",
            "en": "Action buttons navigate to related demo pages."
          }
        ]
      },
      {
        "title": {
          "th": "ข้อมูลตัวอย่างสำหรับ Demo",
          "en": "Demo Data"
        },
        "body": {
          "th": "ข้อมูลทั้งหมดเป็น mock data เพื่อใช้ทดสอบ flow ก่อนเชื่อมต่อ backend จริง",
          "en": "All information is mock data for testing the workflow before backend integration."
        },
        "items": [
          {
            "th": "รองรับภาษาไทยและอังกฤษผ่านปุ่มใน Topbar",
            "en": "Thai and English are supported from the Topbar toggle."
          },
          {
            "th": "รองรับธีมสว่างและมืดผ่าน Theme Toggle",
            "en": "Light and dark themes are supported from the Theme Toggle."
          },
          {
            "th": "Sidebar และปุ่มในหน้าเชื่อมต่อ route จริงทุกหน้า",
            "en": "Sidebar and page buttons connect to real demo routes."
          }
        ]
      },
      {
        "title": {
          "th": "AI Recommendation Logic",
          "en": "AI Recommendation Logic"
        },
        "body": {
          "th": "หลัง Assessment ระบบจะคำนวณคะแนนและ Gap แล้วใช้ AI แนะนำ IDP และคอร์สที่เหมาะสม โดย Employee สามารถเลือกลงเรียนเองได้",
          "en": "After assessment, the system calculates scores and gaps, then uses AI to recommend suitable IDPs and courses. Employees can self-enroll."
        },
        "items": [
          {
            "th": "Competency Gap → AI Insight → Recommended IDP",
            "en": "Competency Gap → AI Insight → Recommended IDP"
          },
          {
            "th": "Competency-Course Mapping → AI Recommended Courses",
            "en": "Competency-Course Mapping → AI Recommended Courses"
          },
          {
            "th": "Employee Self-enrollment + Manager Tracking",
            "en": "Employee self-enrollment + manager tracking"
          }
        ]
      }
    ],
    "rows": [
      {
        "name": "Effective Team Communication",
        "status": "Continue",
        "owner": "AI Recommended",
        "progress": "72%"
      },
      {
        "name": "Project Planning Foundation",
        "status": "Enrolled",
        "owner": "Self-Enrolled",
        "progress": "35%"
      },
      {
        "name": "Ownership Mindset at Work",
        "status": "Completed",
        "owner": "AI Recommended",
        "progress": "100%"
      }
    ],
    "actions": [
      {
        "label": {
          "th": "เพิ่มคอร์ส",
          "en": "Add Course"
        },
        "href": "/admin/course-management/create-edit-course"
      },
      {
        "label": {
          "th": "จัดการ Lesson",
          "en": "Manage Lessons"
        },
        "href": "/admin/course-management/lesson-management"
      },
      {
        "label": {
          "th": "Mapping AI Recommendation",
          "en": "Mapping AI Recommendation"
        },
        "href": "/admin/course-management/competency-course-mapping"
      }
    ],
    "tags": [
      "course",
      "management"
    ]
  },
  "admin-course-management-lesson-management": {
    "id": "admin-course-management-lesson-management",
    "role": "admin",
    "path": "/admin/course-management/lesson-management",
    "title": {
      "th": "จัดการบทเรียน",
      "en": "Lesson Management"
    },
    "description": {
      "th": "หน้าจัดการบทเรียนสำหรับผู้ดูแลระบบ ใช้บริหารข้อมูล ติดตามสถานะ และจัดการข้อมูลตัวอย่างสำหรับ demo โดยรองรับ AI วิเคราะห์ Gap และแนะนำ IDP / คอร์สเรียนอัตโนมัติ",
      "en": "Lesson Management page for admins to manage data, monitor status, and operate the demo workflow. It includes AI gap analysis and automatic IDP/course recommendations."
    },
    "kpis": [
      {
        "label": {
          "th": "AI Recommended Courses",
          "en": "AI Recommended Courses"
        },
        "value": "8",
        "trend": "From Gap"
      },
      {
        "label": {
          "th": "Self-Enrolled",
          "en": "Self-Enrolled"
        },
        "value": "4",
        "trend": "Active"
      },
      {
        "label": {
          "th": "Completion",
          "en": "Completion"
        },
        "value": "74%",
        "trend": "+9%"
      },
      {
        "label": {
          "th": "Certificates",
          "en": "Certificates"
        },
        "value": "3",
        "trend": "Issued"
      }
    ],
    "sections": [
      {
        "title": {
          "th": "ภาพรวมหน้า",
          "en": "Page Overview"
        },
        "body": {
          "th": "หน้านี้ออกแบบเป็น card-based layout ตามโครง prototype ใช้สำหรับดูข้อมูลคอร์สเรียน, บทเรียน, การจัดการ พร้อมปุ่มเชื่อมต่อไปยังขั้นตอนถัดไป",
          "en": "This page uses the card-based prototype layout to show course, lesson, management information and continue to the next workflow."
        },
        "items": [
          {
            "th": "แสดง KPI cards ด้านบนเพื่อสรุปสถานะสำคัญ",
            "en": "Top KPI cards summarize important status values."
          },
          {
            "th": "ใช้ตารางหรือการ์ดรายการสำหรับข้อมูลหลัก",
            "en": "Tables or list cards display the main records."
          },
          {
            "th": "มีปุ่ม Action เพื่อกดไปหน้าถัดไปใน Demo",
            "en": "Action buttons navigate to related demo pages."
          }
        ]
      },
      {
        "title": {
          "th": "ข้อมูลตัวอย่างสำหรับ Demo",
          "en": "Demo Data"
        },
        "body": {
          "th": "ข้อมูลทั้งหมดเป็น mock data เพื่อใช้ทดสอบ flow ก่อนเชื่อมต่อ backend จริง",
          "en": "All information is mock data for testing the workflow before backend integration."
        },
        "items": [
          {
            "th": "รองรับภาษาไทยและอังกฤษผ่านปุ่มใน Topbar",
            "en": "Thai and English are supported from the Topbar toggle."
          },
          {
            "th": "รองรับธีมสว่างและมืดผ่าน Theme Toggle",
            "en": "Light and dark themes are supported from the Theme Toggle."
          },
          {
            "th": "Sidebar และปุ่มในหน้าเชื่อมต่อ route จริงทุกหน้า",
            "en": "Sidebar and page buttons connect to real demo routes."
          }
        ]
      },
      {
        "title": {
          "th": "AI Recommendation Logic",
          "en": "AI Recommendation Logic"
        },
        "body": {
          "th": "หลัง Assessment ระบบจะคำนวณคะแนนและ Gap แล้วใช้ AI แนะนำ IDP และคอร์สที่เหมาะสม โดย Employee สามารถเลือกลงเรียนเองได้",
          "en": "After assessment, the system calculates scores and gaps, then uses AI to recommend suitable IDPs and courses. Employees can self-enroll."
        },
        "items": [
          {
            "th": "Competency Gap → AI Insight → Recommended IDP",
            "en": "Competency Gap → AI Insight → Recommended IDP"
          },
          {
            "th": "Competency-Course Mapping → AI Recommended Courses",
            "en": "Competency-Course Mapping → AI Recommended Courses"
          },
          {
            "th": "Employee Self-enrollment + Manager Tracking",
            "en": "Employee self-enrollment + manager tracking"
          }
        ]
      }
    ],
    "rows": [
      {
        "name": "Effective Team Communication",
        "status": "Continue",
        "owner": "AI Recommended",
        "progress": "72%"
      },
      {
        "name": "Project Planning Foundation",
        "status": "Enrolled",
        "owner": "Self-Enrolled",
        "progress": "35%"
      },
      {
        "name": "Ownership Mindset at Work",
        "status": "Completed",
        "owner": "AI Recommended",
        "progress": "100%"
      }
    ],
    "actions": [
      {
        "label": {
          "th": "เพิ่มคอร์ส",
          "en": "Add Course"
        },
        "href": "/admin/course-management/create-edit-course"
      },
      {
        "label": {
          "th": "จัดการ Lesson",
          "en": "Manage Lessons"
        },
        "href": "/admin/course-management/lesson-management"
      },
      {
        "label": {
          "th": "Mapping AI Recommendation",
          "en": "Mapping AI Recommendation"
        },
        "href": "/admin/course-management/competency-course-mapping"
      }
    ],
    "tags": [
      "course",
      "lesson",
      "management"
    ]
  },
  "admin-course-management-quiz-management": {
    "id": "admin-course-management-quiz-management",
    "role": "admin",
    "path": "/admin/course-management/quiz-management",
    "title": {
      "th": "จัดการ Quiz",
      "en": "Quiz Management"
    },
    "description": {
      "th": "หน้าจัดการ Quizสำหรับผู้ดูแลระบบ ใช้บริหารข้อมูล ติดตามสถานะ และจัดการข้อมูลตัวอย่างสำหรับ demo โดยรองรับ AI วิเคราะห์ Gap และแนะนำ IDP / คอร์สเรียนอัตโนมัติ",
      "en": "Quiz Management page for admins to manage data, monitor status, and operate the demo workflow. It includes AI gap analysis and automatic IDP/course recommendations."
    },
    "kpis": [
      {
        "label": {
          "th": "AI Recommended Courses",
          "en": "AI Recommended Courses"
        },
        "value": "8",
        "trend": "From Gap"
      },
      {
        "label": {
          "th": "Self-Enrolled",
          "en": "Self-Enrolled"
        },
        "value": "4",
        "trend": "Active"
      },
      {
        "label": {
          "th": "Completion",
          "en": "Completion"
        },
        "value": "74%",
        "trend": "+9%"
      },
      {
        "label": {
          "th": "Certificates",
          "en": "Certificates"
        },
        "value": "3",
        "trend": "Issued"
      }
    ],
    "sections": [
      {
        "title": {
          "th": "ภาพรวมหน้า",
          "en": "Page Overview"
        },
        "body": {
          "th": "หน้านี้ออกแบบเป็น card-based layout ตามโครง prototype ใช้สำหรับดูข้อมูลคอร์สเรียน, Quiz, การจัดการ พร้อมปุ่มเชื่อมต่อไปยังขั้นตอนถัดไป",
          "en": "This page uses the card-based prototype layout to show course, quiz, management information and continue to the next workflow."
        },
        "items": [
          {
            "th": "แสดง KPI cards ด้านบนเพื่อสรุปสถานะสำคัญ",
            "en": "Top KPI cards summarize important status values."
          },
          {
            "th": "ใช้ตารางหรือการ์ดรายการสำหรับข้อมูลหลัก",
            "en": "Tables or list cards display the main records."
          },
          {
            "th": "มีปุ่ม Action เพื่อกดไปหน้าถัดไปใน Demo",
            "en": "Action buttons navigate to related demo pages."
          }
        ]
      },
      {
        "title": {
          "th": "ข้อมูลตัวอย่างสำหรับ Demo",
          "en": "Demo Data"
        },
        "body": {
          "th": "ข้อมูลทั้งหมดเป็น mock data เพื่อใช้ทดสอบ flow ก่อนเชื่อมต่อ backend จริง",
          "en": "All information is mock data for testing the workflow before backend integration."
        },
        "items": [
          {
            "th": "รองรับภาษาไทยและอังกฤษผ่านปุ่มใน Topbar",
            "en": "Thai and English are supported from the Topbar toggle."
          },
          {
            "th": "รองรับธีมสว่างและมืดผ่าน Theme Toggle",
            "en": "Light and dark themes are supported from the Theme Toggle."
          },
          {
            "th": "Sidebar และปุ่มในหน้าเชื่อมต่อ route จริงทุกหน้า",
            "en": "Sidebar and page buttons connect to real demo routes."
          }
        ]
      },
      {
        "title": {
          "th": "AI Recommendation Logic",
          "en": "AI Recommendation Logic"
        },
        "body": {
          "th": "หลัง Assessment ระบบจะคำนวณคะแนนและ Gap แล้วใช้ AI แนะนำ IDP และคอร์สที่เหมาะสม โดย Employee สามารถเลือกลงเรียนเองได้",
          "en": "After assessment, the system calculates scores and gaps, then uses AI to recommend suitable IDPs and courses. Employees can self-enroll."
        },
        "items": [
          {
            "th": "Competency Gap → AI Insight → Recommended IDP",
            "en": "Competency Gap → AI Insight → Recommended IDP"
          },
          {
            "th": "Competency-Course Mapping → AI Recommended Courses",
            "en": "Competency-Course Mapping → AI Recommended Courses"
          },
          {
            "th": "Employee Self-enrollment + Manager Tracking",
            "en": "Employee self-enrollment + manager tracking"
          }
        ]
      }
    ],
    "rows": [
      {
        "name": "Effective Team Communication",
        "status": "Continue",
        "owner": "AI Recommended",
        "progress": "72%"
      },
      {
        "name": "Project Planning Foundation",
        "status": "Enrolled",
        "owner": "Self-Enrolled",
        "progress": "35%"
      },
      {
        "name": "Ownership Mindset at Work",
        "status": "Completed",
        "owner": "AI Recommended",
        "progress": "100%"
      }
    ],
    "actions": [
      {
        "label": {
          "th": "เพิ่มคอร์ส",
          "en": "Add Course"
        },
        "href": "/admin/course-management/create-edit-course"
      },
      {
        "label": {
          "th": "จัดการ Lesson",
          "en": "Manage Lessons"
        },
        "href": "/admin/course-management/lesson-management"
      },
      {
        "label": {
          "th": "Mapping AI Recommendation",
          "en": "Mapping AI Recommendation"
        },
        "href": "/admin/course-management/competency-course-mapping"
      }
    ],
    "tags": [
      "course",
      "quiz",
      "management"
    ]
  },
  "admin-course-management-post-test-management": {
    "id": "admin-course-management-post-test-management",
    "role": "admin",
    "path": "/admin/course-management/post-test-management",
    "title": {
      "th": "จัดการ Post-test",
      "en": "Post-test Management"
    },
    "description": {
      "th": "หน้าจัดการ Post-testสำหรับผู้ดูแลระบบ ใช้บริหารข้อมูล ติดตามสถานะ และจัดการข้อมูลตัวอย่างสำหรับ demo โดยรองรับ AI วิเคราะห์ Gap และแนะนำ IDP / คอร์สเรียนอัตโนมัติ",
      "en": "Post-test Management page for admins to manage data, monitor status, and operate the demo workflow. It includes AI gap analysis and automatic IDP/course recommendations."
    },
    "kpis": [
      {
        "label": {
          "th": "AI Recommended Courses",
          "en": "AI Recommended Courses"
        },
        "value": "8",
        "trend": "From Gap"
      },
      {
        "label": {
          "th": "Self-Enrolled",
          "en": "Self-Enrolled"
        },
        "value": "4",
        "trend": "Active"
      },
      {
        "label": {
          "th": "Completion",
          "en": "Completion"
        },
        "value": "74%",
        "trend": "+9%"
      },
      {
        "label": {
          "th": "Certificates",
          "en": "Certificates"
        },
        "value": "3",
        "trend": "Issued"
      }
    ],
    "sections": [
      {
        "title": {
          "th": "ภาพรวมหน้า",
          "en": "Page Overview"
        },
        "body": {
          "th": "หน้านี้ออกแบบเป็น card-based layout ตามโครง prototype ใช้สำหรับดูข้อมูลคอร์สเรียน, Post-test, การจัดการ พร้อมปุ่มเชื่อมต่อไปยังขั้นตอนถัดไป",
          "en": "This page uses the card-based prototype layout to show course, post-test, management information and continue to the next workflow."
        },
        "items": [
          {
            "th": "แสดง KPI cards ด้านบนเพื่อสรุปสถานะสำคัญ",
            "en": "Top KPI cards summarize important status values."
          },
          {
            "th": "ใช้ตารางหรือการ์ดรายการสำหรับข้อมูลหลัก",
            "en": "Tables or list cards display the main records."
          },
          {
            "th": "มีปุ่ม Action เพื่อกดไปหน้าถัดไปใน Demo",
            "en": "Action buttons navigate to related demo pages."
          }
        ]
      },
      {
        "title": {
          "th": "ข้อมูลตัวอย่างสำหรับ Demo",
          "en": "Demo Data"
        },
        "body": {
          "th": "ข้อมูลทั้งหมดเป็น mock data เพื่อใช้ทดสอบ flow ก่อนเชื่อมต่อ backend จริง",
          "en": "All information is mock data for testing the workflow before backend integration."
        },
        "items": [
          {
            "th": "รองรับภาษาไทยและอังกฤษผ่านปุ่มใน Topbar",
            "en": "Thai and English are supported from the Topbar toggle."
          },
          {
            "th": "รองรับธีมสว่างและมืดผ่าน Theme Toggle",
            "en": "Light and dark themes are supported from the Theme Toggle."
          },
          {
            "th": "Sidebar และปุ่มในหน้าเชื่อมต่อ route จริงทุกหน้า",
            "en": "Sidebar and page buttons connect to real demo routes."
          }
        ]
      },
      {
        "title": {
          "th": "AI Recommendation Logic",
          "en": "AI Recommendation Logic"
        },
        "body": {
          "th": "หลัง Assessment ระบบจะคำนวณคะแนนและ Gap แล้วใช้ AI แนะนำ IDP และคอร์สที่เหมาะสม โดย Employee สามารถเลือกลงเรียนเองได้",
          "en": "After assessment, the system calculates scores and gaps, then uses AI to recommend suitable IDPs and courses. Employees can self-enroll."
        },
        "items": [
          {
            "th": "Competency Gap → AI Insight → Recommended IDP",
            "en": "Competency Gap → AI Insight → Recommended IDP"
          },
          {
            "th": "Competency-Course Mapping → AI Recommended Courses",
            "en": "Competency-Course Mapping → AI Recommended Courses"
          },
          {
            "th": "Employee Self-enrollment + Manager Tracking",
            "en": "Employee self-enrollment + manager tracking"
          }
        ]
      }
    ],
    "rows": [
      {
        "name": "Effective Team Communication",
        "status": "Continue",
        "owner": "AI Recommended",
        "progress": "72%"
      },
      {
        "name": "Project Planning Foundation",
        "status": "Enrolled",
        "owner": "Self-Enrolled",
        "progress": "35%"
      },
      {
        "name": "Ownership Mindset at Work",
        "status": "Completed",
        "owner": "AI Recommended",
        "progress": "100%"
      }
    ],
    "actions": [
      {
        "label": {
          "th": "เพิ่มคอร์ส",
          "en": "Add Course"
        },
        "href": "/admin/course-management/create-edit-course"
      },
      {
        "label": {
          "th": "จัดการ Lesson",
          "en": "Manage Lessons"
        },
        "href": "/admin/course-management/lesson-management"
      },
      {
        "label": {
          "th": "Mapping AI Recommendation",
          "en": "Mapping AI Recommendation"
        },
        "href": "/admin/course-management/competency-course-mapping"
      }
    ],
    "tags": [
      "course",
      "post-test",
      "management"
    ]
  },
  "admin-course-management-certificate-management": {
    "id": "admin-course-management-certificate-management",
    "role": "admin",
    "path": "/admin/course-management/certificate-management",
    "title": {
      "th": "จัดการ Certificate",
      "en": "Certificate Management"
    },
    "description": {
      "th": "หน้าจัดการ Certificateสำหรับผู้ดูแลระบบ ใช้บริหารข้อมูล ติดตามสถานะ และจัดการข้อมูลตัวอย่างสำหรับ demo โดยรองรับ AI วิเคราะห์ Gap และแนะนำ IDP / คอร์สเรียนอัตโนมัติ",
      "en": "Certificate Management page for admins to manage data, monitor status, and operate the demo workflow. It includes AI gap analysis and automatic IDP/course recommendations."
    },
    "kpis": [
      {
        "label": {
          "th": "AI Recommended Courses",
          "en": "AI Recommended Courses"
        },
        "value": "8",
        "trend": "From Gap"
      },
      {
        "label": {
          "th": "Self-Enrolled",
          "en": "Self-Enrolled"
        },
        "value": "4",
        "trend": "Active"
      },
      {
        "label": {
          "th": "Completion",
          "en": "Completion"
        },
        "value": "74%",
        "trend": "+9%"
      },
      {
        "label": {
          "th": "Certificates",
          "en": "Certificates"
        },
        "value": "3",
        "trend": "Issued"
      }
    ],
    "sections": [
      {
        "title": {
          "th": "ภาพรวมหน้า",
          "en": "Page Overview"
        },
        "body": {
          "th": "หน้านี้ออกแบบเป็น card-based layout ตามโครง prototype ใช้สำหรับดูข้อมูลคอร์สเรียน, Certificate, การจัดการ พร้อมปุ่มเชื่อมต่อไปยังขั้นตอนถัดไป",
          "en": "This page uses the card-based prototype layout to show course, certificate, management information and continue to the next workflow."
        },
        "items": [
          {
            "th": "แสดง KPI cards ด้านบนเพื่อสรุปสถานะสำคัญ",
            "en": "Top KPI cards summarize important status values."
          },
          {
            "th": "ใช้ตารางหรือการ์ดรายการสำหรับข้อมูลหลัก",
            "en": "Tables or list cards display the main records."
          },
          {
            "th": "มีปุ่ม Action เพื่อกดไปหน้าถัดไปใน Demo",
            "en": "Action buttons navigate to related demo pages."
          }
        ]
      },
      {
        "title": {
          "th": "ข้อมูลตัวอย่างสำหรับ Demo",
          "en": "Demo Data"
        },
        "body": {
          "th": "ข้อมูลทั้งหมดเป็น mock data เพื่อใช้ทดสอบ flow ก่อนเชื่อมต่อ backend จริง",
          "en": "All information is mock data for testing the workflow before backend integration."
        },
        "items": [
          {
            "th": "รองรับภาษาไทยและอังกฤษผ่านปุ่มใน Topbar",
            "en": "Thai and English are supported from the Topbar toggle."
          },
          {
            "th": "รองรับธีมสว่างและมืดผ่าน Theme Toggle",
            "en": "Light and dark themes are supported from the Theme Toggle."
          },
          {
            "th": "Sidebar และปุ่มในหน้าเชื่อมต่อ route จริงทุกหน้า",
            "en": "Sidebar and page buttons connect to real demo routes."
          }
        ]
      },
      {
        "title": {
          "th": "AI Recommendation Logic",
          "en": "AI Recommendation Logic"
        },
        "body": {
          "th": "หลัง Assessment ระบบจะคำนวณคะแนนและ Gap แล้วใช้ AI แนะนำ IDP และคอร์สที่เหมาะสม โดย Employee สามารถเลือกลงเรียนเองได้",
          "en": "After assessment, the system calculates scores and gaps, then uses AI to recommend suitable IDPs and courses. Employees can self-enroll."
        },
        "items": [
          {
            "th": "Competency Gap → AI Insight → Recommended IDP",
            "en": "Competency Gap → AI Insight → Recommended IDP"
          },
          {
            "th": "Competency-Course Mapping → AI Recommended Courses",
            "en": "Competency-Course Mapping → AI Recommended Courses"
          },
          {
            "th": "Employee Self-enrollment + Manager Tracking",
            "en": "Employee self-enrollment + manager tracking"
          }
        ]
      }
    ],
    "rows": [
      {
        "name": "Effective Team Communication",
        "status": "Continue",
        "owner": "AI Recommended",
        "progress": "72%"
      },
      {
        "name": "Project Planning Foundation",
        "status": "Enrolled",
        "owner": "Self-Enrolled",
        "progress": "35%"
      },
      {
        "name": "Ownership Mindset at Work",
        "status": "Completed",
        "owner": "AI Recommended",
        "progress": "100%"
      }
    ],
    "actions": [
      {
        "label": {
          "th": "เพิ่มคอร์ส",
          "en": "Add Course"
        },
        "href": "/admin/course-management/create-edit-course"
      },
      {
        "label": {
          "th": "จัดการ Lesson",
          "en": "Manage Lessons"
        },
        "href": "/admin/course-management/lesson-management"
      },
      {
        "label": {
          "th": "Mapping AI Recommendation",
          "en": "Mapping AI Recommendation"
        },
        "href": "/admin/course-management/competency-course-mapping"
      }
    ],
    "tags": [
      "course",
      "certificate",
      "management"
    ]
  },
  "admin-course-management-competency-course-mapping": {
    "id": "admin-course-management-competency-course-mapping",
    "role": "admin",
    "path": "/admin/course-management/competency-course-mapping",
    "title": {
      "th": "จับคู่สมรรถนะกับคอร์ส",
      "en": "Competency-Course Mapping"
    },
    "description": {
      "th": "หน้าจับคู่สมรรถนะกับคอร์สสำหรับผู้ดูแลระบบ ใช้บริหารข้อมูล ติดตามสถานะ และจัดการข้อมูลตัวอย่างสำหรับ demo โดยรองรับ AI วิเคราะห์ Gap และแนะนำ IDP / คอร์สเรียนอัตโนมัติ",
      "en": "Competency-Course Mapping page for admins to manage data, monitor status, and operate the demo workflow. It includes AI gap analysis and automatic IDP/course recommendations."
    },
    "kpis": [
      {
        "label": {
          "th": "Average Score",
          "en": "Average Score"
        },
        "value": "3.2",
        "trend": "/4"
      },
      {
        "label": {
          "th": "High Gap",
          "en": "High Gap"
        },
        "value": "2",
        "trend": "Priority"
      },
      {
        "label": {
          "th": "Strengths",
          "en": "Strengths"
        },
        "value": "4",
        "trend": "Top"
      },
      {
        "label": {
          "th": "AI Insights",
          "en": "AI Insights"
        },
        "value": "7",
        "trend": "Ready"
      }
    ],
    "sections": [
      {
        "title": {
          "th": "ภาพรวมหน้า",
          "en": "Page Overview"
        },
        "body": {
          "th": "หน้านี้ออกแบบเป็น card-based layout ตามโครง prototype ใช้สำหรับดูข้อมูลสมรรถนะ, คอร์สเรียน, การจัดการ พร้อมปุ่มเชื่อมต่อไปยังขั้นตอนถัดไป",
          "en": "This page uses the card-based prototype layout to show competency, course, management information and continue to the next workflow."
        },
        "items": [
          {
            "th": "แสดง KPI cards ด้านบนเพื่อสรุปสถานะสำคัญ",
            "en": "Top KPI cards summarize important status values."
          },
          {
            "th": "ใช้ตารางหรือการ์ดรายการสำหรับข้อมูลหลัก",
            "en": "Tables or list cards display the main records."
          },
          {
            "th": "มีปุ่ม Action เพื่อกดไปหน้าถัดไปใน Demo",
            "en": "Action buttons navigate to related demo pages."
          }
        ]
      },
      {
        "title": {
          "th": "ข้อมูลตัวอย่างสำหรับ Demo",
          "en": "Demo Data"
        },
        "body": {
          "th": "ข้อมูลทั้งหมดเป็น mock data เพื่อใช้ทดสอบ flow ก่อนเชื่อมต่อ backend จริง",
          "en": "All information is mock data for testing the workflow before backend integration."
        },
        "items": [
          {
            "th": "รองรับภาษาไทยและอังกฤษผ่านปุ่มใน Topbar",
            "en": "Thai and English are supported from the Topbar toggle."
          },
          {
            "th": "รองรับธีมสว่างและมืดผ่าน Theme Toggle",
            "en": "Light and dark themes are supported from the Theme Toggle."
          },
          {
            "th": "Sidebar และปุ่มในหน้าเชื่อมต่อ route จริงทุกหน้า",
            "en": "Sidebar and page buttons connect to real demo routes."
          }
        ]
      },
      {
        "title": {
          "th": "AI Recommendation Logic",
          "en": "AI Recommendation Logic"
        },
        "body": {
          "th": "หลัง Assessment ระบบจะคำนวณคะแนนและ Gap แล้วใช้ AI แนะนำ IDP และคอร์สที่เหมาะสม โดย Employee สามารถเลือกลงเรียนเองได้",
          "en": "After assessment, the system calculates scores and gaps, then uses AI to recommend suitable IDPs and courses. Employees can self-enroll."
        },
        "items": [
          {
            "th": "Competency Gap → AI Insight → Recommended IDP",
            "en": "Competency Gap → AI Insight → Recommended IDP"
          },
          {
            "th": "Competency-Course Mapping → AI Recommended Courses",
            "en": "Competency-Course Mapping → AI Recommended Courses"
          },
          {
            "th": "Employee Self-enrollment + Manager Tracking",
            "en": "Employee self-enrollment + manager tracking"
          }
        ]
      }
    ],
    "rows": [
      {
        "name": "Create Impact",
        "status": "Strength",
        "owner": "Core",
        "progress": "3.8/4"
      },
      {
        "name": "Take Ownership",
        "status": "Medium Gap",
        "owner": "Core",
        "progress": "2.7/4"
      },
      {
        "name": "Project Execution",
        "status": "High Gap",
        "owner": "Functional",
        "progress": "2.0/4"
      }
    ],
    "actions": [
      {
        "label": {
          "th": "เพิ่มคอร์ส",
          "en": "Add Course"
        },
        "href": "/admin/course-management/create-edit-course"
      },
      {
        "label": {
          "th": "จัดการ Lesson",
          "en": "Manage Lessons"
        },
        "href": "/admin/course-management/lesson-management"
      },
      {
        "label": {
          "th": "Mapping AI Recommendation",
          "en": "Mapping AI Recommendation"
        },
        "href": "/admin/course-management/competency-course-mapping"
      }
    ],
    "tags": [
      "competency",
      "course",
      "management"
    ]
  },
  "admin-course-management-learning-progress-overview": {
    "id": "admin-course-management-learning-progress-overview",
    "role": "admin",
    "path": "/admin/course-management/learning-progress-overview",
    "title": {
      "th": "ภาพรวมความคืบหน้าการเรียน",
      "en": "Learning Progress Overview"
    },
    "description": {
      "th": "หน้าภาพรวมความคืบหน้าการเรียนสำหรับผู้ดูแลระบบ ใช้บริหารข้อมูล ติดตามสถานะ และจัดการข้อมูลตัวอย่างสำหรับ demo โดยรองรับ AI วิเคราะห์ Gap และแนะนำ IDP / คอร์สเรียนอัตโนมัติ",
      "en": "Learning Progress Overview page for admins to manage data, monitor status, and operate the demo workflow. It includes AI gap analysis and automatic IDP/course recommendations."
    },
    "kpis": [
      {
        "label": {
          "th": "AI Recommended Courses",
          "en": "AI Recommended Courses"
        },
        "value": "8",
        "trend": "From Gap"
      },
      {
        "label": {
          "th": "Self-Enrolled",
          "en": "Self-Enrolled"
        },
        "value": "4",
        "trend": "Active"
      },
      {
        "label": {
          "th": "Completion",
          "en": "Completion"
        },
        "value": "74%",
        "trend": "+9%"
      },
      {
        "label": {
          "th": "Certificates",
          "en": "Certificates"
        },
        "value": "3",
        "trend": "Issued"
      }
    ],
    "sections": [
      {
        "title": {
          "th": "ภาพรวมหน้า",
          "en": "Page Overview"
        },
        "body": {
          "th": "หน้านี้ออกแบบเป็น card-based layout ตามโครง prototype ใช้สำหรับดูข้อมูลการเรียน, คอร์สเรียน, การจัดการ พร้อมปุ่มเชื่อมต่อไปยังขั้นตอนถัดไป",
          "en": "This page uses the card-based prototype layout to show learning, course, management information and continue to the next workflow."
        },
        "items": [
          {
            "th": "แสดง KPI cards ด้านบนเพื่อสรุปสถานะสำคัญ",
            "en": "Top KPI cards summarize important status values."
          },
          {
            "th": "ใช้ตารางหรือการ์ดรายการสำหรับข้อมูลหลัก",
            "en": "Tables or list cards display the main records."
          },
          {
            "th": "มีปุ่ม Action เพื่อกดไปหน้าถัดไปใน Demo",
            "en": "Action buttons navigate to related demo pages."
          }
        ]
      },
      {
        "title": {
          "th": "ข้อมูลตัวอย่างสำหรับ Demo",
          "en": "Demo Data"
        },
        "body": {
          "th": "ข้อมูลทั้งหมดเป็น mock data เพื่อใช้ทดสอบ flow ก่อนเชื่อมต่อ backend จริง",
          "en": "All information is mock data for testing the workflow before backend integration."
        },
        "items": [
          {
            "th": "รองรับภาษาไทยและอังกฤษผ่านปุ่มใน Topbar",
            "en": "Thai and English are supported from the Topbar toggle."
          },
          {
            "th": "รองรับธีมสว่างและมืดผ่าน Theme Toggle",
            "en": "Light and dark themes are supported from the Theme Toggle."
          },
          {
            "th": "Sidebar และปุ่มในหน้าเชื่อมต่อ route จริงทุกหน้า",
            "en": "Sidebar and page buttons connect to real demo routes."
          }
        ]
      },
      {
        "title": {
          "th": "AI Recommendation Logic",
          "en": "AI Recommendation Logic"
        },
        "body": {
          "th": "หลัง Assessment ระบบจะคำนวณคะแนนและ Gap แล้วใช้ AI แนะนำ IDP และคอร์สที่เหมาะสม โดย Employee สามารถเลือกลงเรียนเองได้",
          "en": "After assessment, the system calculates scores and gaps, then uses AI to recommend suitable IDPs and courses. Employees can self-enroll."
        },
        "items": [
          {
            "th": "Competency Gap → AI Insight → Recommended IDP",
            "en": "Competency Gap → AI Insight → Recommended IDP"
          },
          {
            "th": "Competency-Course Mapping → AI Recommended Courses",
            "en": "Competency-Course Mapping → AI Recommended Courses"
          },
          {
            "th": "Employee Self-enrollment + Manager Tracking",
            "en": "Employee self-enrollment + manager tracking"
          }
        ]
      }
    ],
    "rows": [
      {
        "name": "Effective Team Communication",
        "status": "Continue",
        "owner": "AI Recommended",
        "progress": "72%"
      },
      {
        "name": "Project Planning Foundation",
        "status": "Enrolled",
        "owner": "Self-Enrolled",
        "progress": "35%"
      },
      {
        "name": "Ownership Mindset at Work",
        "status": "Completed",
        "owner": "AI Recommended",
        "progress": "100%"
      }
    ],
    "actions": [
      {
        "label": {
          "th": "เพิ่มคอร์ส",
          "en": "Add Course"
        },
        "href": "/admin/course-management/create-edit-course"
      },
      {
        "label": {
          "th": "จัดการ Lesson",
          "en": "Manage Lessons"
        },
        "href": "/admin/course-management/lesson-management"
      },
      {
        "label": {
          "th": "Mapping AI Recommendation",
          "en": "Mapping AI Recommendation"
        },
        "href": "/admin/course-management/competency-course-mapping"
      }
    ],
    "tags": [
      "learning",
      "course",
      "management"
    ]
  },
  "admin-mission-management": {
    "id": "admin-mission-management",
    "role": "admin",
    "path": "/admin/mission-management",
    "title": {
      "th": "จัดการภารกิจ",
      "en": "Mission Management"
    },
    "description": {
      "th": "หน้าจัดการภารกิจสำหรับผู้ดูแลระบบ ใช้บริหารข้อมูล ติดตามสถานะ และจัดการข้อมูลตัวอย่างสำหรับ demo",
      "en": "Mission Management page for admins to manage data, monitor status, and operate the demo workflow."
    },
    "kpis": [
      {
        "label": {
          "th": "Daily Missions",
          "en": "Daily Missions"
        },
        "value": "3",
        "trend": "Today"
      },
      {
        "label": {
          "th": "Weekly Missions",
          "en": "Weekly Missions"
        },
        "value": "2",
        "trend": "This week"
      },
      {
        "label": {
          "th": "Completed",
          "en": "Completed"
        },
        "value": "7",
        "trend": "+2"
      },
      {
        "label": {
          "th": "Mission Points",
          "en": "Mission Points"
        },
        "value": "180",
        "trend": "+50"
      }
    ],
    "sections": [
      {
        "title": {
          "th": "ภาพรวมหน้า",
          "en": "Page Overview"
        },
        "body": {
          "th": "หน้านี้ออกแบบเป็น card-based layout ตามโครง prototype ใช้สำหรับดูข้อมูลภารกิจ, การจัดการ พร้อมปุ่มเชื่อมต่อไปยังขั้นตอนถัดไป",
          "en": "This page uses the card-based prototype layout to show mission, management information and continue to the next workflow."
        },
        "items": [
          {
            "th": "แสดง KPI cards ด้านบนเพื่อสรุปสถานะสำคัญ",
            "en": "Top KPI cards summarize important status values."
          },
          {
            "th": "ใช้ตารางหรือการ์ดรายการสำหรับข้อมูลหลัก",
            "en": "Tables or list cards display the main records."
          },
          {
            "th": "มีปุ่ม Action เพื่อกดไปหน้าถัดไปใน Demo",
            "en": "Action buttons navigate to related demo pages."
          }
        ]
      },
      {
        "title": {
          "th": "ข้อมูลตัวอย่างสำหรับ Demo",
          "en": "Demo Data"
        },
        "body": {
          "th": "ข้อมูลทั้งหมดเป็น mock data เพื่อใช้ทดสอบ flow ก่อนเชื่อมต่อ backend จริง",
          "en": "All information is mock data for testing the workflow before backend integration."
        },
        "items": [
          {
            "th": "รองรับภาษาไทยและอังกฤษผ่านปุ่มใน Topbar",
            "en": "Thai and English are supported from the Topbar toggle."
          },
          {
            "th": "รองรับธีมสว่างและมืดผ่าน Theme Toggle",
            "en": "Light and dark themes are supported from the Theme Toggle."
          },
          {
            "th": "Sidebar และปุ่มในหน้าเชื่อมต่อ route จริงทุกหน้า",
            "en": "Sidebar and page buttons connect to real demo routes."
          }
        ]
      }
    ],
    "rows": [
      {
        "name": "Complete one lesson",
        "status": "Active",
        "owner": "Daily",
        "progress": "1/1"
      },
      {
        "name": "Pass one quiz",
        "status": "Active",
        "owner": "Daily",
        "progress": "0/1"
      },
      {
        "name": "Update IDP progress",
        "status": "Completed",
        "owner": "Weekly",
        "progress": "1/1"
      }
    ],
    "actions": [
      {
        "label": {
          "th": "กลับ Dashboard",
          "en": "Back to Dashboard"
        },
        "href": "/admin/dashboard"
      },
      {
        "label": {
          "th": "ดู Reports",
          "en": "View Reports"
        },
        "href": "/admin/reports"
      }
    ],
    "tags": [
      "mission",
      "management"
    ]
  },
  "admin-mission-management-mission-template": {
    "id": "admin-mission-management-mission-template",
    "role": "admin",
    "path": "/admin/mission-management/mission-template",
    "title": {
      "th": "แม่แบบภารกิจ",
      "en": "Mission Template"
    },
    "description": {
      "th": "หน้าแม่แบบภารกิจสำหรับผู้ดูแลระบบ ใช้บริหารข้อมูล ติดตามสถานะ และจัดการข้อมูลตัวอย่างสำหรับ demo",
      "en": "Mission Template page for admins to manage data, monitor status, and operate the demo workflow."
    },
    "kpis": [
      {
        "label": {
          "th": "Daily Missions",
          "en": "Daily Missions"
        },
        "value": "3",
        "trend": "Today"
      },
      {
        "label": {
          "th": "Weekly Missions",
          "en": "Weekly Missions"
        },
        "value": "2",
        "trend": "This week"
      },
      {
        "label": {
          "th": "Completed",
          "en": "Completed"
        },
        "value": "7",
        "trend": "+2"
      },
      {
        "label": {
          "th": "Mission Points",
          "en": "Mission Points"
        },
        "value": "180",
        "trend": "+50"
      }
    ],
    "sections": [
      {
        "title": {
          "th": "ภาพรวมหน้า",
          "en": "Page Overview"
        },
        "body": {
          "th": "หน้านี้ออกแบบเป็น card-based layout ตามโครง prototype ใช้สำหรับดูข้อมูลภารกิจ, การจัดการ พร้อมปุ่มเชื่อมต่อไปยังขั้นตอนถัดไป",
          "en": "This page uses the card-based prototype layout to show mission, management information and continue to the next workflow."
        },
        "items": [
          {
            "th": "แสดง KPI cards ด้านบนเพื่อสรุปสถานะสำคัญ",
            "en": "Top KPI cards summarize important status values."
          },
          {
            "th": "ใช้ตารางหรือการ์ดรายการสำหรับข้อมูลหลัก",
            "en": "Tables or list cards display the main records."
          },
          {
            "th": "มีปุ่ม Action เพื่อกดไปหน้าถัดไปใน Demo",
            "en": "Action buttons navigate to related demo pages."
          }
        ]
      },
      {
        "title": {
          "th": "ข้อมูลตัวอย่างสำหรับ Demo",
          "en": "Demo Data"
        },
        "body": {
          "th": "ข้อมูลทั้งหมดเป็น mock data เพื่อใช้ทดสอบ flow ก่อนเชื่อมต่อ backend จริง",
          "en": "All information is mock data for testing the workflow before backend integration."
        },
        "items": [
          {
            "th": "รองรับภาษาไทยและอังกฤษผ่านปุ่มใน Topbar",
            "en": "Thai and English are supported from the Topbar toggle."
          },
          {
            "th": "รองรับธีมสว่างและมืดผ่าน Theme Toggle",
            "en": "Light and dark themes are supported from the Theme Toggle."
          },
          {
            "th": "Sidebar และปุ่มในหน้าเชื่อมต่อ route จริงทุกหน้า",
            "en": "Sidebar and page buttons connect to real demo routes."
          }
        ]
      }
    ],
    "rows": [
      {
        "name": "Complete one lesson",
        "status": "Active",
        "owner": "Daily",
        "progress": "1/1"
      },
      {
        "name": "Pass one quiz",
        "status": "Active",
        "owner": "Daily",
        "progress": "0/1"
      },
      {
        "name": "Update IDP progress",
        "status": "Completed",
        "owner": "Weekly",
        "progress": "1/1"
      }
    ],
    "actions": [
      {
        "label": {
          "th": "กลับ Dashboard",
          "en": "Back to Dashboard"
        },
        "href": "/admin/dashboard"
      },
      {
        "label": {
          "th": "ดู Reports",
          "en": "View Reports"
        },
        "href": "/admin/reports"
      }
    ],
    "tags": [
      "mission",
      "management"
    ]
  },
  "admin-mission-management-user-mission-progress": {
    "id": "admin-mission-management-user-mission-progress",
    "role": "admin",
    "path": "/admin/mission-management/user-mission-progress",
    "title": {
      "th": "ความคืบหน้าภารกิจผู้ใช้",
      "en": "User Mission Progress"
    },
    "description": {
      "th": "หน้าความคืบหน้าภารกิจผู้ใช้สำหรับผู้ดูแลระบบ ใช้บริหารข้อมูล ติดตามสถานะ และจัดการข้อมูลตัวอย่างสำหรับ demo",
      "en": "User Mission Progress page for admins to manage data, monitor status, and operate the demo workflow."
    },
    "kpis": [
      {
        "label": {
          "th": "Daily Missions",
          "en": "Daily Missions"
        },
        "value": "3",
        "trend": "Today"
      },
      {
        "label": {
          "th": "Weekly Missions",
          "en": "Weekly Missions"
        },
        "value": "2",
        "trend": "This week"
      },
      {
        "label": {
          "th": "Completed",
          "en": "Completed"
        },
        "value": "7",
        "trend": "+2"
      },
      {
        "label": {
          "th": "Mission Points",
          "en": "Mission Points"
        },
        "value": "180",
        "trend": "+50"
      }
    ],
    "sections": [
      {
        "title": {
          "th": "ภาพรวมหน้า",
          "en": "Page Overview"
        },
        "body": {
          "th": "หน้านี้ออกแบบเป็น card-based layout ตามโครง prototype ใช้สำหรับดูข้อมูลภารกิจ, ผู้ใช้, การจัดการ พร้อมปุ่มเชื่อมต่อไปยังขั้นตอนถัดไป",
          "en": "This page uses the card-based prototype layout to show mission, user, management information and continue to the next workflow."
        },
        "items": [
          {
            "th": "แสดง KPI cards ด้านบนเพื่อสรุปสถานะสำคัญ",
            "en": "Top KPI cards summarize important status values."
          },
          {
            "th": "ใช้ตารางหรือการ์ดรายการสำหรับข้อมูลหลัก",
            "en": "Tables or list cards display the main records."
          },
          {
            "th": "มีปุ่ม Action เพื่อกดไปหน้าถัดไปใน Demo",
            "en": "Action buttons navigate to related demo pages."
          }
        ]
      },
      {
        "title": {
          "th": "ข้อมูลตัวอย่างสำหรับ Demo",
          "en": "Demo Data"
        },
        "body": {
          "th": "ข้อมูลทั้งหมดเป็น mock data เพื่อใช้ทดสอบ flow ก่อนเชื่อมต่อ backend จริง",
          "en": "All information is mock data for testing the workflow before backend integration."
        },
        "items": [
          {
            "th": "รองรับภาษาไทยและอังกฤษผ่านปุ่มใน Topbar",
            "en": "Thai and English are supported from the Topbar toggle."
          },
          {
            "th": "รองรับธีมสว่างและมืดผ่าน Theme Toggle",
            "en": "Light and dark themes are supported from the Theme Toggle."
          },
          {
            "th": "Sidebar และปุ่มในหน้าเชื่อมต่อ route จริงทุกหน้า",
            "en": "Sidebar and page buttons connect to real demo routes."
          }
        ]
      }
    ],
    "rows": [
      {
        "name": "Complete one lesson",
        "status": "Active",
        "owner": "Daily",
        "progress": "1/1"
      },
      {
        "name": "Pass one quiz",
        "status": "Active",
        "owner": "Daily",
        "progress": "0/1"
      },
      {
        "name": "Update IDP progress",
        "status": "Completed",
        "owner": "Weekly",
        "progress": "1/1"
      }
    ],
    "actions": [
      {
        "label": {
          "th": "กลับ Dashboard",
          "en": "Back to Dashboard"
        },
        "href": "/admin/dashboard"
      },
      {
        "label": {
          "th": "ดู Reports",
          "en": "View Reports"
        },
        "href": "/admin/reports"
      }
    ],
    "tags": [
      "mission",
      "user",
      "management"
    ]
  },
  "admin-points-rule": {
    "id": "admin-points-rule",
    "role": "admin",
    "path": "/admin/points-rule",
    "title": {
      "th": "กติกาคะแนน",
      "en": "Points Rule"
    },
    "description": {
      "th": "หน้ากติกาคะแนนสำหรับผู้ดูแลระบบ ใช้บริหารข้อมูล ติดตามสถานะ และจัดการข้อมูลตัวอย่างสำหรับ demo",
      "en": "Points Rule page for admins to manage data, monitor status, and operate the demo workflow."
    },
    "kpis": [
      {
        "label": {
          "th": "Available Points",
          "en": "Available Points"
        },
        "value": "2,450",
        "trend": "+180"
      },
      {
        "label": {
          "th": "Used Points",
          "en": "Used Points"
        },
        "value": "800",
        "trend": "Redeemed"
      },
      {
        "label": {
          "th": "Expiring Points",
          "en": "Expiring Points"
        },
        "value": "120",
        "trend": "30 days"
      },
      {
        "label": {
          "th": "Badges",
          "en": "Badges"
        },
        "value": "9",
        "trend": "+1"
      }
    ],
    "sections": [
      {
        "title": {
          "th": "ภาพรวมหน้า",
          "en": "Page Overview"
        },
        "body": {
          "th": "หน้านี้ออกแบบเป็น card-based layout ตามโครง prototype ใช้สำหรับดูข้อมูลคะแนน พร้อมปุ่มเชื่อมต่อไปยังขั้นตอนถัดไป",
          "en": "This page uses the card-based prototype layout to show points information and continue to the next workflow."
        },
        "items": [
          {
            "th": "แสดง KPI cards ด้านบนเพื่อสรุปสถานะสำคัญ",
            "en": "Top KPI cards summarize important status values."
          },
          {
            "th": "ใช้ตารางหรือการ์ดรายการสำหรับข้อมูลหลัก",
            "en": "Tables or list cards display the main records."
          },
          {
            "th": "มีปุ่ม Action เพื่อกดไปหน้าถัดไปใน Demo",
            "en": "Action buttons navigate to related demo pages."
          }
        ]
      },
      {
        "title": {
          "th": "ข้อมูลตัวอย่างสำหรับ Demo",
          "en": "Demo Data"
        },
        "body": {
          "th": "ข้อมูลทั้งหมดเป็น mock data เพื่อใช้ทดสอบ flow ก่อนเชื่อมต่อ backend จริง",
          "en": "All information is mock data for testing the workflow before backend integration."
        },
        "items": [
          {
            "th": "รองรับภาษาไทยและอังกฤษผ่านปุ่มใน Topbar",
            "en": "Thai and English are supported from the Topbar toggle."
          },
          {
            "th": "รองรับธีมสว่างและมืดผ่าน Theme Toggle",
            "en": "Light and dark themes are supported from the Theme Toggle."
          },
          {
            "th": "Sidebar และปุ่มในหน้าเชื่อมต่อ route จริงทุกหน้า",
            "en": "Sidebar and page buttons connect to real demo routes."
          }
        ]
      }
    ],
    "rows": [
      {
        "name": "Create Impact",
        "status": "Active",
        "owner": "System",
        "progress": "Ready"
      },
      {
        "name": "Adaptive Learning",
        "status": "Pending",
        "owner": "AI",
        "progress": "In review"
      },
      {
        "name": "Reward Pickup",
        "status": "Completed",
        "owner": "Admin",
        "progress": "Closed"
      }
    ],
    "actions": [
      {
        "label": {
          "th": "กลับ Dashboard",
          "en": "Back to Dashboard"
        },
        "href": "/admin/dashboard"
      },
      {
        "label": {
          "th": "ดู Reports",
          "en": "View Reports"
        },
        "href": "/admin/reports"
      }
    ],
    "tags": [
      "points"
    ]
  },
  "admin-points-rule-point-transaction-log": {
    "id": "admin-points-rule-point-transaction-log",
    "role": "admin",
    "path": "/admin/points-rule/point-transaction-log",
    "title": {
      "th": "บันทึกรายการคะแนน",
      "en": "Point Transaction Log"
    },
    "description": {
      "th": "หน้าบันทึกรายการคะแนนสำหรับผู้ดูแลระบบ ใช้บริหารข้อมูล ติดตามสถานะ และจัดการข้อมูลตัวอย่างสำหรับ demo",
      "en": "Point Transaction Log page for admins to manage data, monitor status, and operate the demo workflow."
    },
    "kpis": [
      {
        "label": {
          "th": "Available Points",
          "en": "Available Points"
        },
        "value": "2,450",
        "trend": "+180"
      },
      {
        "label": {
          "th": "Used Points",
          "en": "Used Points"
        },
        "value": "800",
        "trend": "Redeemed"
      },
      {
        "label": {
          "th": "Expiring Points",
          "en": "Expiring Points"
        },
        "value": "120",
        "trend": "30 days"
      },
      {
        "label": {
          "th": "Badges",
          "en": "Badges"
        },
        "value": "9",
        "trend": "+1"
      }
    ],
    "sections": [
      {
        "title": {
          "th": "ภาพรวมหน้า",
          "en": "Page Overview"
        },
        "body": {
          "th": "หน้านี้ออกแบบเป็น card-based layout ตามโครง prototype ใช้สำหรับดูข้อมูลคะแนน พร้อมปุ่มเชื่อมต่อไปยังขั้นตอนถัดไป",
          "en": "This page uses the card-based prototype layout to show points information and continue to the next workflow."
        },
        "items": [
          {
            "th": "แสดง KPI cards ด้านบนเพื่อสรุปสถานะสำคัญ",
            "en": "Top KPI cards summarize important status values."
          },
          {
            "th": "ใช้ตารางหรือการ์ดรายการสำหรับข้อมูลหลัก",
            "en": "Tables or list cards display the main records."
          },
          {
            "th": "มีปุ่ม Action เพื่อกดไปหน้าถัดไปใน Demo",
            "en": "Action buttons navigate to related demo pages."
          }
        ]
      },
      {
        "title": {
          "th": "ข้อมูลตัวอย่างสำหรับ Demo",
          "en": "Demo Data"
        },
        "body": {
          "th": "ข้อมูลทั้งหมดเป็น mock data เพื่อใช้ทดสอบ flow ก่อนเชื่อมต่อ backend จริง",
          "en": "All information is mock data for testing the workflow before backend integration."
        },
        "items": [
          {
            "th": "รองรับภาษาไทยและอังกฤษผ่านปุ่มใน Topbar",
            "en": "Thai and English are supported from the Topbar toggle."
          },
          {
            "th": "รองรับธีมสว่างและมืดผ่าน Theme Toggle",
            "en": "Light and dark themes are supported from the Theme Toggle."
          },
          {
            "th": "Sidebar และปุ่มในหน้าเชื่อมต่อ route จริงทุกหน้า",
            "en": "Sidebar and page buttons connect to real demo routes."
          }
        ]
      }
    ],
    "rows": [
      {
        "name": "Create Impact",
        "status": "Active",
        "owner": "System",
        "progress": "Ready"
      },
      {
        "name": "Adaptive Learning",
        "status": "Pending",
        "owner": "AI",
        "progress": "In review"
      },
      {
        "name": "Reward Pickup",
        "status": "Completed",
        "owner": "Admin",
        "progress": "Closed"
      }
    ],
    "actions": [
      {
        "label": {
          "th": "กลับ Dashboard",
          "en": "Back to Dashboard"
        },
        "href": "/admin/dashboard"
      },
      {
        "label": {
          "th": "ดู Reports",
          "en": "View Reports"
        },
        "href": "/admin/reports"
      }
    ],
    "tags": [
      "points"
    ]
  },
  "admin-points-rule-point-expiration": {
    "id": "admin-points-rule-point-expiration",
    "role": "admin",
    "path": "/admin/points-rule/point-expiration",
    "title": {
      "th": "คะแนนหมดอายุ",
      "en": "Point Expiration"
    },
    "description": {
      "th": "หน้าคะแนนหมดอายุสำหรับผู้ดูแลระบบ ใช้บริหารข้อมูล ติดตามสถานะ และจัดการข้อมูลตัวอย่างสำหรับ demo",
      "en": "Point Expiration page for admins to manage data, monitor status, and operate the demo workflow."
    },
    "kpis": [
      {
        "label": {
          "th": "Available Points",
          "en": "Available Points"
        },
        "value": "2,450",
        "trend": "+180"
      },
      {
        "label": {
          "th": "Used Points",
          "en": "Used Points"
        },
        "value": "800",
        "trend": "Redeemed"
      },
      {
        "label": {
          "th": "Expiring Points",
          "en": "Expiring Points"
        },
        "value": "120",
        "trend": "30 days"
      },
      {
        "label": {
          "th": "Badges",
          "en": "Badges"
        },
        "value": "9",
        "trend": "+1"
      }
    ],
    "sections": [
      {
        "title": {
          "th": "ภาพรวมหน้า",
          "en": "Page Overview"
        },
        "body": {
          "th": "หน้านี้ออกแบบเป็น card-based layout ตามโครง prototype ใช้สำหรับดูข้อมูลคะแนน พร้อมปุ่มเชื่อมต่อไปยังขั้นตอนถัดไป",
          "en": "This page uses the card-based prototype layout to show points information and continue to the next workflow."
        },
        "items": [
          {
            "th": "แสดง KPI cards ด้านบนเพื่อสรุปสถานะสำคัญ",
            "en": "Top KPI cards summarize important status values."
          },
          {
            "th": "ใช้ตารางหรือการ์ดรายการสำหรับข้อมูลหลัก",
            "en": "Tables or list cards display the main records."
          },
          {
            "th": "มีปุ่ม Action เพื่อกดไปหน้าถัดไปใน Demo",
            "en": "Action buttons navigate to related demo pages."
          }
        ]
      },
      {
        "title": {
          "th": "ข้อมูลตัวอย่างสำหรับ Demo",
          "en": "Demo Data"
        },
        "body": {
          "th": "ข้อมูลทั้งหมดเป็น mock data เพื่อใช้ทดสอบ flow ก่อนเชื่อมต่อ backend จริง",
          "en": "All information is mock data for testing the workflow before backend integration."
        },
        "items": [
          {
            "th": "รองรับภาษาไทยและอังกฤษผ่านปุ่มใน Topbar",
            "en": "Thai and English are supported from the Topbar toggle."
          },
          {
            "th": "รองรับธีมสว่างและมืดผ่าน Theme Toggle",
            "en": "Light and dark themes are supported from the Theme Toggle."
          },
          {
            "th": "Sidebar และปุ่มในหน้าเชื่อมต่อ route จริงทุกหน้า",
            "en": "Sidebar and page buttons connect to real demo routes."
          }
        ]
      }
    ],
    "rows": [
      {
        "name": "Create Impact",
        "status": "Active",
        "owner": "System",
        "progress": "Ready"
      },
      {
        "name": "Adaptive Learning",
        "status": "Pending",
        "owner": "AI",
        "progress": "In review"
      },
      {
        "name": "Reward Pickup",
        "status": "Completed",
        "owner": "Admin",
        "progress": "Closed"
      }
    ],
    "actions": [
      {
        "label": {
          "th": "กลับ Dashboard",
          "en": "Back to Dashboard"
        },
        "href": "/admin/dashboard"
      },
      {
        "label": {
          "th": "ดู Reports",
          "en": "View Reports"
        },
        "href": "/admin/reports"
      }
    ],
    "tags": [
      "points"
    ]
  },
  "admin-points-rule-point-adjustment": {
    "id": "admin-points-rule-point-adjustment",
    "role": "admin",
    "path": "/admin/points-rule/point-adjustment",
    "title": {
      "th": "ปรับคะแนน",
      "en": "Point Adjustment"
    },
    "description": {
      "th": "หน้าปรับคะแนนสำหรับผู้ดูแลระบบ ใช้บริหารข้อมูล ติดตามสถานะ และจัดการข้อมูลตัวอย่างสำหรับ demo",
      "en": "Point Adjustment page for admins to manage data, monitor status, and operate the demo workflow."
    },
    "kpis": [
      {
        "label": {
          "th": "Available Points",
          "en": "Available Points"
        },
        "value": "2,450",
        "trend": "+180"
      },
      {
        "label": {
          "th": "Used Points",
          "en": "Used Points"
        },
        "value": "800",
        "trend": "Redeemed"
      },
      {
        "label": {
          "th": "Expiring Points",
          "en": "Expiring Points"
        },
        "value": "120",
        "trend": "30 days"
      },
      {
        "label": {
          "th": "Badges",
          "en": "Badges"
        },
        "value": "9",
        "trend": "+1"
      }
    ],
    "sections": [
      {
        "title": {
          "th": "ภาพรวมหน้า",
          "en": "Page Overview"
        },
        "body": {
          "th": "หน้านี้ออกแบบเป็น card-based layout ตามโครง prototype ใช้สำหรับดูข้อมูลคะแนน พร้อมปุ่มเชื่อมต่อไปยังขั้นตอนถัดไป",
          "en": "This page uses the card-based prototype layout to show points information and continue to the next workflow."
        },
        "items": [
          {
            "th": "แสดง KPI cards ด้านบนเพื่อสรุปสถานะสำคัญ",
            "en": "Top KPI cards summarize important status values."
          },
          {
            "th": "ใช้ตารางหรือการ์ดรายการสำหรับข้อมูลหลัก",
            "en": "Tables or list cards display the main records."
          },
          {
            "th": "มีปุ่ม Action เพื่อกดไปหน้าถัดไปใน Demo",
            "en": "Action buttons navigate to related demo pages."
          }
        ]
      },
      {
        "title": {
          "th": "ข้อมูลตัวอย่างสำหรับ Demo",
          "en": "Demo Data"
        },
        "body": {
          "th": "ข้อมูลทั้งหมดเป็น mock data เพื่อใช้ทดสอบ flow ก่อนเชื่อมต่อ backend จริง",
          "en": "All information is mock data for testing the workflow before backend integration."
        },
        "items": [
          {
            "th": "รองรับภาษาไทยและอังกฤษผ่านปุ่มใน Topbar",
            "en": "Thai and English are supported from the Topbar toggle."
          },
          {
            "th": "รองรับธีมสว่างและมืดผ่าน Theme Toggle",
            "en": "Light and dark themes are supported from the Theme Toggle."
          },
          {
            "th": "Sidebar และปุ่มในหน้าเชื่อมต่อ route จริงทุกหน้า",
            "en": "Sidebar and page buttons connect to real demo routes."
          }
        ]
      }
    ],
    "rows": [
      {
        "name": "Create Impact",
        "status": "Active",
        "owner": "System",
        "progress": "Ready"
      },
      {
        "name": "Adaptive Learning",
        "status": "Pending",
        "owner": "AI",
        "progress": "In review"
      },
      {
        "name": "Reward Pickup",
        "status": "Completed",
        "owner": "Admin",
        "progress": "Closed"
      }
    ],
    "actions": [
      {
        "label": {
          "th": "กลับ Dashboard",
          "en": "Back to Dashboard"
        },
        "href": "/admin/dashboard"
      },
      {
        "label": {
          "th": "ดู Reports",
          "en": "View Reports"
        },
        "href": "/admin/reports"
      }
    ],
    "tags": [
      "points"
    ]
  },
  "admin-rewards-management": {
    "id": "admin-rewards-management",
    "role": "admin",
    "path": "/admin/rewards-management",
    "title": {
      "th": "จัดการรางวัล",
      "en": "Rewards Management"
    },
    "description": {
      "th": "หน้าจัดการรางวัลสำหรับผู้ดูแลระบบ ใช้บริหารข้อมูล ติดตามสถานะ และจัดการข้อมูลตัวอย่างสำหรับ demo",
      "en": "Rewards Management page for admins to manage data, monitor status, and operate the demo workflow."
    },
    "kpis": [
      {
        "label": {
          "th": "Reward Catalog",
          "en": "Reward Catalog"
        },
        "value": "24",
        "trend": "Items"
      },
      {
        "label": {
          "th": "Pending Approval",
          "en": "Pending Approval"
        },
        "value": "5",
        "trend": "Review"
      },
      {
        "label": {
          "th": "Pending Pickup",
          "en": "Pending Pickup"
        },
        "value": "3",
        "trend": "Ready"
      },
      {
        "label": {
          "th": "Claimed",
          "en": "Claimed"
        },
        "value": "18",
        "trend": "+4"
      }
    ],
    "sections": [
      {
        "title": {
          "th": "ภาพรวมหน้า",
          "en": "Page Overview"
        },
        "body": {
          "th": "หน้านี้ออกแบบเป็น card-based layout ตามโครง prototype ใช้สำหรับดูข้อมูลรางวัล, การจัดการ พร้อมปุ่มเชื่อมต่อไปยังขั้นตอนถัดไป",
          "en": "This page uses the card-based prototype layout to show reward, management information and continue to the next workflow."
        },
        "items": [
          {
            "th": "แสดง KPI cards ด้านบนเพื่อสรุปสถานะสำคัญ",
            "en": "Top KPI cards summarize important status values."
          },
          {
            "th": "ใช้ตารางหรือการ์ดรายการสำหรับข้อมูลหลัก",
            "en": "Tables or list cards display the main records."
          },
          {
            "th": "มีปุ่ม Action เพื่อกดไปหน้าถัดไปใน Demo",
            "en": "Action buttons navigate to related demo pages."
          }
        ]
      },
      {
        "title": {
          "th": "ข้อมูลตัวอย่างสำหรับ Demo",
          "en": "Demo Data"
        },
        "body": {
          "th": "ข้อมูลทั้งหมดเป็น mock data เพื่อใช้ทดสอบ flow ก่อนเชื่อมต่อ backend จริง",
          "en": "All information is mock data for testing the workflow before backend integration."
        },
        "items": [
          {
            "th": "รองรับภาษาไทยและอังกฤษผ่านปุ่มใน Topbar",
            "en": "Thai and English are supported from the Topbar toggle."
          },
          {
            "th": "รองรับธีมสว่างและมืดผ่าน Theme Toggle",
            "en": "Light and dark themes are supported from the Theme Toggle."
          },
          {
            "th": "Sidebar และปุ่มในหน้าเชื่อมต่อ route จริงทุกหน้า",
            "en": "Sidebar and page buttons connect to real demo routes."
          }
        ]
      }
    ],
    "rows": [
      {
        "name": "1Moby T-Shirt",
        "status": "Pending Pickup",
        "owner": "Employee",
        "progress": "800 pts"
      },
      {
        "name": "Coffee Voucher",
        "status": "Available",
        "owner": "Catalog",
        "progress": "300 pts"
      },
      {
        "name": "Learning Gift Set",
        "status": "Pending Approval",
        "owner": "Admin",
        "progress": "1,200 pts"
      }
    ],
    "actions": [
      {
        "label": {
          "th": "เพิ่มรางวัล",
          "en": "Add Reward"
        },
        "href": "/admin/rewards-management/add-edit-reward"
      },
      {
        "label": {
          "th": "อนุมัติรางวัล",
          "en": "Reward Approval"
        },
        "href": "/admin/rewards-management/reward-approval"
      },
      {
        "label": {
          "th": "จัดการรับรางวัล",
          "en": "Pickup Management"
        },
        "href": "/admin/rewards-management/reward-pickup-management"
      }
    ],
    "tags": [
      "reward",
      "management"
    ]
  },
  "admin-rewards-management-add-edit-reward": {
    "id": "admin-rewards-management-add-edit-reward",
    "role": "admin",
    "path": "/admin/rewards-management/add-edit-reward",
    "title": {
      "th": "เพิ่ม / แก้ไขรางวัล",
      "en": "Add / Edit Reward"
    },
    "description": {
      "th": "หน้าเพิ่ม / แก้ไขรางวัลสำหรับผู้ดูแลระบบ ใช้บริหารข้อมูล ติดตามสถานะ และจัดการข้อมูลตัวอย่างสำหรับ demo",
      "en": "Add / Edit Reward page for admins to manage data, monitor status, and operate the demo workflow."
    },
    "kpis": [
      {
        "label": {
          "th": "Reward Catalog",
          "en": "Reward Catalog"
        },
        "value": "24",
        "trend": "Items"
      },
      {
        "label": {
          "th": "Pending Approval",
          "en": "Pending Approval"
        },
        "value": "5",
        "trend": "Review"
      },
      {
        "label": {
          "th": "Pending Pickup",
          "en": "Pending Pickup"
        },
        "value": "3",
        "trend": "Ready"
      },
      {
        "label": {
          "th": "Claimed",
          "en": "Claimed"
        },
        "value": "18",
        "trend": "+4"
      }
    ],
    "sections": [
      {
        "title": {
          "th": "ภาพรวมหน้า",
          "en": "Page Overview"
        },
        "body": {
          "th": "หน้านี้ออกแบบเป็น card-based layout ตามโครง prototype ใช้สำหรับดูข้อมูลรางวัล, การจัดการ พร้อมปุ่มเชื่อมต่อไปยังขั้นตอนถัดไป",
          "en": "This page uses the card-based prototype layout to show reward, management information and continue to the next workflow."
        },
        "items": [
          {
            "th": "แสดง KPI cards ด้านบนเพื่อสรุปสถานะสำคัญ",
            "en": "Top KPI cards summarize important status values."
          },
          {
            "th": "ใช้ตารางหรือการ์ดรายการสำหรับข้อมูลหลัก",
            "en": "Tables or list cards display the main records."
          },
          {
            "th": "มีปุ่ม Action เพื่อกดไปหน้าถัดไปใน Demo",
            "en": "Action buttons navigate to related demo pages."
          }
        ]
      },
      {
        "title": {
          "th": "ข้อมูลตัวอย่างสำหรับ Demo",
          "en": "Demo Data"
        },
        "body": {
          "th": "ข้อมูลทั้งหมดเป็น mock data เพื่อใช้ทดสอบ flow ก่อนเชื่อมต่อ backend จริง",
          "en": "All information is mock data for testing the workflow before backend integration."
        },
        "items": [
          {
            "th": "รองรับภาษาไทยและอังกฤษผ่านปุ่มใน Topbar",
            "en": "Thai and English are supported from the Topbar toggle."
          },
          {
            "th": "รองรับธีมสว่างและมืดผ่าน Theme Toggle",
            "en": "Light and dark themes are supported from the Theme Toggle."
          },
          {
            "th": "Sidebar และปุ่มในหน้าเชื่อมต่อ route จริงทุกหน้า",
            "en": "Sidebar and page buttons connect to real demo routes."
          }
        ]
      }
    ],
    "rows": [
      {
        "name": "1Moby T-Shirt",
        "status": "Pending Pickup",
        "owner": "Employee",
        "progress": "800 pts"
      },
      {
        "name": "Coffee Voucher",
        "status": "Available",
        "owner": "Catalog",
        "progress": "300 pts"
      },
      {
        "name": "Learning Gift Set",
        "status": "Pending Approval",
        "owner": "Admin",
        "progress": "1,200 pts"
      }
    ],
    "actions": [
      {
        "label": {
          "th": "เพิ่มรางวัล",
          "en": "Add Reward"
        },
        "href": "/admin/rewards-management/add-edit-reward"
      },
      {
        "label": {
          "th": "อนุมัติรางวัล",
          "en": "Reward Approval"
        },
        "href": "/admin/rewards-management/reward-approval"
      },
      {
        "label": {
          "th": "จัดการรับรางวัล",
          "en": "Pickup Management"
        },
        "href": "/admin/rewards-management/reward-pickup-management"
      }
    ],
    "tags": [
      "reward",
      "management"
    ]
  },
  "admin-rewards-management-badge-management": {
    "id": "admin-rewards-management-badge-management",
    "role": "admin",
    "path": "/admin/rewards-management/badge-management",
    "title": {
      "th": "จัดการเหรียญตรา",
      "en": "Badge Management"
    },
    "description": {
      "th": "หน้าจัดการเหรียญตราสำหรับผู้ดูแลระบบ ใช้บริหารข้อมูล ติดตามสถานะ และจัดการข้อมูลตัวอย่างสำหรับ demo",
      "en": "Badge Management page for admins to manage data, monitor status, and operate the demo workflow."
    },
    "kpis": [
      {
        "label": {
          "th": "Reward Catalog",
          "en": "Reward Catalog"
        },
        "value": "24",
        "trend": "Items"
      },
      {
        "label": {
          "th": "Pending Approval",
          "en": "Pending Approval"
        },
        "value": "5",
        "trend": "Review"
      },
      {
        "label": {
          "th": "Pending Pickup",
          "en": "Pending Pickup"
        },
        "value": "3",
        "trend": "Ready"
      },
      {
        "label": {
          "th": "Claimed",
          "en": "Claimed"
        },
        "value": "18",
        "trend": "+4"
      }
    ],
    "sections": [
      {
        "title": {
          "th": "ภาพรวมหน้า",
          "en": "Page Overview"
        },
        "body": {
          "th": "หน้านี้ออกแบบเป็น card-based layout ตามโครง prototype ใช้สำหรับดูข้อมูลรางวัล, การจัดการ พร้อมปุ่มเชื่อมต่อไปยังขั้นตอนถัดไป",
          "en": "This page uses the card-based prototype layout to show reward, management information and continue to the next workflow."
        },
        "items": [
          {
            "th": "แสดง KPI cards ด้านบนเพื่อสรุปสถานะสำคัญ",
            "en": "Top KPI cards summarize important status values."
          },
          {
            "th": "ใช้ตารางหรือการ์ดรายการสำหรับข้อมูลหลัก",
            "en": "Tables or list cards display the main records."
          },
          {
            "th": "มีปุ่ม Action เพื่อกดไปหน้าถัดไปใน Demo",
            "en": "Action buttons navigate to related demo pages."
          }
        ]
      },
      {
        "title": {
          "th": "ข้อมูลตัวอย่างสำหรับ Demo",
          "en": "Demo Data"
        },
        "body": {
          "th": "ข้อมูลทั้งหมดเป็น mock data เพื่อใช้ทดสอบ flow ก่อนเชื่อมต่อ backend จริง",
          "en": "All information is mock data for testing the workflow before backend integration."
        },
        "items": [
          {
            "th": "รองรับภาษาไทยและอังกฤษผ่านปุ่มใน Topbar",
            "en": "Thai and English are supported from the Topbar toggle."
          },
          {
            "th": "รองรับธีมสว่างและมืดผ่าน Theme Toggle",
            "en": "Light and dark themes are supported from the Theme Toggle."
          },
          {
            "th": "Sidebar และปุ่มในหน้าเชื่อมต่อ route จริงทุกหน้า",
            "en": "Sidebar and page buttons connect to real demo routes."
          }
        ]
      }
    ],
    "rows": [
      {
        "name": "1Moby T-Shirt",
        "status": "Pending Pickup",
        "owner": "Employee",
        "progress": "800 pts"
      },
      {
        "name": "Coffee Voucher",
        "status": "Available",
        "owner": "Catalog",
        "progress": "300 pts"
      },
      {
        "name": "Learning Gift Set",
        "status": "Pending Approval",
        "owner": "Admin",
        "progress": "1,200 pts"
      }
    ],
    "actions": [
      {
        "label": {
          "th": "เพิ่มรางวัล",
          "en": "Add Reward"
        },
        "href": "/admin/rewards-management/add-edit-reward"
      },
      {
        "label": {
          "th": "อนุมัติรางวัล",
          "en": "Reward Approval"
        },
        "href": "/admin/rewards-management/reward-approval"
      },
      {
        "label": {
          "th": "จัดการรับรางวัล",
          "en": "Pickup Management"
        },
        "href": "/admin/rewards-management/reward-pickup-management"
      }
    ],
    "tags": [
      "reward",
      "management"
    ]
  },
  "admin-rewards-management-reward-approval": {
    "id": "admin-rewards-management-reward-approval",
    "role": "admin",
    "path": "/admin/rewards-management/reward-approval",
    "title": {
      "th": "อนุมัติการแลกรางวัล",
      "en": "Reward Approval"
    },
    "description": {
      "th": "หน้าอนุมัติการแลกรางวัลสำหรับผู้ดูแลระบบ ใช้บริหารข้อมูล ติดตามสถานะ และจัดการข้อมูลตัวอย่างสำหรับ demo",
      "en": "Reward Approval page for admins to manage data, monitor status, and operate the demo workflow."
    },
    "kpis": [
      {
        "label": {
          "th": "Reward Catalog",
          "en": "Reward Catalog"
        },
        "value": "24",
        "trend": "Items"
      },
      {
        "label": {
          "th": "Pending Approval",
          "en": "Pending Approval"
        },
        "value": "5",
        "trend": "Review"
      },
      {
        "label": {
          "th": "Pending Pickup",
          "en": "Pending Pickup"
        },
        "value": "3",
        "trend": "Ready"
      },
      {
        "label": {
          "th": "Claimed",
          "en": "Claimed"
        },
        "value": "18",
        "trend": "+4"
      }
    ],
    "sections": [
      {
        "title": {
          "th": "ภาพรวมหน้า",
          "en": "Page Overview"
        },
        "body": {
          "th": "หน้านี้ออกแบบเป็น card-based layout ตามโครง prototype ใช้สำหรับดูข้อมูลรางวัล, การจัดการ พร้อมปุ่มเชื่อมต่อไปยังขั้นตอนถัดไป",
          "en": "This page uses the card-based prototype layout to show reward, management information and continue to the next workflow."
        },
        "items": [
          {
            "th": "แสดง KPI cards ด้านบนเพื่อสรุปสถานะสำคัญ",
            "en": "Top KPI cards summarize important status values."
          },
          {
            "th": "ใช้ตารางหรือการ์ดรายการสำหรับข้อมูลหลัก",
            "en": "Tables or list cards display the main records."
          },
          {
            "th": "มีปุ่ม Action เพื่อกดไปหน้าถัดไปใน Demo",
            "en": "Action buttons navigate to related demo pages."
          }
        ]
      },
      {
        "title": {
          "th": "ข้อมูลตัวอย่างสำหรับ Demo",
          "en": "Demo Data"
        },
        "body": {
          "th": "ข้อมูลทั้งหมดเป็น mock data เพื่อใช้ทดสอบ flow ก่อนเชื่อมต่อ backend จริง",
          "en": "All information is mock data for testing the workflow before backend integration."
        },
        "items": [
          {
            "th": "รองรับภาษาไทยและอังกฤษผ่านปุ่มใน Topbar",
            "en": "Thai and English are supported from the Topbar toggle."
          },
          {
            "th": "รองรับธีมสว่างและมืดผ่าน Theme Toggle",
            "en": "Light and dark themes are supported from the Theme Toggle."
          },
          {
            "th": "Sidebar และปุ่มในหน้าเชื่อมต่อ route จริงทุกหน้า",
            "en": "Sidebar and page buttons connect to real demo routes."
          }
        ]
      }
    ],
    "rows": [
      {
        "name": "1Moby T-Shirt",
        "status": "Pending Pickup",
        "owner": "Employee",
        "progress": "800 pts"
      },
      {
        "name": "Coffee Voucher",
        "status": "Available",
        "owner": "Catalog",
        "progress": "300 pts"
      },
      {
        "name": "Learning Gift Set",
        "status": "Pending Approval",
        "owner": "Admin",
        "progress": "1,200 pts"
      }
    ],
    "actions": [
      {
        "label": {
          "th": "เพิ่มรางวัล",
          "en": "Add Reward"
        },
        "href": "/admin/rewards-management/add-edit-reward"
      },
      {
        "label": {
          "th": "อนุมัติรางวัล",
          "en": "Reward Approval"
        },
        "href": "/admin/rewards-management/reward-approval"
      },
      {
        "label": {
          "th": "จัดการรับรางวัล",
          "en": "Pickup Management"
        },
        "href": "/admin/rewards-management/reward-pickup-management"
      }
    ],
    "tags": [
      "reward",
      "management"
    ]
  },
  "admin-rewards-management-reward-pickup-management": {
    "id": "admin-rewards-management-reward-pickup-management",
    "role": "admin",
    "path": "/admin/rewards-management/reward-pickup-management",
    "title": {
      "th": "จัดการรับรางวัล",
      "en": "Reward Pickup Management"
    },
    "description": {
      "th": "หน้าจัดการรับรางวัลสำหรับผู้ดูแลระบบ ใช้บริหารข้อมูล ติดตามสถานะ และจัดการข้อมูลตัวอย่างสำหรับ demo",
      "en": "Reward Pickup Management page for admins to manage data, monitor status, and operate the demo workflow."
    },
    "kpis": [
      {
        "label": {
          "th": "Reward Catalog",
          "en": "Reward Catalog"
        },
        "value": "24",
        "trend": "Items"
      },
      {
        "label": {
          "th": "Pending Approval",
          "en": "Pending Approval"
        },
        "value": "5",
        "trend": "Review"
      },
      {
        "label": {
          "th": "Pending Pickup",
          "en": "Pending Pickup"
        },
        "value": "3",
        "trend": "Ready"
      },
      {
        "label": {
          "th": "Claimed",
          "en": "Claimed"
        },
        "value": "18",
        "trend": "+4"
      }
    ],
    "sections": [
      {
        "title": {
          "th": "ภาพรวมหน้า",
          "en": "Page Overview"
        },
        "body": {
          "th": "หน้านี้ออกแบบเป็น card-based layout ตามโครง prototype ใช้สำหรับดูข้อมูลรางวัล, การจัดการ พร้อมปุ่มเชื่อมต่อไปยังขั้นตอนถัดไป",
          "en": "This page uses the card-based prototype layout to show reward, management information and continue to the next workflow."
        },
        "items": [
          {
            "th": "แสดง KPI cards ด้านบนเพื่อสรุปสถานะสำคัญ",
            "en": "Top KPI cards summarize important status values."
          },
          {
            "th": "ใช้ตารางหรือการ์ดรายการสำหรับข้อมูลหลัก",
            "en": "Tables or list cards display the main records."
          },
          {
            "th": "มีปุ่ม Action เพื่อกดไปหน้าถัดไปใน Demo",
            "en": "Action buttons navigate to related demo pages."
          }
        ]
      },
      {
        "title": {
          "th": "ข้อมูลตัวอย่างสำหรับ Demo",
          "en": "Demo Data"
        },
        "body": {
          "th": "ข้อมูลทั้งหมดเป็น mock data เพื่อใช้ทดสอบ flow ก่อนเชื่อมต่อ backend จริง",
          "en": "All information is mock data for testing the workflow before backend integration."
        },
        "items": [
          {
            "th": "รองรับภาษาไทยและอังกฤษผ่านปุ่มใน Topbar",
            "en": "Thai and English are supported from the Topbar toggle."
          },
          {
            "th": "รองรับธีมสว่างและมืดผ่าน Theme Toggle",
            "en": "Light and dark themes are supported from the Theme Toggle."
          },
          {
            "th": "Sidebar และปุ่มในหน้าเชื่อมต่อ route จริงทุกหน้า",
            "en": "Sidebar and page buttons connect to real demo routes."
          }
        ]
      }
    ],
    "rows": [
      {
        "name": "1Moby T-Shirt",
        "status": "Pending Pickup",
        "owner": "Employee",
        "progress": "800 pts"
      },
      {
        "name": "Coffee Voucher",
        "status": "Available",
        "owner": "Catalog",
        "progress": "300 pts"
      },
      {
        "name": "Learning Gift Set",
        "status": "Pending Approval",
        "owner": "Admin",
        "progress": "1,200 pts"
      }
    ],
    "actions": [
      {
        "label": {
          "th": "เพิ่มรางวัล",
          "en": "Add Reward"
        },
        "href": "/admin/rewards-management/add-edit-reward"
      },
      {
        "label": {
          "th": "อนุมัติรางวัล",
          "en": "Reward Approval"
        },
        "href": "/admin/rewards-management/reward-approval"
      },
      {
        "label": {
          "th": "จัดการรับรางวัล",
          "en": "Pickup Management"
        },
        "href": "/admin/rewards-management/reward-pickup-management"
      }
    ],
    "tags": [
      "reward",
      "management"
    ]
  },
  "admin-rewards-management-reward-redemption-history": {
    "id": "admin-rewards-management-reward-redemption-history",
    "role": "admin",
    "path": "/admin/rewards-management/reward-redemption-history",
    "title": {
      "th": "ประวัติการแลกรางวัล",
      "en": "Reward Redemption History"
    },
    "description": {
      "th": "หน้าประวัติการแลกรางวัลสำหรับผู้ดูแลระบบ ใช้บริหารข้อมูล ติดตามสถานะ และจัดการข้อมูลตัวอย่างสำหรับ demo",
      "en": "Reward Redemption History page for admins to manage data, monitor status, and operate the demo workflow."
    },
    "kpis": [
      {
        "label": {
          "th": "Reward Catalog",
          "en": "Reward Catalog"
        },
        "value": "24",
        "trend": "Items"
      },
      {
        "label": {
          "th": "Pending Approval",
          "en": "Pending Approval"
        },
        "value": "5",
        "trend": "Review"
      },
      {
        "label": {
          "th": "Pending Pickup",
          "en": "Pending Pickup"
        },
        "value": "3",
        "trend": "Ready"
      },
      {
        "label": {
          "th": "Claimed",
          "en": "Claimed"
        },
        "value": "18",
        "trend": "+4"
      }
    ],
    "sections": [
      {
        "title": {
          "th": "ภาพรวมหน้า",
          "en": "Page Overview"
        },
        "body": {
          "th": "หน้านี้ออกแบบเป็น card-based layout ตามโครง prototype ใช้สำหรับดูข้อมูลรางวัล, การจัดการ พร้อมปุ่มเชื่อมต่อไปยังขั้นตอนถัดไป",
          "en": "This page uses the card-based prototype layout to show reward, management information and continue to the next workflow."
        },
        "items": [
          {
            "th": "แสดง KPI cards ด้านบนเพื่อสรุปสถานะสำคัญ",
            "en": "Top KPI cards summarize important status values."
          },
          {
            "th": "ใช้ตารางหรือการ์ดรายการสำหรับข้อมูลหลัก",
            "en": "Tables or list cards display the main records."
          },
          {
            "th": "มีปุ่ม Action เพื่อกดไปหน้าถัดไปใน Demo",
            "en": "Action buttons navigate to related demo pages."
          }
        ]
      },
      {
        "title": {
          "th": "ข้อมูลตัวอย่างสำหรับ Demo",
          "en": "Demo Data"
        },
        "body": {
          "th": "ข้อมูลทั้งหมดเป็น mock data เพื่อใช้ทดสอบ flow ก่อนเชื่อมต่อ backend จริง",
          "en": "All information is mock data for testing the workflow before backend integration."
        },
        "items": [
          {
            "th": "รองรับภาษาไทยและอังกฤษผ่านปุ่มใน Topbar",
            "en": "Thai and English are supported from the Topbar toggle."
          },
          {
            "th": "รองรับธีมสว่างและมืดผ่าน Theme Toggle",
            "en": "Light and dark themes are supported from the Theme Toggle."
          },
          {
            "th": "Sidebar และปุ่มในหน้าเชื่อมต่อ route จริงทุกหน้า",
            "en": "Sidebar and page buttons connect to real demo routes."
          }
        ]
      }
    ],
    "rows": [
      {
        "name": "1Moby T-Shirt",
        "status": "Pending Pickup",
        "owner": "Employee",
        "progress": "800 pts"
      },
      {
        "name": "Coffee Voucher",
        "status": "Available",
        "owner": "Catalog",
        "progress": "300 pts"
      },
      {
        "name": "Learning Gift Set",
        "status": "Pending Approval",
        "owner": "Admin",
        "progress": "1,200 pts"
      }
    ],
    "actions": [
      {
        "label": {
          "th": "เพิ่มรางวัล",
          "en": "Add Reward"
        },
        "href": "/admin/rewards-management/add-edit-reward"
      },
      {
        "label": {
          "th": "อนุมัติรางวัล",
          "en": "Reward Approval"
        },
        "href": "/admin/rewards-management/reward-approval"
      },
      {
        "label": {
          "th": "จัดการรับรางวัล",
          "en": "Pickup Management"
        },
        "href": "/admin/rewards-management/reward-pickup-management"
      }
    ],
    "tags": [
      "reward",
      "management"
    ]
  },
  "admin-reports": {
    "id": "admin-reports",
    "role": "admin",
    "path": "/admin/reports",
    "title": {
      "th": "รายงาน",
      "en": "Reports"
    },
    "description": {
      "th": "หน้ารายงานสำหรับผู้ดูแลระบบ ใช้บริหารข้อมูล ติดตามสถานะ และจัดการข้อมูลตัวอย่างสำหรับ demo",
      "en": "Reports page for admins to manage data, monitor status, and operate the demo workflow."
    },
    "kpis": [
      {
        "label": {
          "th": "Total Records",
          "en": "Total Records"
        },
        "value": "128",
        "trend": "+8"
      },
      {
        "label": {
          "th": "Active",
          "en": "Active"
        },
        "value": "94",
        "trend": "Good"
      },
      {
        "label": {
          "th": "Pending",
          "en": "Pending"
        },
        "value": "21",
        "trend": "Review"
      },
      {
        "label": {
          "th": "Completed",
          "en": "Completed"
        },
        "value": "86%",
        "trend": "+6%"
      }
    ],
    "sections": [
      {
        "title": {
          "th": "ภาพรวมหน้า",
          "en": "Page Overview"
        },
        "body": {
          "th": "หน้านี้ออกแบบเป็น card-based layout ตามโครง prototype ใช้สำหรับดูข้อมูลรายงาน พร้อมปุ่มเชื่อมต่อไปยังขั้นตอนถัดไป",
          "en": "This page uses the card-based prototype layout to show report information and continue to the next workflow."
        },
        "items": [
          {
            "th": "แสดง KPI cards ด้านบนเพื่อสรุปสถานะสำคัญ",
            "en": "Top KPI cards summarize important status values."
          },
          {
            "th": "ใช้ตารางหรือการ์ดรายการสำหรับข้อมูลหลัก",
            "en": "Tables or list cards display the main records."
          },
          {
            "th": "มีปุ่ม Action เพื่อกดไปหน้าถัดไปใน Demo",
            "en": "Action buttons navigate to related demo pages."
          }
        ]
      },
      {
        "title": {
          "th": "ข้อมูลตัวอย่างสำหรับ Demo",
          "en": "Demo Data"
        },
        "body": {
          "th": "ข้อมูลทั้งหมดเป็น mock data เพื่อใช้ทดสอบ flow ก่อนเชื่อมต่อ backend จริง",
          "en": "All information is mock data for testing the workflow before backend integration."
        },
        "items": [
          {
            "th": "รองรับภาษาไทยและอังกฤษผ่านปุ่มใน Topbar",
            "en": "Thai and English are supported from the Topbar toggle."
          },
          {
            "th": "รองรับธีมสว่างและมืดผ่าน Theme Toggle",
            "en": "Light and dark themes are supported from the Theme Toggle."
          },
          {
            "th": "Sidebar และปุ่มในหน้าเชื่อมต่อ route จริงทุกหน้า",
            "en": "Sidebar and page buttons connect to real demo routes."
          }
        ]
      }
    ],
    "rows": [
      {
        "name": "Create Impact",
        "status": "Active",
        "owner": "System",
        "progress": "Ready"
      },
      {
        "name": "Adaptive Learning",
        "status": "Pending",
        "owner": "AI",
        "progress": "In review"
      },
      {
        "name": "Reward Pickup",
        "status": "Completed",
        "owner": "Admin",
        "progress": "Closed"
      }
    ],
    "actions": [
      {
        "label": {
          "th": "รายงาน Gap",
          "en": "Gap Report"
        },
        "href": "/admin/reports/gap-analysis-report"
      },
      {
        "label": {
          "th": "รายงาน Learning",
          "en": "Learning Report"
        },
        "href": "/admin/reports/learning-report"
      },
      {
        "label": {
          "th": "Export Center",
          "en": "Export Center"
        },
        "href": "/admin/reports/export-center"
      }
    ],
    "tags": [
      "report"
    ]
  },
  "admin-reports-assessment-report": {
    "id": "admin-reports-assessment-report",
    "role": "admin",
    "path": "/admin/reports/assessment-report",
    "title": {
      "th": "รายงานการประเมิน",
      "en": "Assessment Report"
    },
    "description": {
      "th": "หน้ารายงานการประเมินสำหรับผู้ดูแลระบบ ใช้บริหารข้อมูล ติดตามสถานะ และจัดการข้อมูลตัวอย่างสำหรับ demo โดย Admin เป็นผู้ assign เฉพาะ Assessment",
      "en": "Assessment Report page for admins to manage data, monitor status, and operate the demo workflow. Assessment assignment is controlled by Admin."
    },
    "kpis": [
      {
        "label": {
          "th": "รอบปัจจุบัน",
          "en": "Active Cycle"
        },
        "value": "Q2/2026",
        "trend": "Active"
      },
      {
        "label": {
          "th": "ทำเสร็จแล้ว",
          "en": "Completed"
        },
        "value": "18",
        "trend": "+4"
      },
      {
        "label": {
          "th": "รอดำเนินการ",
          "en": "Pending"
        },
        "value": "6",
        "trend": "Due soon"
      },
      {
        "label": {
          "th": "เกินกำหนด",
          "en": "Overdue"
        },
        "value": "2",
        "trend": "Alert"
      }
    ],
    "sections": [
      {
        "title": {
          "th": "ภาพรวมหน้า",
          "en": "Page Overview"
        },
        "body": {
          "th": "หน้านี้ออกแบบเป็น card-based layout ตามโครง prototype ใช้สำหรับดูข้อมูลการประเมิน, รายงาน พร้อมปุ่มเชื่อมต่อไปยังขั้นตอนถัดไป",
          "en": "This page uses the card-based prototype layout to show assessment, report information and continue to the next workflow."
        },
        "items": [
          {
            "th": "แสดง KPI cards ด้านบนเพื่อสรุปสถานะสำคัญ",
            "en": "Top KPI cards summarize important status values."
          },
          {
            "th": "ใช้ตารางหรือการ์ดรายการสำหรับข้อมูลหลัก",
            "en": "Tables or list cards display the main records."
          },
          {
            "th": "มีปุ่ม Action เพื่อกดไปหน้าถัดไปใน Demo",
            "en": "Action buttons navigate to related demo pages."
          }
        ]
      },
      {
        "title": {
          "th": "ข้อมูลตัวอย่างสำหรับ Demo",
          "en": "Demo Data"
        },
        "body": {
          "th": "ข้อมูลทั้งหมดเป็น mock data เพื่อใช้ทดสอบ flow ก่อนเชื่อมต่อ backend จริง",
          "en": "All information is mock data for testing the workflow before backend integration."
        },
        "items": [
          {
            "th": "รองรับภาษาไทยและอังกฤษผ่านปุ่มใน Topbar",
            "en": "Thai and English are supported from the Topbar toggle."
          },
          {
            "th": "รองรับธีมสว่างและมืดผ่าน Theme Toggle",
            "en": "Light and dark themes are supported from the Theme Toggle."
          },
          {
            "th": "Sidebar และปุ่มในหน้าเชื่อมต่อ route จริงทุกหน้า",
            "en": "Sidebar and page buttons connect to real demo routes."
          }
        ]
      },
      {
        "title": {
          "th": "Admin Assignment Scope",
          "en": "Admin Assignment Scope"
        },
        "body": {
          "th": "Admin จะ assign เฉพาะ Assessment ส่วน IDP และ Course เป็นการแนะนำจาก AI และการลงเรียนเองของ Employee",
          "en": "Admin assigns assessments only. IDP and courses are driven by AI recommendations and employee self-enrollment."
        },
        "items": [
          {
            "th": "สร้างรอบประเมิน",
            "en": "Create assessment cycles"
          },
          {
            "th": "Assign Assessment",
            "en": "Assign assessments"
          },
          {
            "th": "ติดตาม completion และส่ง reminder",
            "en": "Monitor completion and send reminders"
          }
        ]
      }
    ],
    "rows": [
      {
        "name": "Core Competency Assessment",
        "status": "In Progress",
        "owner": "Nattawan",
        "progress": "60%"
      },
      {
        "name": "Functional Skill Assessment",
        "status": "Pending",
        "owner": "Somchai",
        "progress": "0%"
      },
      {
        "name": "Manager Evaluation",
        "status": "Completed",
        "owner": "Manager",
        "progress": "100%"
      }
    ],
    "actions": [
      {
        "label": {
          "th": "รายงาน Gap",
          "en": "Gap Report"
        },
        "href": "/admin/reports/gap-analysis-report"
      },
      {
        "label": {
          "th": "รายงาน Learning",
          "en": "Learning Report"
        },
        "href": "/admin/reports/learning-report"
      },
      {
        "label": {
          "th": "Export Center",
          "en": "Export Center"
        },
        "href": "/admin/reports/export-center"
      }
    ],
    "tags": [
      "assessment",
      "report"
    ]
  },
  "admin-reports-competency-report": {
    "id": "admin-reports-competency-report",
    "role": "admin",
    "path": "/admin/reports/competency-report",
    "title": {
      "th": "รายงานสมรรถนะ",
      "en": "Competency Report"
    },
    "description": {
      "th": "หน้ารายงานสมรรถนะสำหรับผู้ดูแลระบบ ใช้บริหารข้อมูล ติดตามสถานะ และจัดการข้อมูลตัวอย่างสำหรับ demo",
      "en": "Competency Report page for admins to manage data, monitor status, and operate the demo workflow."
    },
    "kpis": [
      {
        "label": {
          "th": "Average Score",
          "en": "Average Score"
        },
        "value": "3.2",
        "trend": "/4"
      },
      {
        "label": {
          "th": "High Gap",
          "en": "High Gap"
        },
        "value": "2",
        "trend": "Priority"
      },
      {
        "label": {
          "th": "Strengths",
          "en": "Strengths"
        },
        "value": "4",
        "trend": "Top"
      },
      {
        "label": {
          "th": "AI Insights",
          "en": "AI Insights"
        },
        "value": "7",
        "trend": "Ready"
      }
    ],
    "sections": [
      {
        "title": {
          "th": "ภาพรวมหน้า",
          "en": "Page Overview"
        },
        "body": {
          "th": "หน้านี้ออกแบบเป็น card-based layout ตามโครง prototype ใช้สำหรับดูข้อมูลสมรรถนะ, รายงาน พร้อมปุ่มเชื่อมต่อไปยังขั้นตอนถัดไป",
          "en": "This page uses the card-based prototype layout to show competency, report information and continue to the next workflow."
        },
        "items": [
          {
            "th": "แสดง KPI cards ด้านบนเพื่อสรุปสถานะสำคัญ",
            "en": "Top KPI cards summarize important status values."
          },
          {
            "th": "ใช้ตารางหรือการ์ดรายการสำหรับข้อมูลหลัก",
            "en": "Tables or list cards display the main records."
          },
          {
            "th": "มีปุ่ม Action เพื่อกดไปหน้าถัดไปใน Demo",
            "en": "Action buttons navigate to related demo pages."
          }
        ]
      },
      {
        "title": {
          "th": "ข้อมูลตัวอย่างสำหรับ Demo",
          "en": "Demo Data"
        },
        "body": {
          "th": "ข้อมูลทั้งหมดเป็น mock data เพื่อใช้ทดสอบ flow ก่อนเชื่อมต่อ backend จริง",
          "en": "All information is mock data for testing the workflow before backend integration."
        },
        "items": [
          {
            "th": "รองรับภาษาไทยและอังกฤษผ่านปุ่มใน Topbar",
            "en": "Thai and English are supported from the Topbar toggle."
          },
          {
            "th": "รองรับธีมสว่างและมืดผ่าน Theme Toggle",
            "en": "Light and dark themes are supported from the Theme Toggle."
          },
          {
            "th": "Sidebar และปุ่มในหน้าเชื่อมต่อ route จริงทุกหน้า",
            "en": "Sidebar and page buttons connect to real demo routes."
          }
        ]
      },
      {
        "title": {
          "th": "AI Recommendation Logic",
          "en": "AI Recommendation Logic"
        },
        "body": {
          "th": "หลัง Assessment ระบบจะคำนวณคะแนนและ Gap แล้วใช้ AI แนะนำ IDP และคอร์สที่เหมาะสม โดย Employee สามารถเลือกลงเรียนเองได้",
          "en": "After assessment, the system calculates scores and gaps, then uses AI to recommend suitable IDPs and courses. Employees can self-enroll."
        },
        "items": [
          {
            "th": "Competency Gap → AI Insight → Recommended IDP",
            "en": "Competency Gap → AI Insight → Recommended IDP"
          },
          {
            "th": "Competency-Course Mapping → AI Recommended Courses",
            "en": "Competency-Course Mapping → AI Recommended Courses"
          },
          {
            "th": "Employee Self-enrollment + Manager Tracking",
            "en": "Employee self-enrollment + manager tracking"
          }
        ]
      }
    ],
    "rows": [
      {
        "name": "Create Impact",
        "status": "Strength",
        "owner": "Core",
        "progress": "3.8/4"
      },
      {
        "name": "Take Ownership",
        "status": "Medium Gap",
        "owner": "Core",
        "progress": "2.7/4"
      },
      {
        "name": "Project Execution",
        "status": "High Gap",
        "owner": "Functional",
        "progress": "2.0/4"
      }
    ],
    "actions": [
      {
        "label": {
          "th": "รายงาน Gap",
          "en": "Gap Report"
        },
        "href": "/admin/reports/gap-analysis-report"
      },
      {
        "label": {
          "th": "รายงาน Learning",
          "en": "Learning Report"
        },
        "href": "/admin/reports/learning-report"
      },
      {
        "label": {
          "th": "Export Center",
          "en": "Export Center"
        },
        "href": "/admin/reports/export-center"
      }
    ],
    "tags": [
      "competency",
      "report"
    ]
  },
  "admin-reports-gap-analysis-report": {
    "id": "admin-reports-gap-analysis-report",
    "role": "admin",
    "path": "/admin/reports/gap-analysis-report",
    "title": {
      "th": "รายงานช่องว่างสมรรถนะ",
      "en": "Gap Analysis Report"
    },
    "description": {
      "th": "หน้ารายงานช่องว่างสมรรถนะสำหรับผู้ดูแลระบบ ใช้บริหารข้อมูล ติดตามสถานะ และจัดการข้อมูลตัวอย่างสำหรับ demo โดยรองรับ AI วิเคราะห์ Gap และแนะนำ IDP / คอร์สเรียนอัตโนมัติ",
      "en": "Gap Analysis Report page for admins to manage data, monitor status, and operate the demo workflow. It includes AI gap analysis and automatic IDP/course recommendations."
    },
    "kpis": [
      {
        "label": {
          "th": "Average Score",
          "en": "Average Score"
        },
        "value": "3.2",
        "trend": "/4"
      },
      {
        "label": {
          "th": "High Gap",
          "en": "High Gap"
        },
        "value": "2",
        "trend": "Priority"
      },
      {
        "label": {
          "th": "Strengths",
          "en": "Strengths"
        },
        "value": "4",
        "trend": "Top"
      },
      {
        "label": {
          "th": "AI Insights",
          "en": "AI Insights"
        },
        "value": "7",
        "trend": "Ready"
      }
    ],
    "sections": [
      {
        "title": {
          "th": "ภาพรวมหน้า",
          "en": "Page Overview"
        },
        "body": {
          "th": "หน้านี้ออกแบบเป็น card-based layout ตามโครง prototype ใช้สำหรับดูข้อมูลช่องว่างสมรรถนะ, รายงาน พร้อมปุ่มเชื่อมต่อไปยังขั้นตอนถัดไป",
          "en": "This page uses the card-based prototype layout to show competency gap, report information and continue to the next workflow."
        },
        "items": [
          {
            "th": "แสดง KPI cards ด้านบนเพื่อสรุปสถานะสำคัญ",
            "en": "Top KPI cards summarize important status values."
          },
          {
            "th": "ใช้ตารางหรือการ์ดรายการสำหรับข้อมูลหลัก",
            "en": "Tables or list cards display the main records."
          },
          {
            "th": "มีปุ่ม Action เพื่อกดไปหน้าถัดไปใน Demo",
            "en": "Action buttons navigate to related demo pages."
          }
        ]
      },
      {
        "title": {
          "th": "ข้อมูลตัวอย่างสำหรับ Demo",
          "en": "Demo Data"
        },
        "body": {
          "th": "ข้อมูลทั้งหมดเป็น mock data เพื่อใช้ทดสอบ flow ก่อนเชื่อมต่อ backend จริง",
          "en": "All information is mock data for testing the workflow before backend integration."
        },
        "items": [
          {
            "th": "รองรับภาษาไทยและอังกฤษผ่านปุ่มใน Topbar",
            "en": "Thai and English are supported from the Topbar toggle."
          },
          {
            "th": "รองรับธีมสว่างและมืดผ่าน Theme Toggle",
            "en": "Light and dark themes are supported from the Theme Toggle."
          },
          {
            "th": "Sidebar และปุ่มในหน้าเชื่อมต่อ route จริงทุกหน้า",
            "en": "Sidebar and page buttons connect to real demo routes."
          }
        ]
      },
      {
        "title": {
          "th": "AI Recommendation Logic",
          "en": "AI Recommendation Logic"
        },
        "body": {
          "th": "หลัง Assessment ระบบจะคำนวณคะแนนและ Gap แล้วใช้ AI แนะนำ IDP และคอร์สที่เหมาะสม โดย Employee สามารถเลือกลงเรียนเองได้",
          "en": "After assessment, the system calculates scores and gaps, then uses AI to recommend suitable IDPs and courses. Employees can self-enroll."
        },
        "items": [
          {
            "th": "Competency Gap → AI Insight → Recommended IDP",
            "en": "Competency Gap → AI Insight → Recommended IDP"
          },
          {
            "th": "Competency-Course Mapping → AI Recommended Courses",
            "en": "Competency-Course Mapping → AI Recommended Courses"
          },
          {
            "th": "Employee Self-enrollment + Manager Tracking",
            "en": "Employee self-enrollment + manager tracking"
          }
        ]
      }
    ],
    "rows": [
      {
        "name": "Create Impact",
        "status": "Strength",
        "owner": "Core",
        "progress": "3.8/4"
      },
      {
        "name": "Take Ownership",
        "status": "Medium Gap",
        "owner": "Core",
        "progress": "2.7/4"
      },
      {
        "name": "Project Execution",
        "status": "High Gap",
        "owner": "Functional",
        "progress": "2.0/4"
      }
    ],
    "actions": [
      {
        "label": {
          "th": "รายงาน Gap",
          "en": "Gap Report"
        },
        "href": "/admin/reports/gap-analysis-report"
      },
      {
        "label": {
          "th": "รายงาน Learning",
          "en": "Learning Report"
        },
        "href": "/admin/reports/learning-report"
      },
      {
        "label": {
          "th": "Export Center",
          "en": "Export Center"
        },
        "href": "/admin/reports/export-center"
      }
    ],
    "tags": [
      "competency gap",
      "report"
    ]
  },
  "admin-reports-idp-report": {
    "id": "admin-reports-idp-report",
    "role": "admin",
    "path": "/admin/reports/idp-report",
    "title": {
      "th": "รายงาน IDP",
      "en": "IDP Report"
    },
    "description": {
      "th": "หน้ารายงาน IDPสำหรับผู้ดูแลระบบ ใช้บริหารข้อมูล ติดตามสถานะ และจัดการข้อมูลตัวอย่างสำหรับ demo โดยรองรับ AI วิเคราะห์ Gap และแนะนำ IDP / คอร์สเรียนอัตโนมัติ",
      "en": "IDP Report page for admins to manage data, monitor status, and operate the demo workflow. It includes AI gap analysis and automatic IDP/course recommendations."
    },
    "kpis": [
      {
        "label": {
          "th": "AI Recommended",
          "en": "AI Recommended"
        },
        "value": "5",
        "trend": "Plans"
      },
      {
        "label": {
          "th": "In Progress",
          "en": "In Progress"
        },
        "value": "68%",
        "trend": "+15%"
      },
      {
        "label": {
          "th": "Evidence",
          "en": "Evidence"
        },
        "value": "12",
        "trend": "Files"
      },
      {
        "label": {
          "th": "Overdue",
          "en": "Overdue"
        },
        "value": "1",
        "trend": "Need review"
      }
    ],
    "sections": [
      {
        "title": {
          "th": "ภาพรวมหน้า",
          "en": "Page Overview"
        },
        "body": {
          "th": "หน้านี้ออกแบบเป็น card-based layout ตามโครง prototype ใช้สำหรับดูข้อมูลแผนพัฒนา, รายงาน พร้อมปุ่มเชื่อมต่อไปยังขั้นตอนถัดไป",
          "en": "This page uses the card-based prototype layout to show individual development plan, report information and continue to the next workflow."
        },
        "items": [
          {
            "th": "แสดง KPI cards ด้านบนเพื่อสรุปสถานะสำคัญ",
            "en": "Top KPI cards summarize important status values."
          },
          {
            "th": "ใช้ตารางหรือการ์ดรายการสำหรับข้อมูลหลัก",
            "en": "Tables or list cards display the main records."
          },
          {
            "th": "มีปุ่ม Action เพื่อกดไปหน้าถัดไปใน Demo",
            "en": "Action buttons navigate to related demo pages."
          }
        ]
      },
      {
        "title": {
          "th": "ข้อมูลตัวอย่างสำหรับ Demo",
          "en": "Demo Data"
        },
        "body": {
          "th": "ข้อมูลทั้งหมดเป็น mock data เพื่อใช้ทดสอบ flow ก่อนเชื่อมต่อ backend จริง",
          "en": "All information is mock data for testing the workflow before backend integration."
        },
        "items": [
          {
            "th": "รองรับภาษาไทยและอังกฤษผ่านปุ่มใน Topbar",
            "en": "Thai and English are supported from the Topbar toggle."
          },
          {
            "th": "รองรับธีมสว่างและมืดผ่าน Theme Toggle",
            "en": "Light and dark themes are supported from the Theme Toggle."
          },
          {
            "th": "Sidebar และปุ่มในหน้าเชื่อมต่อ route จริงทุกหน้า",
            "en": "Sidebar and page buttons connect to real demo routes."
          }
        ]
      },
      {
        "title": {
          "th": "AI Recommendation Logic",
          "en": "AI Recommendation Logic"
        },
        "body": {
          "th": "หลัง Assessment ระบบจะคำนวณคะแนนและ Gap แล้วใช้ AI แนะนำ IDP และคอร์สที่เหมาะสม โดย Employee สามารถเลือกลงเรียนเองได้",
          "en": "After assessment, the system calculates scores and gaps, then uses AI to recommend suitable IDPs and courses. Employees can self-enroll."
        },
        "items": [
          {
            "th": "Competency Gap → AI Insight → Recommended IDP",
            "en": "Competency Gap → AI Insight → Recommended IDP"
          },
          {
            "th": "Competency-Course Mapping → AI Recommended Courses",
            "en": "Competency-Course Mapping → AI Recommended Courses"
          },
          {
            "th": "Employee Self-enrollment + Manager Tracking",
            "en": "Employee self-enrollment + manager tracking"
          }
        ]
      }
    ],
    "rows": [
      {
        "name": "Project Planning Development",
        "status": "In Progress",
        "owner": "AI Recommended",
        "progress": "65%"
      },
      {
        "name": "Coaching: Take Ownership",
        "status": "Not Started",
        "owner": "Manager",
        "progress": "0%"
      },
      {
        "name": "OJT: Quality Delivery",
        "status": "Completed",
        "owner": "Employee",
        "progress": "100%"
      }
    ],
    "actions": [
      {
        "label": {
          "th": "รายงาน Gap",
          "en": "Gap Report"
        },
        "href": "/admin/reports/gap-analysis-report"
      },
      {
        "label": {
          "th": "รายงาน Learning",
          "en": "Learning Report"
        },
        "href": "/admin/reports/learning-report"
      },
      {
        "label": {
          "th": "Export Center",
          "en": "Export Center"
        },
        "href": "/admin/reports/export-center"
      }
    ],
    "tags": [
      "individual development plan",
      "report"
    ]
  },
  "admin-reports-learning-report": {
    "id": "admin-reports-learning-report",
    "role": "admin",
    "path": "/admin/reports/learning-report",
    "title": {
      "th": "รายงานการเรียน",
      "en": "Learning Report"
    },
    "description": {
      "th": "หน้ารายงานการเรียนสำหรับผู้ดูแลระบบ ใช้บริหารข้อมูล ติดตามสถานะ และจัดการข้อมูลตัวอย่างสำหรับ demo โดยรองรับ AI วิเคราะห์ Gap และแนะนำ IDP / คอร์สเรียนอัตโนมัติ",
      "en": "Learning Report page for admins to manage data, monitor status, and operate the demo workflow. It includes AI gap analysis and automatic IDP/course recommendations."
    },
    "kpis": [
      {
        "label": {
          "th": "AI Recommended Courses",
          "en": "AI Recommended Courses"
        },
        "value": "8",
        "trend": "From Gap"
      },
      {
        "label": {
          "th": "Self-Enrolled",
          "en": "Self-Enrolled"
        },
        "value": "4",
        "trend": "Active"
      },
      {
        "label": {
          "th": "Completion",
          "en": "Completion"
        },
        "value": "74%",
        "trend": "+9%"
      },
      {
        "label": {
          "th": "Certificates",
          "en": "Certificates"
        },
        "value": "3",
        "trend": "Issued"
      }
    ],
    "sections": [
      {
        "title": {
          "th": "ภาพรวมหน้า",
          "en": "Page Overview"
        },
        "body": {
          "th": "หน้านี้ออกแบบเป็น card-based layout ตามโครง prototype ใช้สำหรับดูข้อมูลการเรียน, รายงาน พร้อมปุ่มเชื่อมต่อไปยังขั้นตอนถัดไป",
          "en": "This page uses the card-based prototype layout to show learning, report information and continue to the next workflow."
        },
        "items": [
          {
            "th": "แสดง KPI cards ด้านบนเพื่อสรุปสถานะสำคัญ",
            "en": "Top KPI cards summarize important status values."
          },
          {
            "th": "ใช้ตารางหรือการ์ดรายการสำหรับข้อมูลหลัก",
            "en": "Tables or list cards display the main records."
          },
          {
            "th": "มีปุ่ม Action เพื่อกดไปหน้าถัดไปใน Demo",
            "en": "Action buttons navigate to related demo pages."
          }
        ]
      },
      {
        "title": {
          "th": "ข้อมูลตัวอย่างสำหรับ Demo",
          "en": "Demo Data"
        },
        "body": {
          "th": "ข้อมูลทั้งหมดเป็น mock data เพื่อใช้ทดสอบ flow ก่อนเชื่อมต่อ backend จริง",
          "en": "All information is mock data for testing the workflow before backend integration."
        },
        "items": [
          {
            "th": "รองรับภาษาไทยและอังกฤษผ่านปุ่มใน Topbar",
            "en": "Thai and English are supported from the Topbar toggle."
          },
          {
            "th": "รองรับธีมสว่างและมืดผ่าน Theme Toggle",
            "en": "Light and dark themes are supported from the Theme Toggle."
          },
          {
            "th": "Sidebar และปุ่มในหน้าเชื่อมต่อ route จริงทุกหน้า",
            "en": "Sidebar and page buttons connect to real demo routes."
          }
        ]
      },
      {
        "title": {
          "th": "AI Recommendation Logic",
          "en": "AI Recommendation Logic"
        },
        "body": {
          "th": "หลัง Assessment ระบบจะคำนวณคะแนนและ Gap แล้วใช้ AI แนะนำ IDP และคอร์สที่เหมาะสม โดย Employee สามารถเลือกลงเรียนเองได้",
          "en": "After assessment, the system calculates scores and gaps, then uses AI to recommend suitable IDPs and courses. Employees can self-enroll."
        },
        "items": [
          {
            "th": "Competency Gap → AI Insight → Recommended IDP",
            "en": "Competency Gap → AI Insight → Recommended IDP"
          },
          {
            "th": "Competency-Course Mapping → AI Recommended Courses",
            "en": "Competency-Course Mapping → AI Recommended Courses"
          },
          {
            "th": "Employee Self-enrollment + Manager Tracking",
            "en": "Employee self-enrollment + manager tracking"
          }
        ]
      }
    ],
    "rows": [
      {
        "name": "Effective Team Communication",
        "status": "Continue",
        "owner": "AI Recommended",
        "progress": "72%"
      },
      {
        "name": "Project Planning Foundation",
        "status": "Enrolled",
        "owner": "Self-Enrolled",
        "progress": "35%"
      },
      {
        "name": "Ownership Mindset at Work",
        "status": "Completed",
        "owner": "AI Recommended",
        "progress": "100%"
      }
    ],
    "actions": [
      {
        "label": {
          "th": "รายงาน Gap",
          "en": "Gap Report"
        },
        "href": "/admin/reports/gap-analysis-report"
      },
      {
        "label": {
          "th": "รายงาน Learning",
          "en": "Learning Report"
        },
        "href": "/admin/reports/learning-report"
      },
      {
        "label": {
          "th": "Export Center",
          "en": "Export Center"
        },
        "href": "/admin/reports/export-center"
      }
    ],
    "tags": [
      "learning",
      "report"
    ]
  },
  "admin-reports-engagement-report": {
    "id": "admin-reports-engagement-report",
    "role": "admin",
    "path": "/admin/reports/engagement-report",
    "title": {
      "th": "รายงาน Engagement",
      "en": "Engagement Report"
    },
    "description": {
      "th": "หน้ารายงาน Engagementสำหรับผู้ดูแลระบบ ใช้บริหารข้อมูล ติดตามสถานะ และจัดการข้อมูลตัวอย่างสำหรับ demo",
      "en": "Engagement Report page for admins to manage data, monitor status, and operate the demo workflow."
    },
    "kpis": [
      {
        "label": {
          "th": "Total Records",
          "en": "Total Records"
        },
        "value": "128",
        "trend": "+8"
      },
      {
        "label": {
          "th": "Active",
          "en": "Active"
        },
        "value": "94",
        "trend": "Good"
      },
      {
        "label": {
          "th": "Pending",
          "en": "Pending"
        },
        "value": "21",
        "trend": "Review"
      },
      {
        "label": {
          "th": "Completed",
          "en": "Completed"
        },
        "value": "86%",
        "trend": "+6%"
      }
    ],
    "sections": [
      {
        "title": {
          "th": "ภาพรวมหน้า",
          "en": "Page Overview"
        },
        "body": {
          "th": "หน้านี้ออกแบบเป็น card-based layout ตามโครง prototype ใช้สำหรับดูข้อมูลรายงาน พร้อมปุ่มเชื่อมต่อไปยังขั้นตอนถัดไป",
          "en": "This page uses the card-based prototype layout to show report information and continue to the next workflow."
        },
        "items": [
          {
            "th": "แสดง KPI cards ด้านบนเพื่อสรุปสถานะสำคัญ",
            "en": "Top KPI cards summarize important status values."
          },
          {
            "th": "ใช้ตารางหรือการ์ดรายการสำหรับข้อมูลหลัก",
            "en": "Tables or list cards display the main records."
          },
          {
            "th": "มีปุ่ม Action เพื่อกดไปหน้าถัดไปใน Demo",
            "en": "Action buttons navigate to related demo pages."
          }
        ]
      },
      {
        "title": {
          "th": "ข้อมูลตัวอย่างสำหรับ Demo",
          "en": "Demo Data"
        },
        "body": {
          "th": "ข้อมูลทั้งหมดเป็น mock data เพื่อใช้ทดสอบ flow ก่อนเชื่อมต่อ backend จริง",
          "en": "All information is mock data for testing the workflow before backend integration."
        },
        "items": [
          {
            "th": "รองรับภาษาไทยและอังกฤษผ่านปุ่มใน Topbar",
            "en": "Thai and English are supported from the Topbar toggle."
          },
          {
            "th": "รองรับธีมสว่างและมืดผ่าน Theme Toggle",
            "en": "Light and dark themes are supported from the Theme Toggle."
          },
          {
            "th": "Sidebar และปุ่มในหน้าเชื่อมต่อ route จริงทุกหน้า",
            "en": "Sidebar and page buttons connect to real demo routes."
          }
        ]
      }
    ],
    "rows": [
      {
        "name": "Create Impact",
        "status": "Active",
        "owner": "System",
        "progress": "Ready"
      },
      {
        "name": "Adaptive Learning",
        "status": "Pending",
        "owner": "AI",
        "progress": "In review"
      },
      {
        "name": "Reward Pickup",
        "status": "Completed",
        "owner": "Admin",
        "progress": "Closed"
      }
    ],
    "actions": [
      {
        "label": {
          "th": "รายงาน Gap",
          "en": "Gap Report"
        },
        "href": "/admin/reports/gap-analysis-report"
      },
      {
        "label": {
          "th": "รายงาน Learning",
          "en": "Learning Report"
        },
        "href": "/admin/reports/learning-report"
      },
      {
        "label": {
          "th": "Export Center",
          "en": "Export Center"
        },
        "href": "/admin/reports/export-center"
      }
    ],
    "tags": [
      "report"
    ]
  },
  "admin-reports-reward-report": {
    "id": "admin-reports-reward-report",
    "role": "admin",
    "path": "/admin/reports/reward-report",
    "title": {
      "th": "รายงานรางวัล",
      "en": "Reward Report"
    },
    "description": {
      "th": "หน้ารายงานรางวัลสำหรับผู้ดูแลระบบ ใช้บริหารข้อมูล ติดตามสถานะ และจัดการข้อมูลตัวอย่างสำหรับ demo",
      "en": "Reward Report page for admins to manage data, monitor status, and operate the demo workflow."
    },
    "kpis": [
      {
        "label": {
          "th": "Reward Catalog",
          "en": "Reward Catalog"
        },
        "value": "24",
        "trend": "Items"
      },
      {
        "label": {
          "th": "Pending Approval",
          "en": "Pending Approval"
        },
        "value": "5",
        "trend": "Review"
      },
      {
        "label": {
          "th": "Pending Pickup",
          "en": "Pending Pickup"
        },
        "value": "3",
        "trend": "Ready"
      },
      {
        "label": {
          "th": "Claimed",
          "en": "Claimed"
        },
        "value": "18",
        "trend": "+4"
      }
    ],
    "sections": [
      {
        "title": {
          "th": "ภาพรวมหน้า",
          "en": "Page Overview"
        },
        "body": {
          "th": "หน้านี้ออกแบบเป็น card-based layout ตามโครง prototype ใช้สำหรับดูข้อมูลรางวัล, รายงาน พร้อมปุ่มเชื่อมต่อไปยังขั้นตอนถัดไป",
          "en": "This page uses the card-based prototype layout to show reward, report information and continue to the next workflow."
        },
        "items": [
          {
            "th": "แสดง KPI cards ด้านบนเพื่อสรุปสถานะสำคัญ",
            "en": "Top KPI cards summarize important status values."
          },
          {
            "th": "ใช้ตารางหรือการ์ดรายการสำหรับข้อมูลหลัก",
            "en": "Tables or list cards display the main records."
          },
          {
            "th": "มีปุ่ม Action เพื่อกดไปหน้าถัดไปใน Demo",
            "en": "Action buttons navigate to related demo pages."
          }
        ]
      },
      {
        "title": {
          "th": "ข้อมูลตัวอย่างสำหรับ Demo",
          "en": "Demo Data"
        },
        "body": {
          "th": "ข้อมูลทั้งหมดเป็น mock data เพื่อใช้ทดสอบ flow ก่อนเชื่อมต่อ backend จริง",
          "en": "All information is mock data for testing the workflow before backend integration."
        },
        "items": [
          {
            "th": "รองรับภาษาไทยและอังกฤษผ่านปุ่มใน Topbar",
            "en": "Thai and English are supported from the Topbar toggle."
          },
          {
            "th": "รองรับธีมสว่างและมืดผ่าน Theme Toggle",
            "en": "Light and dark themes are supported from the Theme Toggle."
          },
          {
            "th": "Sidebar และปุ่มในหน้าเชื่อมต่อ route จริงทุกหน้า",
            "en": "Sidebar and page buttons connect to real demo routes."
          }
        ]
      }
    ],
    "rows": [
      {
        "name": "1Moby T-Shirt",
        "status": "Pending Pickup",
        "owner": "Employee",
        "progress": "800 pts"
      },
      {
        "name": "Coffee Voucher",
        "status": "Available",
        "owner": "Catalog",
        "progress": "300 pts"
      },
      {
        "name": "Learning Gift Set",
        "status": "Pending Approval",
        "owner": "Admin",
        "progress": "1,200 pts"
      }
    ],
    "actions": [
      {
        "label": {
          "th": "รายงาน Gap",
          "en": "Gap Report"
        },
        "href": "/admin/reports/gap-analysis-report"
      },
      {
        "label": {
          "th": "รายงาน Learning",
          "en": "Learning Report"
        },
        "href": "/admin/reports/learning-report"
      },
      {
        "label": {
          "th": "Export Center",
          "en": "Export Center"
        },
        "href": "/admin/reports/export-center"
      }
    ],
    "tags": [
      "reward",
      "report"
    ]
  },
  "admin-reports-export-center": {
    "id": "admin-reports-export-center",
    "role": "admin",
    "path": "/admin/reports/export-center",
    "title": {
      "th": "ศูนย์ Export",
      "en": "Export Center"
    },
    "description": {
      "th": "หน้าศูนย์ Exportสำหรับผู้ดูแลระบบ ใช้บริหารข้อมูล ติดตามสถานะ และจัดการข้อมูลตัวอย่างสำหรับ demo",
      "en": "Export Center page for admins to manage data, monitor status, and operate the demo workflow."
    },
    "kpis": [
      {
        "label": {
          "th": "Total Records",
          "en": "Total Records"
        },
        "value": "128",
        "trend": "+8"
      },
      {
        "label": {
          "th": "Active",
          "en": "Active"
        },
        "value": "94",
        "trend": "Good"
      },
      {
        "label": {
          "th": "Pending",
          "en": "Pending"
        },
        "value": "21",
        "trend": "Review"
      },
      {
        "label": {
          "th": "Completed",
          "en": "Completed"
        },
        "value": "86%",
        "trend": "+6%"
      }
    ],
    "sections": [
      {
        "title": {
          "th": "ภาพรวมหน้า",
          "en": "Page Overview"
        },
        "body": {
          "th": "หน้านี้ออกแบบเป็น card-based layout ตามโครง prototype ใช้สำหรับดูข้อมูลรายงาน พร้อมปุ่มเชื่อมต่อไปยังขั้นตอนถัดไป",
          "en": "This page uses the card-based prototype layout to show report information and continue to the next workflow."
        },
        "items": [
          {
            "th": "แสดง KPI cards ด้านบนเพื่อสรุปสถานะสำคัญ",
            "en": "Top KPI cards summarize important status values."
          },
          {
            "th": "ใช้ตารางหรือการ์ดรายการสำหรับข้อมูลหลัก",
            "en": "Tables or list cards display the main records."
          },
          {
            "th": "มีปุ่ม Action เพื่อกดไปหน้าถัดไปใน Demo",
            "en": "Action buttons navigate to related demo pages."
          }
        ]
      },
      {
        "title": {
          "th": "ข้อมูลตัวอย่างสำหรับ Demo",
          "en": "Demo Data"
        },
        "body": {
          "th": "ข้อมูลทั้งหมดเป็น mock data เพื่อใช้ทดสอบ flow ก่อนเชื่อมต่อ backend จริง",
          "en": "All information is mock data for testing the workflow before backend integration."
        },
        "items": [
          {
            "th": "รองรับภาษาไทยและอังกฤษผ่านปุ่มใน Topbar",
            "en": "Thai and English are supported from the Topbar toggle."
          },
          {
            "th": "รองรับธีมสว่างและมืดผ่าน Theme Toggle",
            "en": "Light and dark themes are supported from the Theme Toggle."
          },
          {
            "th": "Sidebar และปุ่มในหน้าเชื่อมต่อ route จริงทุกหน้า",
            "en": "Sidebar and page buttons connect to real demo routes."
          }
        ]
      }
    ],
    "rows": [
      {
        "name": "Create Impact",
        "status": "Active",
        "owner": "System",
        "progress": "Ready"
      },
      {
        "name": "Adaptive Learning",
        "status": "Pending",
        "owner": "AI",
        "progress": "In review"
      },
      {
        "name": "Reward Pickup",
        "status": "Completed",
        "owner": "Admin",
        "progress": "Closed"
      }
    ],
    "actions": [
      {
        "label": {
          "th": "รายงาน Gap",
          "en": "Gap Report"
        },
        "href": "/admin/reports/gap-analysis-report"
      },
      {
        "label": {
          "th": "รายงาน Learning",
          "en": "Learning Report"
        },
        "href": "/admin/reports/learning-report"
      },
      {
        "label": {
          "th": "Export Center",
          "en": "Export Center"
        },
        "href": "/admin/reports/export-center"
      }
    ],
    "tags": [
      "report"
    ]
  },
  "admin-notification-management": {
    "id": "admin-notification-management",
    "role": "admin",
    "path": "/admin/notification-management",
    "title": {
      "th": "จัดการแจ้งเตือน",
      "en": "Notification Management"
    },
    "description": {
      "th": "หน้าจัดการแจ้งเตือนสำหรับผู้ดูแลระบบ ใช้บริหารข้อมูล ติดตามสถานะ และจัดการข้อมูลตัวอย่างสำหรับ demo",
      "en": "Notification Management page for admins to manage data, monitor status, and operate the demo workflow."
    },
    "kpis": [
      {
        "label": {
          "th": "Unread",
          "en": "Unread"
        },
        "value": "7",
        "trend": "New"
      },
      {
        "label": {
          "th": "Assessment",
          "en": "Assessment"
        },
        "value": "2",
        "trend": "Due"
      },
      {
        "label": {
          "th": "Learning",
          "en": "Learning"
        },
        "value": "4",
        "trend": "Updates"
      },
      {
        "label": {
          "th": "Reward",
          "en": "Reward"
        },
        "value": "1",
        "trend": "Pickup"
      }
    ],
    "sections": [
      {
        "title": {
          "th": "ภาพรวมหน้า",
          "en": "Page Overview"
        },
        "body": {
          "th": "หน้านี้ออกแบบเป็น card-based layout ตามโครง prototype ใช้สำหรับดูข้อมูลแจ้งเตือน, การจัดการ พร้อมปุ่มเชื่อมต่อไปยังขั้นตอนถัดไป",
          "en": "This page uses the card-based prototype layout to show notification, management information and continue to the next workflow."
        },
        "items": [
          {
            "th": "แสดง KPI cards ด้านบนเพื่อสรุปสถานะสำคัญ",
            "en": "Top KPI cards summarize important status values."
          },
          {
            "th": "ใช้ตารางหรือการ์ดรายการสำหรับข้อมูลหลัก",
            "en": "Tables or list cards display the main records."
          },
          {
            "th": "มีปุ่ม Action เพื่อกดไปหน้าถัดไปใน Demo",
            "en": "Action buttons navigate to related demo pages."
          }
        ]
      },
      {
        "title": {
          "th": "ข้อมูลตัวอย่างสำหรับ Demo",
          "en": "Demo Data"
        },
        "body": {
          "th": "ข้อมูลทั้งหมดเป็น mock data เพื่อใช้ทดสอบ flow ก่อนเชื่อมต่อ backend จริง",
          "en": "All information is mock data for testing the workflow before backend integration."
        },
        "items": [
          {
            "th": "รองรับภาษาไทยและอังกฤษผ่านปุ่มใน Topbar",
            "en": "Thai and English are supported from the Topbar toggle."
          },
          {
            "th": "รองรับธีมสว่างและมืดผ่าน Theme Toggle",
            "en": "Light and dark themes are supported from the Theme Toggle."
          },
          {
            "th": "Sidebar และปุ่มในหน้าเชื่อมต่อ route จริงทุกหน้า",
            "en": "Sidebar and page buttons connect to real demo routes."
          }
        ]
      }
    ],
    "rows": [
      {
        "name": "Create Impact",
        "status": "Active",
        "owner": "System",
        "progress": "Ready"
      },
      {
        "name": "Adaptive Learning",
        "status": "Pending",
        "owner": "AI",
        "progress": "In review"
      },
      {
        "name": "Reward Pickup",
        "status": "Completed",
        "owner": "Admin",
        "progress": "Closed"
      }
    ],
    "actions": [
      {
        "label": {
          "th": "กลับ Dashboard",
          "en": "Back to Dashboard"
        },
        "href": "/admin/dashboard"
      },
      {
        "label": {
          "th": "ดู Reports",
          "en": "View Reports"
        },
        "href": "/admin/reports"
      }
    ],
    "tags": [
      "notification",
      "management"
    ]
  },
  "admin-notification-management-notification-template": {
    "id": "admin-notification-management-notification-template",
    "role": "admin",
    "path": "/admin/notification-management/notification-template",
    "title": {
      "th": "แม่แบบแจ้งเตือน",
      "en": "Notification Template"
    },
    "description": {
      "th": "หน้าแม่แบบแจ้งเตือนสำหรับผู้ดูแลระบบ ใช้บริหารข้อมูล ติดตามสถานะ และจัดการข้อมูลตัวอย่างสำหรับ demo",
      "en": "Notification Template page for admins to manage data, monitor status, and operate the demo workflow."
    },
    "kpis": [
      {
        "label": {
          "th": "Unread",
          "en": "Unread"
        },
        "value": "7",
        "trend": "New"
      },
      {
        "label": {
          "th": "Assessment",
          "en": "Assessment"
        },
        "value": "2",
        "trend": "Due"
      },
      {
        "label": {
          "th": "Learning",
          "en": "Learning"
        },
        "value": "4",
        "trend": "Updates"
      },
      {
        "label": {
          "th": "Reward",
          "en": "Reward"
        },
        "value": "1",
        "trend": "Pickup"
      }
    ],
    "sections": [
      {
        "title": {
          "th": "ภาพรวมหน้า",
          "en": "Page Overview"
        },
        "body": {
          "th": "หน้านี้ออกแบบเป็น card-based layout ตามโครง prototype ใช้สำหรับดูข้อมูลแจ้งเตือน, การจัดการ พร้อมปุ่มเชื่อมต่อไปยังขั้นตอนถัดไป",
          "en": "This page uses the card-based prototype layout to show notification, management information and continue to the next workflow."
        },
        "items": [
          {
            "th": "แสดง KPI cards ด้านบนเพื่อสรุปสถานะสำคัญ",
            "en": "Top KPI cards summarize important status values."
          },
          {
            "th": "ใช้ตารางหรือการ์ดรายการสำหรับข้อมูลหลัก",
            "en": "Tables or list cards display the main records."
          },
          {
            "th": "มีปุ่ม Action เพื่อกดไปหน้าถัดไปใน Demo",
            "en": "Action buttons navigate to related demo pages."
          }
        ]
      },
      {
        "title": {
          "th": "ข้อมูลตัวอย่างสำหรับ Demo",
          "en": "Demo Data"
        },
        "body": {
          "th": "ข้อมูลทั้งหมดเป็น mock data เพื่อใช้ทดสอบ flow ก่อนเชื่อมต่อ backend จริง",
          "en": "All information is mock data for testing the workflow before backend integration."
        },
        "items": [
          {
            "th": "รองรับภาษาไทยและอังกฤษผ่านปุ่มใน Topbar",
            "en": "Thai and English are supported from the Topbar toggle."
          },
          {
            "th": "รองรับธีมสว่างและมืดผ่าน Theme Toggle",
            "en": "Light and dark themes are supported from the Theme Toggle."
          },
          {
            "th": "Sidebar และปุ่มในหน้าเชื่อมต่อ route จริงทุกหน้า",
            "en": "Sidebar and page buttons connect to real demo routes."
          }
        ]
      }
    ],
    "rows": [
      {
        "name": "Create Impact",
        "status": "Active",
        "owner": "System",
        "progress": "Ready"
      },
      {
        "name": "Adaptive Learning",
        "status": "Pending",
        "owner": "AI",
        "progress": "In review"
      },
      {
        "name": "Reward Pickup",
        "status": "Completed",
        "owner": "Admin",
        "progress": "Closed"
      }
    ],
    "actions": [
      {
        "label": {
          "th": "กลับ Dashboard",
          "en": "Back to Dashboard"
        },
        "href": "/admin/dashboard"
      },
      {
        "label": {
          "th": "ดู Reports",
          "en": "View Reports"
        },
        "href": "/admin/reports"
      }
    ],
    "tags": [
      "notification",
      "management"
    ]
  },
  "admin-notification-management-reminder-setting": {
    "id": "admin-notification-management-reminder-setting",
    "role": "admin",
    "path": "/admin/notification-management/reminder-setting",
    "title": {
      "th": "ตั้งค่าแจ้งเตือน",
      "en": "Reminder Setting"
    },
    "description": {
      "th": "หน้าตั้งค่าแจ้งเตือนสำหรับผู้ดูแลระบบ ใช้บริหารข้อมูล ติดตามสถานะ และจัดการข้อมูลตัวอย่างสำหรับ demo",
      "en": "Reminder Setting page for admins to manage data, monitor status, and operate the demo workflow."
    },
    "kpis": [
      {
        "label": {
          "th": "Unread",
          "en": "Unread"
        },
        "value": "7",
        "trend": "New"
      },
      {
        "label": {
          "th": "Assessment",
          "en": "Assessment"
        },
        "value": "2",
        "trend": "Due"
      },
      {
        "label": {
          "th": "Learning",
          "en": "Learning"
        },
        "value": "4",
        "trend": "Updates"
      },
      {
        "label": {
          "th": "Reward",
          "en": "Reward"
        },
        "value": "1",
        "trend": "Pickup"
      }
    ],
    "sections": [
      {
        "title": {
          "th": "ภาพรวมหน้า",
          "en": "Page Overview"
        },
        "body": {
          "th": "หน้านี้ออกแบบเป็น card-based layout ตามโครง prototype ใช้สำหรับดูข้อมูลแจ้งเตือน, การตั้งค่า, การจัดการ พร้อมปุ่มเชื่อมต่อไปยังขั้นตอนถัดไป",
          "en": "This page uses the card-based prototype layout to show notification, setting, management information and continue to the next workflow."
        },
        "items": [
          {
            "th": "แสดง KPI cards ด้านบนเพื่อสรุปสถานะสำคัญ",
            "en": "Top KPI cards summarize important status values."
          },
          {
            "th": "ใช้ตารางหรือการ์ดรายการสำหรับข้อมูลหลัก",
            "en": "Tables or list cards display the main records."
          },
          {
            "th": "มีปุ่ม Action เพื่อกดไปหน้าถัดไปใน Demo",
            "en": "Action buttons navigate to related demo pages."
          }
        ]
      },
      {
        "title": {
          "th": "ข้อมูลตัวอย่างสำหรับ Demo",
          "en": "Demo Data"
        },
        "body": {
          "th": "ข้อมูลทั้งหมดเป็น mock data เพื่อใช้ทดสอบ flow ก่อนเชื่อมต่อ backend จริง",
          "en": "All information is mock data for testing the workflow before backend integration."
        },
        "items": [
          {
            "th": "รองรับภาษาไทยและอังกฤษผ่านปุ่มใน Topbar",
            "en": "Thai and English are supported from the Topbar toggle."
          },
          {
            "th": "รองรับธีมสว่างและมืดผ่าน Theme Toggle",
            "en": "Light and dark themes are supported from the Theme Toggle."
          },
          {
            "th": "Sidebar และปุ่มในหน้าเชื่อมต่อ route จริงทุกหน้า",
            "en": "Sidebar and page buttons connect to real demo routes."
          }
        ]
      }
    ],
    "rows": [
      {
        "name": "Create Impact",
        "status": "Active",
        "owner": "System",
        "progress": "Ready"
      },
      {
        "name": "Adaptive Learning",
        "status": "Pending",
        "owner": "AI",
        "progress": "In review"
      },
      {
        "name": "Reward Pickup",
        "status": "Completed",
        "owner": "Admin",
        "progress": "Closed"
      }
    ],
    "actions": [
      {
        "label": {
          "th": "กลับ Dashboard",
          "en": "Back to Dashboard"
        },
        "href": "/admin/dashboard"
      },
      {
        "label": {
          "th": "ดู Reports",
          "en": "View Reports"
        },
        "href": "/admin/reports"
      }
    ],
    "tags": [
      "notification",
      "setting",
      "management"
    ]
  },
  "admin-notification-management-sent-notification-log": {
    "id": "admin-notification-management-sent-notification-log",
    "role": "admin",
    "path": "/admin/notification-management/sent-notification-log",
    "title": {
      "th": "ประวัติการส่งแจ้งเตือน",
      "en": "Sent Notification Log"
    },
    "description": {
      "th": "หน้าประวัติการส่งแจ้งเตือนสำหรับผู้ดูแลระบบ ใช้บริหารข้อมูล ติดตามสถานะ และจัดการข้อมูลตัวอย่างสำหรับ demo",
      "en": "Sent Notification Log page for admins to manage data, monitor status, and operate the demo workflow."
    },
    "kpis": [
      {
        "label": {
          "th": "Unread",
          "en": "Unread"
        },
        "value": "7",
        "trend": "New"
      },
      {
        "label": {
          "th": "Assessment",
          "en": "Assessment"
        },
        "value": "2",
        "trend": "Due"
      },
      {
        "label": {
          "th": "Learning",
          "en": "Learning"
        },
        "value": "4",
        "trend": "Updates"
      },
      {
        "label": {
          "th": "Reward",
          "en": "Reward"
        },
        "value": "1",
        "trend": "Pickup"
      }
    ],
    "sections": [
      {
        "title": {
          "th": "ภาพรวมหน้า",
          "en": "Page Overview"
        },
        "body": {
          "th": "หน้านี้ออกแบบเป็น card-based layout ตามโครง prototype ใช้สำหรับดูข้อมูลแจ้งเตือน, การจัดการ พร้อมปุ่มเชื่อมต่อไปยังขั้นตอนถัดไป",
          "en": "This page uses the card-based prototype layout to show notification, management information and continue to the next workflow."
        },
        "items": [
          {
            "th": "แสดง KPI cards ด้านบนเพื่อสรุปสถานะสำคัญ",
            "en": "Top KPI cards summarize important status values."
          },
          {
            "th": "ใช้ตารางหรือการ์ดรายการสำหรับข้อมูลหลัก",
            "en": "Tables or list cards display the main records."
          },
          {
            "th": "มีปุ่ม Action เพื่อกดไปหน้าถัดไปใน Demo",
            "en": "Action buttons navigate to related demo pages."
          }
        ]
      },
      {
        "title": {
          "th": "ข้อมูลตัวอย่างสำหรับ Demo",
          "en": "Demo Data"
        },
        "body": {
          "th": "ข้อมูลทั้งหมดเป็น mock data เพื่อใช้ทดสอบ flow ก่อนเชื่อมต่อ backend จริง",
          "en": "All information is mock data for testing the workflow before backend integration."
        },
        "items": [
          {
            "th": "รองรับภาษาไทยและอังกฤษผ่านปุ่มใน Topbar",
            "en": "Thai and English are supported from the Topbar toggle."
          },
          {
            "th": "รองรับธีมสว่างและมืดผ่าน Theme Toggle",
            "en": "Light and dark themes are supported from the Theme Toggle."
          },
          {
            "th": "Sidebar และปุ่มในหน้าเชื่อมต่อ route จริงทุกหน้า",
            "en": "Sidebar and page buttons connect to real demo routes."
          }
        ]
      }
    ],
    "rows": [
      {
        "name": "Create Impact",
        "status": "Active",
        "owner": "System",
        "progress": "Ready"
      },
      {
        "name": "Adaptive Learning",
        "status": "Pending",
        "owner": "AI",
        "progress": "In review"
      },
      {
        "name": "Reward Pickup",
        "status": "Completed",
        "owner": "Admin",
        "progress": "Closed"
      }
    ],
    "actions": [
      {
        "label": {
          "th": "กลับ Dashboard",
          "en": "Back to Dashboard"
        },
        "href": "/admin/dashboard"
      },
      {
        "label": {
          "th": "ดู Reports",
          "en": "View Reports"
        },
        "href": "/admin/reports"
      }
    ],
    "tags": [
      "notification",
      "management"
    ]
  },
  "admin-system-settings": {
    "id": "admin-system-settings",
    "role": "admin",
    "path": "/admin/system-settings",
    "title": {
      "th": "ตั้งค่าระบบ",
      "en": "System Settings"
    },
    "description": {
      "th": "หน้าตั้งค่าระบบสำหรับผู้ดูแลระบบ ใช้บริหารข้อมูล ติดตามสถานะ และจัดการข้อมูลตัวอย่างสำหรับ demo",
      "en": "System Settings page for admins to manage data, monitor status, and operate the demo workflow."
    },
    "kpis": [
      {
        "label": {
          "th": "Total Records",
          "en": "Total Records"
        },
        "value": "128",
        "trend": "+8"
      },
      {
        "label": {
          "th": "Active",
          "en": "Active"
        },
        "value": "94",
        "trend": "Good"
      },
      {
        "label": {
          "th": "Pending",
          "en": "Pending"
        },
        "value": "21",
        "trend": "Review"
      },
      {
        "label": {
          "th": "Completed",
          "en": "Completed"
        },
        "value": "86%",
        "trend": "+6%"
      }
    ],
    "sections": [
      {
        "title": {
          "th": "ภาพรวมหน้า",
          "en": "Page Overview"
        },
        "body": {
          "th": "หน้านี้ออกแบบเป็น card-based layout ตามโครง prototype ใช้สำหรับดูข้อมูลการตั้งค่า, ระบบ พร้อมปุ่มเชื่อมต่อไปยังขั้นตอนถัดไป",
          "en": "This page uses the card-based prototype layout to show setting, system information and continue to the next workflow."
        },
        "items": [
          {
            "th": "แสดง KPI cards ด้านบนเพื่อสรุปสถานะสำคัญ",
            "en": "Top KPI cards summarize important status values."
          },
          {
            "th": "ใช้ตารางหรือการ์ดรายการสำหรับข้อมูลหลัก",
            "en": "Tables or list cards display the main records."
          },
          {
            "th": "มีปุ่ม Action เพื่อกดไปหน้าถัดไปใน Demo",
            "en": "Action buttons navigate to related demo pages."
          }
        ]
      },
      {
        "title": {
          "th": "ข้อมูลตัวอย่างสำหรับ Demo",
          "en": "Demo Data"
        },
        "body": {
          "th": "ข้อมูลทั้งหมดเป็น mock data เพื่อใช้ทดสอบ flow ก่อนเชื่อมต่อ backend จริง",
          "en": "All information is mock data for testing the workflow before backend integration."
        },
        "items": [
          {
            "th": "รองรับภาษาไทยและอังกฤษผ่านปุ่มใน Topbar",
            "en": "Thai and English are supported from the Topbar toggle."
          },
          {
            "th": "รองรับธีมสว่างและมืดผ่าน Theme Toggle",
            "en": "Light and dark themes are supported from the Theme Toggle."
          },
          {
            "th": "Sidebar และปุ่มในหน้าเชื่อมต่อ route จริงทุกหน้า",
            "en": "Sidebar and page buttons connect to real demo routes."
          }
        ]
      }
    ],
    "rows": [
      {
        "name": "Create Impact",
        "status": "Active",
        "owner": "System",
        "progress": "Ready"
      },
      {
        "name": "Adaptive Learning",
        "status": "Pending",
        "owner": "AI",
        "progress": "In review"
      },
      {
        "name": "Reward Pickup",
        "status": "Completed",
        "owner": "Admin",
        "progress": "Closed"
      }
    ],
    "actions": [
      {
        "label": {
          "th": "กลับ Dashboard",
          "en": "Back to Dashboard"
        },
        "href": "/admin/dashboard"
      },
      {
        "label": {
          "th": "ดู Reports",
          "en": "View Reports"
        },
        "href": "/admin/reports"
      }
    ],
    "tags": [
      "setting",
      "system"
    ]
  },
  "admin-system-settings-branding-settings": {
    "id": "admin-system-settings-branding-settings",
    "role": "admin",
    "path": "/admin/system-settings/branding-settings",
    "title": {
      "th": "ตั้งค่าแบรนด์",
      "en": "Branding Settings"
    },
    "description": {
      "th": "หน้าตั้งค่าแบรนด์สำหรับผู้ดูแลระบบ ใช้บริหารข้อมูล ติดตามสถานะ และจัดการข้อมูลตัวอย่างสำหรับ demo",
      "en": "Branding Settings page for admins to manage data, monitor status, and operate the demo workflow."
    },
    "kpis": [
      {
        "label": {
          "th": "Total Records",
          "en": "Total Records"
        },
        "value": "128",
        "trend": "+8"
      },
      {
        "label": {
          "th": "Active",
          "en": "Active"
        },
        "value": "94",
        "trend": "Good"
      },
      {
        "label": {
          "th": "Pending",
          "en": "Pending"
        },
        "value": "21",
        "trend": "Review"
      },
      {
        "label": {
          "th": "Completed",
          "en": "Completed"
        },
        "value": "86%",
        "trend": "+6%"
      }
    ],
    "sections": [
      {
        "title": {
          "th": "ภาพรวมหน้า",
          "en": "Page Overview"
        },
        "body": {
          "th": "หน้านี้ออกแบบเป็น card-based layout ตามโครง prototype ใช้สำหรับดูข้อมูลการตั้งค่า, ระบบ พร้อมปุ่มเชื่อมต่อไปยังขั้นตอนถัดไป",
          "en": "This page uses the card-based prototype layout to show setting, system information and continue to the next workflow."
        },
        "items": [
          {
            "th": "แสดง KPI cards ด้านบนเพื่อสรุปสถานะสำคัญ",
            "en": "Top KPI cards summarize important status values."
          },
          {
            "th": "ใช้ตารางหรือการ์ดรายการสำหรับข้อมูลหลัก",
            "en": "Tables or list cards display the main records."
          },
          {
            "th": "มีปุ่ม Action เพื่อกดไปหน้าถัดไปใน Demo",
            "en": "Action buttons navigate to related demo pages."
          }
        ]
      },
      {
        "title": {
          "th": "ข้อมูลตัวอย่างสำหรับ Demo",
          "en": "Demo Data"
        },
        "body": {
          "th": "ข้อมูลทั้งหมดเป็น mock data เพื่อใช้ทดสอบ flow ก่อนเชื่อมต่อ backend จริง",
          "en": "All information is mock data for testing the workflow before backend integration."
        },
        "items": [
          {
            "th": "รองรับภาษาไทยและอังกฤษผ่านปุ่มใน Topbar",
            "en": "Thai and English are supported from the Topbar toggle."
          },
          {
            "th": "รองรับธีมสว่างและมืดผ่าน Theme Toggle",
            "en": "Light and dark themes are supported from the Theme Toggle."
          },
          {
            "th": "Sidebar และปุ่มในหน้าเชื่อมต่อ route จริงทุกหน้า",
            "en": "Sidebar and page buttons connect to real demo routes."
          }
        ]
      }
    ],
    "rows": [
      {
        "name": "Create Impact",
        "status": "Active",
        "owner": "System",
        "progress": "Ready"
      },
      {
        "name": "Adaptive Learning",
        "status": "Pending",
        "owner": "AI",
        "progress": "In review"
      },
      {
        "name": "Reward Pickup",
        "status": "Completed",
        "owner": "Admin",
        "progress": "Closed"
      }
    ],
    "actions": [
      {
        "label": {
          "th": "กลับ Dashboard",
          "en": "Back to Dashboard"
        },
        "href": "/admin/dashboard"
      },
      {
        "label": {
          "th": "ดู Reports",
          "en": "View Reports"
        },
        "href": "/admin/reports"
      }
    ],
    "tags": [
      "setting",
      "system"
    ]
  },
  "admin-system-settings-sso-settings": {
    "id": "admin-system-settings-sso-settings",
    "role": "admin",
    "path": "/admin/system-settings/sso-settings",
    "title": {
      "th": "ตั้งค่า SSO",
      "en": "SSO Settings"
    },
    "description": {
      "th": "หน้าตั้งค่า SSOสำหรับผู้ดูแลระบบ ใช้บริหารข้อมูล ติดตามสถานะ และจัดการข้อมูลตัวอย่างสำหรับ demo",
      "en": "SSO Settings page for admins to manage data, monitor status, and operate the demo workflow."
    },
    "kpis": [
      {
        "label": {
          "th": "Total Records",
          "en": "Total Records"
        },
        "value": "128",
        "trend": "+8"
      },
      {
        "label": {
          "th": "Active",
          "en": "Active"
        },
        "value": "94",
        "trend": "Good"
      },
      {
        "label": {
          "th": "Pending",
          "en": "Pending"
        },
        "value": "21",
        "trend": "Review"
      },
      {
        "label": {
          "th": "Completed",
          "en": "Completed"
        },
        "value": "86%",
        "trend": "+6%"
      }
    ],
    "sections": [
      {
        "title": {
          "th": "ภาพรวมหน้า",
          "en": "Page Overview"
        },
        "body": {
          "th": "หน้านี้ออกแบบเป็น card-based layout ตามโครง prototype ใช้สำหรับดูข้อมูลการตั้งค่า, ระบบ พร้อมปุ่มเชื่อมต่อไปยังขั้นตอนถัดไป",
          "en": "This page uses the card-based prototype layout to show setting, system information and continue to the next workflow."
        },
        "items": [
          {
            "th": "แสดง KPI cards ด้านบนเพื่อสรุปสถานะสำคัญ",
            "en": "Top KPI cards summarize important status values."
          },
          {
            "th": "ใช้ตารางหรือการ์ดรายการสำหรับข้อมูลหลัก",
            "en": "Tables or list cards display the main records."
          },
          {
            "th": "มีปุ่ม Action เพื่อกดไปหน้าถัดไปใน Demo",
            "en": "Action buttons navigate to related demo pages."
          }
        ]
      },
      {
        "title": {
          "th": "ข้อมูลตัวอย่างสำหรับ Demo",
          "en": "Demo Data"
        },
        "body": {
          "th": "ข้อมูลทั้งหมดเป็น mock data เพื่อใช้ทดสอบ flow ก่อนเชื่อมต่อ backend จริง",
          "en": "All information is mock data for testing the workflow before backend integration."
        },
        "items": [
          {
            "th": "รองรับภาษาไทยและอังกฤษผ่านปุ่มใน Topbar",
            "en": "Thai and English are supported from the Topbar toggle."
          },
          {
            "th": "รองรับธีมสว่างและมืดผ่าน Theme Toggle",
            "en": "Light and dark themes are supported from the Theme Toggle."
          },
          {
            "th": "Sidebar และปุ่มในหน้าเชื่อมต่อ route จริงทุกหน้า",
            "en": "Sidebar and page buttons connect to real demo routes."
          }
        ]
      }
    ],
    "rows": [
      {
        "name": "Create Impact",
        "status": "Active",
        "owner": "System",
        "progress": "Ready"
      },
      {
        "name": "Adaptive Learning",
        "status": "Pending",
        "owner": "AI",
        "progress": "In review"
      },
      {
        "name": "Reward Pickup",
        "status": "Completed",
        "owner": "Admin",
        "progress": "Closed"
      }
    ],
    "actions": [
      {
        "label": {
          "th": "กลับ Dashboard",
          "en": "Back to Dashboard"
        },
        "href": "/admin/dashboard"
      },
      {
        "label": {
          "th": "ดู Reports",
          "en": "View Reports"
        },
        "href": "/admin/reports"
      }
    ],
    "tags": [
      "setting",
      "system"
    ]
  },
  "admin-system-settings-security-settings": {
    "id": "admin-system-settings-security-settings",
    "role": "admin",
    "path": "/admin/system-settings/security-settings",
    "title": {
      "th": "ตั้งค่าความปลอดภัย",
      "en": "Security Settings"
    },
    "description": {
      "th": "หน้าตั้งค่าความปลอดภัยสำหรับผู้ดูแลระบบ ใช้บริหารข้อมูล ติดตามสถานะ และจัดการข้อมูลตัวอย่างสำหรับ demo",
      "en": "Security Settings page for admins to manage data, monitor status, and operate the demo workflow."
    },
    "kpis": [
      {
        "label": {
          "th": "Total Records",
          "en": "Total Records"
        },
        "value": "128",
        "trend": "+8"
      },
      {
        "label": {
          "th": "Active",
          "en": "Active"
        },
        "value": "94",
        "trend": "Good"
      },
      {
        "label": {
          "th": "Pending",
          "en": "Pending"
        },
        "value": "21",
        "trend": "Review"
      },
      {
        "label": {
          "th": "Completed",
          "en": "Completed"
        },
        "value": "86%",
        "trend": "+6%"
      }
    ],
    "sections": [
      {
        "title": {
          "th": "ภาพรวมหน้า",
          "en": "Page Overview"
        },
        "body": {
          "th": "หน้านี้ออกแบบเป็น card-based layout ตามโครง prototype ใช้สำหรับดูข้อมูลการตั้งค่า, ระบบ พร้อมปุ่มเชื่อมต่อไปยังขั้นตอนถัดไป",
          "en": "This page uses the card-based prototype layout to show setting, system information and continue to the next workflow."
        },
        "items": [
          {
            "th": "แสดง KPI cards ด้านบนเพื่อสรุปสถานะสำคัญ",
            "en": "Top KPI cards summarize important status values."
          },
          {
            "th": "ใช้ตารางหรือการ์ดรายการสำหรับข้อมูลหลัก",
            "en": "Tables or list cards display the main records."
          },
          {
            "th": "มีปุ่ม Action เพื่อกดไปหน้าถัดไปใน Demo",
            "en": "Action buttons navigate to related demo pages."
          }
        ]
      },
      {
        "title": {
          "th": "ข้อมูลตัวอย่างสำหรับ Demo",
          "en": "Demo Data"
        },
        "body": {
          "th": "ข้อมูลทั้งหมดเป็น mock data เพื่อใช้ทดสอบ flow ก่อนเชื่อมต่อ backend จริง",
          "en": "All information is mock data for testing the workflow before backend integration."
        },
        "items": [
          {
            "th": "รองรับภาษาไทยและอังกฤษผ่านปุ่มใน Topbar",
            "en": "Thai and English are supported from the Topbar toggle."
          },
          {
            "th": "รองรับธีมสว่างและมืดผ่าน Theme Toggle",
            "en": "Light and dark themes are supported from the Theme Toggle."
          },
          {
            "th": "Sidebar และปุ่มในหน้าเชื่อมต่อ route จริงทุกหน้า",
            "en": "Sidebar and page buttons connect to real demo routes."
          }
        ]
      }
    ],
    "rows": [
      {
        "name": "Create Impact",
        "status": "Active",
        "owner": "System",
        "progress": "Ready"
      },
      {
        "name": "Adaptive Learning",
        "status": "Pending",
        "owner": "AI",
        "progress": "In review"
      },
      {
        "name": "Reward Pickup",
        "status": "Completed",
        "owner": "Admin",
        "progress": "Closed"
      }
    ],
    "actions": [
      {
        "label": {
          "th": "กลับ Dashboard",
          "en": "Back to Dashboard"
        },
        "href": "/admin/dashboard"
      },
      {
        "label": {
          "th": "ดู Reports",
          "en": "View Reports"
        },
        "href": "/admin/reports"
      }
    ],
    "tags": [
      "setting",
      "system"
    ]
  },
  "admin-system-settings-activity-logs": {
    "id": "admin-system-settings-activity-logs",
    "role": "admin",
    "path": "/admin/system-settings/activity-logs",
    "title": {
      "th": "บันทึกกิจกรรม",
      "en": "Activity Logs"
    },
    "description": {
      "th": "หน้าบันทึกกิจกรรมสำหรับผู้ดูแลระบบ ใช้บริหารข้อมูล ติดตามสถานะ และจัดการข้อมูลตัวอย่างสำหรับ demo",
      "en": "Activity Logs page for admins to manage data, monitor status, and operate the demo workflow."
    },
    "kpis": [
      {
        "label": {
          "th": "Total Records",
          "en": "Total Records"
        },
        "value": "128",
        "trend": "+8"
      },
      {
        "label": {
          "th": "Active",
          "en": "Active"
        },
        "value": "94",
        "trend": "Good"
      },
      {
        "label": {
          "th": "Pending",
          "en": "Pending"
        },
        "value": "21",
        "trend": "Review"
      },
      {
        "label": {
          "th": "Completed",
          "en": "Completed"
        },
        "value": "86%",
        "trend": "+6%"
      }
    ],
    "sections": [
      {
        "title": {
          "th": "ภาพรวมหน้า",
          "en": "Page Overview"
        },
        "body": {
          "th": "หน้านี้ออกแบบเป็น card-based layout ตามโครง prototype ใช้สำหรับดูข้อมูลการตั้งค่า, ระบบ พร้อมปุ่มเชื่อมต่อไปยังขั้นตอนถัดไป",
          "en": "This page uses the card-based prototype layout to show setting, system information and continue to the next workflow."
        },
        "items": [
          {
            "th": "แสดง KPI cards ด้านบนเพื่อสรุปสถานะสำคัญ",
            "en": "Top KPI cards summarize important status values."
          },
          {
            "th": "ใช้ตารางหรือการ์ดรายการสำหรับข้อมูลหลัก",
            "en": "Tables or list cards display the main records."
          },
          {
            "th": "มีปุ่ม Action เพื่อกดไปหน้าถัดไปใน Demo",
            "en": "Action buttons navigate to related demo pages."
          }
        ]
      },
      {
        "title": {
          "th": "ข้อมูลตัวอย่างสำหรับ Demo",
          "en": "Demo Data"
        },
        "body": {
          "th": "ข้อมูลทั้งหมดเป็น mock data เพื่อใช้ทดสอบ flow ก่อนเชื่อมต่อ backend จริง",
          "en": "All information is mock data for testing the workflow before backend integration."
        },
        "items": [
          {
            "th": "รองรับภาษาไทยและอังกฤษผ่านปุ่มใน Topbar",
            "en": "Thai and English are supported from the Topbar toggle."
          },
          {
            "th": "รองรับธีมสว่างและมืดผ่าน Theme Toggle",
            "en": "Light and dark themes are supported from the Theme Toggle."
          },
          {
            "th": "Sidebar และปุ่มในหน้าเชื่อมต่อ route จริงทุกหน้า",
            "en": "Sidebar and page buttons connect to real demo routes."
          }
        ]
      }
    ],
    "rows": [
      {
        "name": "Create Impact",
        "status": "Active",
        "owner": "System",
        "progress": "Ready"
      },
      {
        "name": "Adaptive Learning",
        "status": "Pending",
        "owner": "AI",
        "progress": "In review"
      },
      {
        "name": "Reward Pickup",
        "status": "Completed",
        "owner": "Admin",
        "progress": "Closed"
      }
    ],
    "actions": [
      {
        "label": {
          "th": "กลับ Dashboard",
          "en": "Back to Dashboard"
        },
        "href": "/admin/dashboard"
      },
      {
        "label": {
          "th": "ดู Reports",
          "en": "View Reports"
        },
        "href": "/admin/reports"
      }
    ],
    "tags": [
      "setting",
      "system"
    ]
  },
  "admin-system-settings-audit-trail": {
    "id": "admin-system-settings-audit-trail",
    "role": "admin",
    "path": "/admin/system-settings/audit-trail",
    "title": {
      "th": "ตรวจสอบการเปลี่ยนแปลง",
      "en": "Audit Trail"
    },
    "description": {
      "th": "หน้าตรวจสอบการเปลี่ยนแปลงสำหรับผู้ดูแลระบบ ใช้บริหารข้อมูล ติดตามสถานะ และจัดการข้อมูลตัวอย่างสำหรับ demo",
      "en": "Audit Trail page for admins to manage data, monitor status, and operate the demo workflow."
    },
    "kpis": [
      {
        "label": {
          "th": "Total Records",
          "en": "Total Records"
        },
        "value": "128",
        "trend": "+8"
      },
      {
        "label": {
          "th": "Active",
          "en": "Active"
        },
        "value": "94",
        "trend": "Good"
      },
      {
        "label": {
          "th": "Pending",
          "en": "Pending"
        },
        "value": "21",
        "trend": "Review"
      },
      {
        "label": {
          "th": "Completed",
          "en": "Completed"
        },
        "value": "86%",
        "trend": "+6%"
      }
    ],
    "sections": [
      {
        "title": {
          "th": "ภาพรวมหน้า",
          "en": "Page Overview"
        },
        "body": {
          "th": "หน้านี้ออกแบบเป็น card-based layout ตามโครง prototype ใช้สำหรับดูข้อมูลการตั้งค่า, ระบบ พร้อมปุ่มเชื่อมต่อไปยังขั้นตอนถัดไป",
          "en": "This page uses the card-based prototype layout to show setting, system information and continue to the next workflow."
        },
        "items": [
          {
            "th": "แสดง KPI cards ด้านบนเพื่อสรุปสถานะสำคัญ",
            "en": "Top KPI cards summarize important status values."
          },
          {
            "th": "ใช้ตารางหรือการ์ดรายการสำหรับข้อมูลหลัก",
            "en": "Tables or list cards display the main records."
          },
          {
            "th": "มีปุ่ม Action เพื่อกดไปหน้าถัดไปใน Demo",
            "en": "Action buttons navigate to related demo pages."
          }
        ]
      },
      {
        "title": {
          "th": "ข้อมูลตัวอย่างสำหรับ Demo",
          "en": "Demo Data"
        },
        "body": {
          "th": "ข้อมูลทั้งหมดเป็น mock data เพื่อใช้ทดสอบ flow ก่อนเชื่อมต่อ backend จริง",
          "en": "All information is mock data for testing the workflow before backend integration."
        },
        "items": [
          {
            "th": "รองรับภาษาไทยและอังกฤษผ่านปุ่มใน Topbar",
            "en": "Thai and English are supported from the Topbar toggle."
          },
          {
            "th": "รองรับธีมสว่างและมืดผ่าน Theme Toggle",
            "en": "Light and dark themes are supported from the Theme Toggle."
          },
          {
            "th": "Sidebar และปุ่มในหน้าเชื่อมต่อ route จริงทุกหน้า",
            "en": "Sidebar and page buttons connect to real demo routes."
          }
        ]
      }
    ],
    "rows": [
      {
        "name": "Create Impact",
        "status": "Active",
        "owner": "System",
        "progress": "Ready"
      },
      {
        "name": "Adaptive Learning",
        "status": "Pending",
        "owner": "AI",
        "progress": "In review"
      },
      {
        "name": "Reward Pickup",
        "status": "Completed",
        "owner": "Admin",
        "progress": "Closed"
      }
    ],
    "actions": [
      {
        "label": {
          "th": "กลับ Dashboard",
          "en": "Back to Dashboard"
        },
        "href": "/admin/dashboard"
      },
      {
        "label": {
          "th": "ดู Reports",
          "en": "View Reports"
        },
        "href": "/admin/reports"
      }
    ],
    "tags": [
      "setting",
      "system"
    ]
  }
};
