"use client";

import Link from "next/link";
import { useLanguage } from "@/providers/LanguageProvider";
import { useEffect, useState } from "react";

type Notification = {
  id: string;
  title: string;
  message: string;
  category: "Learning" | "Missions" | "Rewards" | "Badges";
  date: string;
  href: string;
  icon: string;
};

type Redemption = {
  id: string;
  rewardId: number;
  rewardName: string;
  points: number;
  date: string;
  status: "Pending Pickup" | "Picked Up";
};

const READ_KEY = "1moby-employee-read-notifications";
const CLAIMED_KEY = "1moby-employee-claimed-missions";
const REDEMPTIONS_KEY = "1moby-employee-redemptions";

const missionNames: Record<number, string> = {
  1: "Complete One Lesson",
  2: "Pass a Post-test",
  3: "Complete a Course",
  4: "Learning Explorer",
};

const missionPoints: Record<number, number> = {
  1: 25,
  2: 50,
  3: 100,
  4: 75,
};

function readArray(key: string): unknown[] {
  try {
    const data: unknown = JSON.parse(
      localStorage.getItem(key) || "[]"
    );

    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

function getNotifications(): Notification[] {
  const notifications: Notification[] = [];

  // แจ้งเตือนภารกิจที่รับคะแนนแล้ว
  const claimedMissions = readArray(CLAIMED_KEY).filter(
    (id): id is number =>
      typeof id === "number" && id in missionNames
  );

  claimedMissions.forEach((id) => {
    notifications.push({
      id: `mission-${id}`,
      title: "Mission Reward Claimed!",
      message: `You earned ${missionPoints[id]} XP from "${missionNames[id]}".`,
      category: "Missions",
      date: "",
      href: "/employee/missions",
      icon: "🎯",
    });
  });

  // แจ้งเตือนรางวัลที่แลก
  const redemptions = readArray(REDEMPTIONS_KEY).filter(
    (item): item is Redemption => {
      if (!item || typeof item !== "object") return false;

      const record = item as Partial<Redemption>;

      return (
        typeof record.id === "string" &&
        typeof record.rewardName === "string" &&
        typeof record.date === "string" &&
        (record.status === "Pending Pickup" ||
          record.status === "Picked Up")
      );
    }
  );

  redemptions.forEach((item) => {
    notifications.push({
      id: `reward-${item.id}`,
      title:
        item.status === "Picked Up"
          ? "Reward Collected!"
          : "Reward Redemption Successful!",
      message:
        item.status === "Picked Up"
          ? `Your ${item.rewardName} has been collected.`
          : `Your ${item.rewardName} is waiting for pickup.`,
      category: "Rewards",
      date: item.date,
      href:
        item.status === "Picked Up"
          ? "/employee/rewards/reward-history"
          : "/employee/rewards/pending-pickup",
      icon: "🎁",
    });
  });

  // แจ้งเตือนคอร์สที่เรียนจบ
  const courses = [
    { id: 1, title: "Software Engineering Fundamentals", lessons: 5 },
    { id: 2, title: "Effective Communication", lessons: 4 },
    { id: 3, title: "Agile Project Management", lessons: 5 },
  ];

  courses.forEach((course) => {
    const completed = readArray(
      `1moby-lessons-completed-${course.id}`
    ).filter(
      (lesson) =>
        typeof lesson === "number" &&
        Number.isInteger(lesson) &&
        lesson >= 1 &&
        lesson <= course.lessons
    );

    const uniqueLessons = new Set(completed);

    const storedScore = localStorage.getItem(
      `1moby-post-test-${course.id}`
    );

    const score = storedScore === null ? NaN : Number(storedScore);

    if (
      uniqueLessons.size === course.lessons &&
      Number.isFinite(score) &&
      score >= 70
    ) {
      notifications.push({
        id: `course-${course.id}`,
        title: "Course Completed!",
        message: `Congratulations! You completed "${course.title}".`,
        category: "Learning",
        date: "",
        href: `/employee/my-learning/course-detail?courseId=${course.id}`,
        icon: "📚",
      });
    }
  });

  // แจ้งเตือน Badge ตาม XP สะสมทั้งหมด
  const totalXP = claimedMissions.reduce(
    (sum, id) => sum + missionPoints[id],
    0
  );

  const badges = [
    { id: 1, name: "First Step", xp: 25 },
    { id: 2, name: "Knowledge Seeker", xp: 50 },
    { id: 3, name: "Learning Explorer", xp: 100 },
    { id: 4, name: "Rising Star", xp: 150 },
    { id: 5, name: "Learning Champion", xp: 250 },
    { id: 6, name: "Legendary Learner", xp: 500 },
  ];

  badges.forEach((badge) => {
    if (totalXP >= badge.xp) {
      notifications.push({
        id: `badge-${badge.id}`,
        title: "New Badge Unlocked!",
        message: `You unlocked the "${badge.name}" badge.`,
        category: "Badges",
        date: "",
        href: `/employee/points-badges/badge-detail?badgeId=${badge.id}`,
        icon: "🏅",
      });
    }
  });

  // รายการที่มีวันที่จริงอยู่บนสุด
  return notifications.sort((a, b) => {
    const timeA = a.date ? new Date(a.date).getTime() : 0;
    const timeB = b.date ? new Date(b.date).getTime() : 0;

    return (Number.isFinite(timeB) ? timeB : 0) -
      (Number.isFinite(timeA) ? timeA : 0);
  });
}

export default function NotificationsPage() {
  const { language, text } = useLanguage();
  const tr = (en: string, th: string) => text({ en, th });
  const categoryLabel = (category: Notification["category"]) => ({
    Learning: tr("Learning", "การเรียนรู้"),
    Missions: tr("Missions", "ภารกิจ"),
    Rewards: tr("Rewards", "รางวัล"),
    Badges: tr("Badges", "เหรียญตรา"),
  })[category];
  const notificationTitle = (n: Notification) => {
    if (n.id.startsWith("mission-")) return tr(n.title, "รับรางวัลภารกิจแล้ว!");
    if (n.id.startsWith("reward-")) return n.title === "Reward Collected!" ? tr(n.title, "รับรางวัลแล้ว!") : tr(n.title, "แลกรางวัลสำเร็จ!");
    if (n.id.startsWith("course-")) return tr(n.title, "เรียนจบหลักสูตรแล้ว!");
    if (n.id.startsWith("badge-")) return tr(n.title, "ปลดล็อกเหรียญตราใหม่!");
    return n.title;
  };
  const notificationMessage = (n: Notification) => {
    if (language === "en") return n.message;
    if (n.id.startsWith("mission-")) {
      const id = Number(n.id.slice("mission-".length));
      const names: Record<number, string> = { 1: "เรียนจบหนึ่งบทเรียน", 2: "ผ่านแบบทดสอบหลังเรียน", 3: "เรียนจบหลักสูตร", 4: "นักสำรวจการเรียนรู้" };
      return `คุณได้รับ ${missionPoints[id]} XP จากภารกิจ “${names[id] ?? missionNames[id] ?? ""}”`;
    }
    if (n.id.startsWith("reward-")) return n.title === "Reward Collected!"
      ? n.message.replace(/^Your (.*) has been collected\.$/, "รับ $1 เรียบร้อยแล้ว")
      : n.message.replace(/^Your (.*) is waiting for pickup\.$/, "$1 กำลังรอให้มารับ");
    if (n.id.startsWith("course-")) return n.message.replace(/^Congratulations! You completed "(.*)"\.$/, "ยินดีด้วย! คุณเรียนจบหลักสูตร “$1” แล้ว");
    if (n.id.startsWith("badge-")) return n.message.replace(/^You unlocked the "(.*)" badge\.$/, "คุณปลดล็อกเหรียญตรา “$1” แล้ว");
    return n.message;
  };
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [readIds, setReadIds] = useState<string[]>([]);
  const [filter, setFilter] = useState("All");
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setNotifications(getNotifications());

    setReadIds(
      readArray(READ_KEY).filter(
        (id): id is string => typeof id === "string"
      )
    );

    setLoaded(true);
  }, []);

  function markAsRead(id: string) {
    const updated = Array.from(new Set([...readIds, id]));

    setReadIds(updated);
    localStorage.setItem(READ_KEY, JSON.stringify(updated));
  }

  function markAllAsRead() {
    const updated = Array.from(
      new Set([
        ...readIds,
        ...notifications.map((notification) => notification.id),
      ])
    );

    setReadIds(updated);
    localStorage.setItem(READ_KEY, JSON.stringify(updated));
  }

  const unreadCount = notifications.filter(
    (notification) => !readIds.includes(notification.id)
  ).length;

  const filteredNotifications = notifications.filter((notification) => {
    if (filter === "Unread") {
      return !readIds.includes(notification.id);
    }

    if (filter === "Read") {
      return readIds.includes(notification.id);
    }

    if (filter === "All") {
      return true;
    }

    return notification.category === filter;
  });

  function formatDate(date: string) {
    if (!date) return tr("Date not recorded", "ไม่มีข้อมูลวันที่");

    const parsed = new Date(date);

    if (Number.isNaN(parsed.getTime())) {
      return tr("Date not recorded", "ไม่มีข้อมูลวันที่");
    }

    return parsed.toLocaleString(language === "th" ? "th-TH" : "en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  }

  return (
    <main className="notifications-page">
      <div className="page-header">
        <div>
          <h1>{tr("Notifications", "การแจ้งเตือน")}</h1>
          <p>{tr("Stay updated with your learning activities and rewards.", "ติดตามความคืบหน้าการเรียนรู้และรางวัลของคุณ")}</p>
        </div>

        <button
          type="button"
          className="mark-all-button"
          onClick={markAllAsRead}
          disabled={!loaded || unreadCount === 0}
        >
          ✓ {tr("Mark All as Read", "ทำเครื่องหมายว่าอ่านแล้วทั้งหมด")}
        </button>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <span>{tr("Total Notifications", "การแจ้งเตือนทั้งหมด")}</span>
          <strong>{notifications.length}</strong>
          <small>{tr("All your updates", "ข่าวสารทั้งหมดของคุณ")}</small>
        </div>

        <div className="stat-card">
          <span>{tr("Unread", "ยังไม่ได้อ่าน")}</span>
          <strong className="blue">{unreadCount}</strong>
          <small>{tr("Notifications to review", "การแจ้งเตือนที่ต้องตรวจสอบ")}</small>
        </div>

        <div className="stat-card">
          <span>{tr("Read", "อ่านแล้ว")}</span>
          <strong className="green">
            {notifications.length - unreadCount}
          </strong>
          <small>{tr("Already reviewed", "ตรวจสอบแล้ว")}</small>
        </div>
      </div>

      <section className="notification-section">
        <div className="section-header">
          <div>
            <h2>{tr("All Notifications", "การแจ้งเตือนทั้งหมด")}</h2>
            <p>
              {filteredNotifications.length} {tr("notification(s) found", "รายการ")}
            </p>
          </div>

          <select
            value={filter}
            onChange={(event) => setFilter(event.target.value)}
          >
            <option value="All">{tr("All Notifications", "ทั้งหมด")}</option>
            <option value="Unread">{tr("Unread", "ยังไม่ได้อ่าน")}</option>
            <option value="Read">{tr("Read", "อ่านแล้ว")}</option>
            <option value="Learning">{tr("Learning", "การเรียนรู้")}</option>
            <option value="Missions">{tr("Missions", "ภารกิจ")}</option>
            <option value="Rewards">{tr("Rewards", "รางวัล")}</option>
            <option value="Badges">{tr("Badges", "เหรียญตรา")}</option>
          </select>
        </div>

        <div className="notification-list">
          {!loaded ? (
            <div className="empty-state">{tr("Loading notifications...", "กำลังโหลดการแจ้งเตือน...")}</div>
          ) : filteredNotifications.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">🔔</div>
              <h3>{tr("No notifications found", "ไม่พบการแจ้งเตือน")}</h3>
              <p>
                {tr("Your notifications will appear here when you complete learning activities or redeem rewards.", "การแจ้งเตือนจะปรากฏที่นี่เมื่อคุณทำกิจกรรมการเรียนรู้สำเร็จหรือแลกรางวัล")}
              </p>
            </div>
          ) : (
            filteredNotifications.map((notification) => {
              const isRead = readIds.includes(notification.id);

              return (
                <article
                  key={notification.id}
                  className={`notification-item ${
                    isRead ? "read" : "unread"
                  }`}
                >
                  <div className="notification-icon">
                    {notification.icon}
                  </div>

                  <div className="notification-content">
                    <div className="notification-top">
                      <h3>{notificationTitle(notification)}</h3>

                      {!isRead && (
                        <span className="unread-dot" />
                      )}
                    </div>

                    <p>{notificationMessage(notification)}</p>

                    <div className="notification-meta">
                      <span className="category">
                        {categoryLabel(notification.category)}
                      </span>

                      <span>{formatDate(notification.date)}</span>
                    </div>

                    <div className="notification-actions">
                      <Link
                        href={notification.href}
                        onClick={() => markAsRead(notification.id)}
                      >
                        {tr("View Details", "ดูรายละเอียด")} →
                      </Link>

                      {!isRead && (
                        <button
                          type="button"
                          onClick={() => markAsRead(notification.id)}
                        >
                          {tr("Mark as Read", "ทำเครื่องหมายว่าอ่านแล้ว")}
                        </button>
                      )}
                    </div>
                  </div>
                </article>
              );
            })
          )}
        </div>
      </section>

      <style jsx>{`
        .notifications-page {
          padding: 32px;
          background: #f4f7fb;
          min-height: 100vh;
          color: #111827;
        }

        .page-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 20px;
          margin-bottom: 28px;
        }

        h1 {
          font-size: 30px;
          margin: 0 0 10px;
          font-weight: 750;
        }

        h2 {
          font-size: 22px;
          margin: 0 0 8px;
        }

        .page-header p,
        .section-header p {
          color: #64748b;
          margin: 0;
        }

        .mark-all-button {
          background: #0666ff;
          color: white;
          border: none;
          border-radius: 10px;
          padding: 14px 20px;
          font-size: 14px;
          font-weight: 700;
          cursor: pointer;
        }

        .mark-all-button:disabled {
          background: #cbd5e1;
          cursor: not-allowed;
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 18px;
          margin-bottom: 32px;
        }

        .stat-card {
          background: white;
          border: 1px solid #e2e8f0;
          border-radius: 14px;
          padding: 24px;
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .stat-card span,
        .stat-card small {
          color: #64748b;
          font-size: 13px;
        }

        .stat-card strong {
          font-size: 30px;
          color: #111827;
        }

        .stat-card strong.blue {
          color: #0666ff;
        }

        .stat-card strong.green {
          color: #059669;
        }

        .notification-section {
          margin-top: 12px;
        }

        .section-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 20px;
          margin-bottom: 18px;
        }

        select {
          border: 1px solid #e2e8f0;
          background: white;
          border-radius: 10px;
          padding: 13px 16px;
          min-width: 190px;
          font-size: 14px;
          color: #111827;
        }

        .notification-list {
          display: flex;
          flex-direction: column;
          gap: 14px;
        }

        .notification-item {
          display: flex;
          gap: 18px;
          padding: 24px;
          background: white;
          border: 1px solid #e2e8f0;
          border-radius: 14px;
        }

        .notification-item.unread {
          background: #f8fbff;
          border-color: #bfdbfe;
        }

        .notification-icon {
          width: 58px;
          height: 58px;
          min-width: 58px;
          border-radius: 14px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #eaf2ff;
          font-size: 27px;
        }

        .notification-content {
          flex: 1;
          min-width: 0;
        }

        .notification-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 12px;
        }

        .notification-top h3 {
          margin: 0;
          font-size: 17px;
          font-weight: 750;
        }

        .unread-dot {
          width: 9px;
          height: 9px;
          min-width: 9px;
          border-radius: 50%;
          background: #0666ff;
        }

        .notification-content > p {
          color: #64748b;
          margin: 10px 0 14px;
          line-height: 1.6;
        }

        .notification-meta {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 12px;
          color: #94a3b8;
          font-size: 12px;
          margin-bottom: 18px;
        }

        .category {
          background: #eaf2ff;
          color: #0666ff;
          padding: 6px 10px;
          border-radius: 7px;
          font-weight: 700;
        }

        .notification-actions {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 20px;
        }

        .notification-actions button {
          background: transparent;
          color: #64748b;
          border: none;
          padding: 0;
          font-size: 13px;
          cursor: pointer;
        }

        .notification-actions button:hover {
          color: #0666ff;
        }

        .empty-state {
          padding: 65px 24px;
          text-align: center;
          background: white;
          border: 1px solid #e2e8f0;
          border-radius: 14px;
          color: #64748b;
        }

        .empty-icon {
          font-size: 44px;
          margin-bottom: 15px;
        }

        .empty-state h3 {
          color: #111827;
          margin-bottom: 8px;
        }

        @media (max-width: 900px) {
          .stats-grid {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 600px) {
          .notifications-page {
            padding: 18px;
          }

          .page-header,
          .section-header {
            flex-direction: column;
            align-items: stretch;
          }

          .notification-item {
            padding: 18px;
            gap: 12px;
          }

          .notification-icon {
            width: 44px;
            height: 44px;
            min-width: 44px;
            font-size: 22px;
          }
        }
      `}</style>

      <style jsx global>{`
        .notifications-page .notification-actions a {
          color: #0666ff;
          text-decoration: none;
          font-size: 14px;
          font-weight: 700;
        }

        .notifications-page .notification-actions a:hover {
          text-decoration: underline;
        }
      `}</style>
    </main>
  );
}