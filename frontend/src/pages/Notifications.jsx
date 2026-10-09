import { useState } from "react";

function Notifications() {
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      title: "Flood Alert",
      message:
        "Critical flood warning issued for Zone A - Riverside Area.",
      time: "10 minutes ago",
      type: "critical",
      read: false,
      icon: "🌊",
    },
    {
      id: 2,
      title: "Fire Emergency",
      message:
        "Fire emergency reported in Zone B - Industrial Area.",
      time: "25 minutes ago",
      type: "high",
      read: false,
      icon: "🔥",
    },
    {
      id: 3,
      title: "Rescue Team Assigned",
      message:
        "Rescue Team Alpha has been assigned to Flood Zone A.",
      time: "40 minutes ago",
      type: "rescue",
      read: false,
      icon: "🚑",
    },
    {
      id: 4,
      title: "Sensor Warning",
      message:
        "Smoke detection sensor reported an elevated reading.",
      time: "1 hour ago",
      type: "warning",
      read: true,
      icon: "⚠️",
    },
    {
      id: 5,
      title: "System Update",
      message:
        "Emergency monitoring system is operating normally.",
      time: "2 hours ago",
      type: "system",
      read: true,
      icon: "ℹ️",
    },
  ]);

  const unreadCount = notifications.filter(
    (notification) => !notification.read
  ).length;

  const markAsRead = (id) => {
    setNotifications((current) =>
      current.map((notification) =>
        notification.id === id
          ? { ...notification, read: true }
          : notification
      )
    );
  };

  const markAllAsRead = () => {
    setNotifications((current) =>
      current.map((notification) => ({
        ...notification,
        read: true,
      }))
    );
  };

  const deleteNotification = (id) => {
    setNotifications((current) =>
      current.filter(
        (notification) => notification.id !== id
      )
    );
  };

  return (
    <div className="notifications-page">

      {/* Header */}
      <section className="notifications-header">

        <div>
          <p className="page-label">SYSTEM UPDATES</p>

          <h1>Notifications</h1>

          <p>
            View emergency alerts, rescue updates, and
            important system notifications.
          </p>
        </div>

        <div className="notification-unread-count">
          <span>{unreadCount}</span>
          Unread Notifications
        </div>

      </section>

      {/* Summary */}
      <section className="notification-summary">

        <div className="notification-summary-card">
          <span className="summary-icon">🔔</span>

          <div>
            <strong>{notifications.length}</strong>
            <p>Total Notifications</p>
          </div>
        </div>

        <div className="notification-summary-card">
          <span className="summary-icon">📩</span>

          <div>
            <strong>{unreadCount}</strong>
            <p>Unread</p>
          </div>
        </div>

        <div className="notification-summary-card">
          <span className="summary-icon">🚨</span>

          <div>
            <strong>
              {
                notifications.filter(
                  (notification) =>
                    notification.type === "critical" ||
                    notification.type === "high"
                ).length
              }
            </strong>

            <p>Emergency Alerts</p>
          </div>
        </div>

      </section>

      {/* Actions */}
      <section className="notifications-actions">

        <h2>Recent Notifications</h2>

        {unreadCount > 0 && (
          <button
            className="mark-all-btn"
            onClick={markAllAsRead}
          >
            ✓ Mark All as Read
          </button>
        )}

      </section>

      {/* Notification List */}
      <section className="notification-list">

        {notifications.length === 0 ? (

          <div className="empty-notifications">
            <div>🔕</div>

            <h3>No Notifications</h3>

            <p>
              You don't have any notifications at the moment.
            </p>
          </div>

        ) : (

          notifications.map((notification) => (

            <div
              key={notification.id}
              className={`notification-card ${
                notification.read ? "read" : "unread"
              }`}
            >

              <div
                className={`notification-icon ${notification.type}`}
              >
                {notification.icon}
              </div>

              <div className="notification-content">

                <div className="notification-title-row">

                  <h3>{notification.title}</h3>

                  {!notification.read && (
                    <span className="new-notification-badge">
                      NEW
                    </span>
                  )}

                </div>

                <p>{notification.message}</p>

                <span className="notification-time">
                  🕒 {notification.time}
                </span>

              </div>

              <div className="notification-card-actions">

                {!notification.read && (
                  <button
                    className="read-notification-btn"
                    onClick={() =>
                      markAsRead(notification.id)
                    }
                  >
                    ✓ Read
                  </button>
                )}

                <button
                  className="delete-notification-btn"
                  onClick={() =>
                    deleteNotification(notification.id)
                  }
                >
                  🗑
                </button>

              </div>

            </div>

          ))

        )}

      </section>

    </div>
  );
}

export default Notifications;