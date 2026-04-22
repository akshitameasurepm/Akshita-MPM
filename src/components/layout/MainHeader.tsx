import { useEffect, useRef, useState } from "react";
import "../../styles/css/topbar.css";

import help from "../../images/Help.svg";
import mpm from "../../images/MeasurePM_Logo_3.png";
import notifications from "../../images/notifications-icon.svg";
import support from "../../images/call-icon.svg";

/* ── Types ───────────────────────────────────────── */

type NotificationItem = {
  id: number;
  type: string;
  title: string;
  message: string;
  time: string;
  unread: boolean;
};

/* ── Mock Data ───────────────────────────────────── */

const notificationsData: NotificationItem[] = [
  {
    id: 1,
    type: "Auth",
    title: "Success Criteria Detection for Allison, Abigail",
    message:
      "Greater than or equal to 100% occurrence across 1 commits...",
    time: "2m ago",
    unread: true,
  },
  {
    id: 2,
    type: "Auth",
    title: "Success Criteria Detection for Allison, Abigail",
    message:
      "Greater than or equal to 100% occurrence across 2 commits...",
    time: "5m ago",
    unread: true,
  },
  {
    id: 3,
    type: "Auth",
    title: "Success Criteria Detection for Allison, Abigail",
    message:
      "Greater than or equal to 90% occurrence across providers...",
    time: "1h ago",
    unread: false,
  },
];

/* ── Component ───────────────────────────────────── */

export default function MainHeader() {
  const [dateTime, setDateTime] = useState<string>("");
  const [notifList, setNotifList] =
    useState<NotificationItem[]>(notificationsData);

  const [notifOpen, setNotifOpen] = useState<boolean>(false);
  const [userMenuOpen, setUserMenuOpen] = useState<boolean>(false);

  const notifRef = useRef<HTMLDivElement | null>(null);
  const userMenuRef = useRef<HTMLDivElement | null>(null);

  /* ── Date Time ─────────────────────────────────── */

  useEffect(() => {
    const update = () => {
      const now = new Date();
      setDateTime(
        now.toLocaleString("en-IN", {
          weekday: "long",
          month: "long",
          day: "numeric",
          hour: "numeric",
          minute: "2-digit",
          hour12: true,
        })
      );
    };

    update();
    const id = setInterval(update, 60000);
    return () => clearInterval(id);
  }, []);

  /* ── Outside Click ─────────────────────────────── */

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      const target = e.target as Node;

      if (notifRef.current && !notifRef.current.contains(target)) {
        setNotifOpen(false);
      }

      if (userMenuRef.current && !userMenuRef.current.contains(target)) {
        setUserMenuOpen(false);
      }
    };

    document.addEventListener("click", handler);
    return () => document.removeEventListener("click", handler);
  }, []);

  /* ── Derived ───────────────────────────────────── */

  const hour = new Date().getHours();
  const icon = hour >= 6 && hour < 18 ? "☀️" : "🌙";

  const unreadCount = notifList.filter((n) => n.unread).length;

  const unread = notifList.filter((n) => n.unread);
  const read = notifList.filter((n) => !n.unread);

  /* ── Handlers ─────────────────────────────────── */

  const markAllRead = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    setNotifList((prev) => prev.map((n) => ({ ...n, unread: false })));
  };

  const markOneRead = (id: number) => {
    setNotifList((prev) =>
      prev.map((n) => (n.id === id ? { ...n, unread: false } : n))
    );
  };

  const toggleNotif = (e: React.MouseEvent<HTMLDivElement>) => {
    e.stopPropagation();
    setUserMenuOpen(false);
    setNotifOpen((prev) => !prev);
  };

  const toggleUserMenu = (e: React.MouseEvent<HTMLDivElement>) => {
    e.stopPropagation();
    setNotifOpen(false);
    setUserMenuOpen((prev) => !prev);
  };

  const handleHelp = () => {
    window.open(
      "https://measurepm.freshdesk.com/support/solutions",
      "_blank",
      "noopener,noreferrer"
    );
  };

  const handleChangePassword = () => {
    window.location.href = "/pages/changePassword.html";
  };

  /* ── Notification Item ─────────────────────────── */

  const NotifItem = ({ item }: { item: NotificationItem }) => (
    <div
      className={`notification-item ${
        item.unread ? "unread" : "read"
      }`}
      onClick={() => markOneRead(item.id)}
    >
      <span className={`notif-dot ${item.unread ? "" : "read"}`} />
      <div className="notif-content">
        <div className="notification-title">{item.title}</div>
        <div className="notification-message">{item.message}</div>
        <div className="notification-time">{item.time}</div>
      </div>
    </div>
  );

  /* ── Render ───────────────────────────────────── */

  return (
    <div className="top-header">
      {/* LEFT MENU ICON */}
      <div className="menu-box">
        <div className="menu-icon">
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>

      {/* LEFT */}
      <div className="page-header_left">
        <img src={mpm} alt="Logo" className="logo" />
        <div className="vertical-line"></div>
      </div>

      {/* RIGHT */}
      <div className="page-header_right">
        {/* Help */}
        <img
          src={help}
          alt="Help"
          className="icon"
          onClick={handleHelp}
          style={{ cursor: "pointer" }}
        />

        {/* Support */}
        <img src={support} alt="Support" className="icon" />

        {/* Notifications */}
        <div className="notification-wrapper" ref={notifRef}>
          <div className="notif-icon-wrap" onClick={toggleNotif}>
            <img src={notifications} alt="Notifications" className="icon" />
            {unreadCount > 0 && (
              <span className="notif-badge">{unreadCount}</span>
            )}
          </div>

          {notifOpen && (
            <div
              className="notification-dropdown show"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="notification-header">
                <h4>Notifications</h4>
                <button onClick={markAllRead}>✓ Mark all read</button>
              </div>

              <div className="notification-list">
                {unread.map((item) => (
                  <NotifItem key={item.id} item={item} />
                ))}
                {read.map((item) => (
                  <NotifItem key={item.id} item={item} />
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Date */}
        <div className="date-time">
          {dateTime} <span>{icon}</span>
        </div>

        {/* User Menu */}
        <div className="user-menu" ref={userMenuRef}>
          <span className="user-menu-name">PM, Measure</span>

          <div className="user-avatar" onClick={toggleUserMenu}>
            PM
          </div>

          {userMenuOpen && (
            <div
              className="user-dropdown show"
              onClick={(e) => e.stopPropagation()}
            >
              <div onClick={handleChangePassword}>
                Change Password
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}