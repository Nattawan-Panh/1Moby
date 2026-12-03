"use client";

import { useLanguage } from "@/components/v1/providers";
import { useState } from "react";
import { markAllRead, markNotificationRead, openNotification } from "@/app/me/actions";

export type NotificationItem = {
  id: string;
  title: string;
  message: string;
  category: "Learning" | "Missions" | "Rewards" | "Badges" | "Assessment" | "IDP";
  read: boolean;
  date: string;
  href: string;
  icon: string;
};

type Notification = NotificationItem;

export default function NotificationsPage({ notifications }: { notifications: Notification[] }) {
  const { language, text } = useLanguage();
  const tr = (en: string, th: string) => text({ en, th });
  const categoryLabel = (category: Notification["category"]) => ({
    Learning: tr("Learning", "การเรียนรู้"),
    Missions: tr("Missions", "ภารกิจ"),
    Rewards: tr("Rewards", "รางวัล"),
    Badges: tr("Badges", "เหรียญตรา"),
    Assessment: tr("Assessment", "การประเมิน"),
    IDP: tr("IDP", "IDP"),
  })[category];
  const notificationTitle = (n: Notification) => n.title;
  const notificationMessage = (n: Notification) => n.message;
  const [filter, setFilter] = useState("All");
  const loaded = true;
  const readIds = notifications.filter((n) => n.read).map((n) => n.id);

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

        <form action={markAllRead}>
          <button
            type="submit"
            className="mark-all-button"
            disabled={!loaded || unreadCount === 0}
          >
            ✓ {tr("Mark All as Read", "ทำเครื่องหมายว่าอ่านแล้วทั้งหมด")}
          </button>
        </form>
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
            <option value="Assessment">{tr("Assessment", "การประเมิน")}</option>
            <option value="IDP">{tr("IDP", "IDP")}</option>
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
                      <form action={openNotification}>
                        <input type="hidden" name="id" value={notification.id} />
                        <button type="submit" className="view-link">
                          {tr("View Details", "ดูรายละเอียด")} →
                        </button>
                      </form>

                      {!isRead && (
                        <form action={markNotificationRead}>
                          <input type="hidden" name="id" value={notification.id} />
                          <button type="submit">
                            {tr("Mark as Read", "ทำเครื่องหมายว่าอ่านแล้ว")}
                          </button>
                        </form>
                      )}
                    </div>
                  </div>
                </article>
              );
            })
          )}
        </div>
      </section>

      <style jsx global>{`
        .notifications-page {
          padding: 32px;
          background: #f4f7fb;
          min-height: 100vh;
          color: #111827;
        }

        .notifications-page .page-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 20px;
          margin-bottom: 28px;
        }

        .notifications-page h1 {
          font-size: 30px;
          margin: 0 0 10px;
          font-weight: 750;
        }

        .notifications-page h2 {
          font-size: 22px;
          margin: 0 0 8px;
        }

        .notifications-page .page-header p,
        .notifications-page .section-header p {
          color: #64748b;
          margin: 0;
        }

        .notifications-page .mark-all-button {
          background: #0666ff;
          color: white;
          border: none;
          border-radius: 10px;
          padding: 14px 20px;
          font-size: 14px;
          font-weight: 700;
          cursor: pointer;
        }

        .notifications-page .mark-all-button:disabled {
          background: #cbd5e1;
          cursor: not-allowed;
        }

        .notifications-page .stats-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 18px;
          margin-bottom: 32px;
        }

        .notifications-page .stat-card {
          background: white;
          border: 1px solid #e2e8f0;
          border-radius: 14px;
          padding: 24px;
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .notifications-page .stat-card span,
        .notifications-page .stat-card small {
          color: #64748b;
          font-size: 13px;
        }

        .notifications-page .stat-card strong {
          font-size: 30px;
          color: #111827;
        }

        .notifications-page .stat-card strong.blue {
          color: #0666ff;
        }

        .notifications-page .stat-card strong.green {
          color: #059669;
        }

        .notifications-page .notification-section {
          margin-top: 12px;
        }

        .notifications-page .section-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 20px;
          margin-bottom: 18px;
        }

        .notifications-page select {
          border: 1px solid #e2e8f0;
          background: white;
          border-radius: 10px;
          padding: 13px 16px;
          min-width: 190px;
          font-size: 14px;
          color: #111827;
        }

        .notifications-page .notification-list {
          display: flex;
          flex-direction: column;
          gap: 14px;
        }

        .notifications-page .notification-item {
          display: flex;
          gap: 18px;
          padding: 24px;
          background: white;
          border: 1px solid #e2e8f0;
          border-radius: 14px;
        }

        .notifications-page .notification-item.unread {
          background: #f8fbff;
          border-color: #bfdbfe;
        }

        .notifications-page .notification-icon {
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

        .notifications-page .notification-content {
          flex: 1;
          min-width: 0;
        }

        .notifications-page .notification-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 12px;
        }

        .notifications-page .notification-top h3 {
          margin: 0;
          font-size: 17px;
          font-weight: 750;
        }

        .notifications-page .unread-dot {
          width: 9px;
          height: 9px;
          min-width: 9px;
          border-radius: 50%;
          background: #0666ff;
        }

        .notifications-page .notification-content > p {
          color: #64748b;
          margin: 10px 0 14px;
          line-height: 1.6;
        }

        .notifications-page .notification-meta {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 12px;
          color: #94a3b8;
          font-size: 12px;
          margin-bottom: 18px;
        }

        .notifications-page .category {
          background: #eaf2ff;
          color: #0666ff;
          padding: 6px 10px;
          border-radius: 7px;
          font-weight: 700;
        }

        .notifications-page .notification-actions {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 20px;
        }

        .notifications-page .notification-actions button {
          background: transparent;
          color: #64748b;
          border: none;
          padding: 0;
          font-size: 13px;
          cursor: pointer;
        }

        .notifications-page .notification-actions button:hover {
          color: #0666ff;
        }

        .notifications-page .empty-state {
          padding: 65px 24px;
          text-align: center;
          background: white;
          border: 1px solid #e2e8f0;
          border-radius: 14px;
          color: #64748b;
        }

        .notifications-page .empty-icon {
          font-size: 44px;
          margin-bottom: 15px;
        }

        .notifications-page .empty-state h3 {
          color: #111827;
          margin-bottom: 8px;
        }

        @media (max-width: 900px) {
          .notifications-page .stats-grid {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 600px) {
          .notifications-page {
            padding: 18px;
          }

          .notifications-page .page-header,
          .notifications-page .section-header {
            flex-direction: column;
            align-items: stretch;
          }

          .notifications-page .notification-item {
            padding: 18px;
            gap: 12px;
          }

          .notifications-page .notification-icon {
            width: 44px;
            height: 44px;
            min-width: 44px;
            font-size: 22px;
          }
        }
      `}</style>

      <style jsx global>{`
        .notifications-page .notification-actions a,
        .notifications-page .notification-actions button.view-link {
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