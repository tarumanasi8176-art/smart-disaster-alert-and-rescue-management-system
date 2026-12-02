
import { NavLink } from "react-router-dom";

function Sidebar({ isOpen, onClose }) {
  const menuItems = [
    {
      label: "Dashboard",
      path: "/dashboard",
      icon: "📊",
    },
    {
      label: "Alerts",
      path: "/alerts",
      icon: "🚨",
    },
    {
      label: "Rescue",
      path: "/rescue",
      icon: "🚑",
    },
    {
      label: "Monitoring",
      path: "/monitoring",
      icon: "📡",
    },
    {
      label: "Emergency Map",
      path: "/emergency-map",
      icon: "🗺️",
    },
    {
      label: "Notifications",
      path: "/notifications",
      icon: "🔔",
    },
    {
      label: "Profile",
      path: "/profile",
      icon: "👤",
    },
  ];

  return (
    <>
      {isOpen && (
        <div
          className="sidebar-overlay"
          onClick={onClose}
        ></div>
      )}

      <aside className={`sidebar ${isOpen ? "sidebar-open" : ""}`}>
        <div className="sidebar-brand">
          <div className="sidebar-logo">🚨</div>

          <div>
            <h2>SmartRescue</h2>
            <span>Emergency Management</span>
          </div>

          <button
            type="button"
            className="sidebar-close-btn"
            onClick={onClose}
            aria-label="Close sidebar"
          >
            ✕
          </button>
        </div>

        <div className="sidebar-section">
          <p className="sidebar-section-title">MAIN MENU</p>

          <nav className="sidebar-nav">
            {menuItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={onClose}
                className={({ isActive }) =>
                  `sidebar-link ${isActive ? "active" : ""}`
                }
              >
                <span className="sidebar-link-icon">
                  {item.icon}
                </span>

                <span>{item.label}</span>
              </NavLink>
            ))}
          </nav>
        </div>

        <div className="sidebar-bottom">
          <NavLink
            to="/help"
            className="sidebar-help"
            onClick={onClose}
          >
            <span>❓</span>

            <div>
              <strong>Need Help?</strong>
              <small>Emergency assistance</small>
            </div>
          </NavLink>

          <div className="sidebar-status">
            <span className="sidebar-status-dot"></span>

            <div>
              <strong>System Online</strong>
              <small>All services operational</small>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;
