import { Link } from "react-router-dom";
function AdminDashboard() {
  const recentAlerts = [
    {
      type: "Flood",
      location: "Zone A",
      severity: "Critical",
      status: "Active",
      time: "10 minutes ago",
      icon: "🌊"
    },
    {
      type: "Fire",
      location: "Zone B",
      severity: "High",
      status: "Active",
      time: "25 minutes ago",
      icon: "🔥"
    },
    {
      type: "Gas Leak",
      location: "Zone D",
      severity: "Medium",
      status: "Monitoring",
      time: "40 minutes ago",
      icon: "☣️"
    }
  ];

  return (
    <div className="admin-page">

      {/* Header */}
      <section className="admin-header">
        <div>
          <p className="page-label">ADMINISTRATION</p>

          <h1>Admin Dashboard</h1>

          <p>
            Monitor system activity, emergency alerts, rescue
            operations, and connected IoT devices.
          </p>
        </div>

        <div className="admin-status">
          <span className="status-dot"></span>
          System Online
        </div>
      </section>

      {/* Statistics */}
      <section className="admin-stats">

        <div className="admin-stat-card">
          <div className="admin-stat-icon">👥</div>
          <div>
            <span>Registered Users</span>
            <h2>248</h2>
            <small>+12 this month</small>
          </div>
        </div>

        <div className="admin-stat-card">
          <div className="admin-stat-icon">🚨</div>
          <div>
            <span>Active Alerts</span>
            <h2>4</h2>
            <small>2 high priority</small>
          </div>
        </div>

        <div className="admin-stat-card">
          <div className="admin-stat-icon">🚑</div>
          <div>
            <span>Rescue Teams</span>
            <h2>8</h2>
            <small>3 currently deployed</small>
          </div>
        </div>

        <div className="admin-stat-card">
          <div className="admin-stat-icon">📡</div>
          <div>
            <span>IoT Sensors</span>
            <h2>32</h2>
            <small>30 online</small>
          </div>
        </div>

      </section>

      {/* Main Content */}
      <section className="admin-content">

        {/* Alert Management */}
        <div className="admin-panel">

          <div className="admin-panel-header">
            <div>
              <p className="page-label">EMERGENCY MONITORING</p>
              <h2>Recent Alerts</h2>
            </div>

            <Link to="/alerts" className="admin-view-btn">
              View All
            </Link>
          </div>

          <div className="admin-alert-list">

            {recentAlerts.map((alert, index) => (
              <div className="admin-alert-item" key={index}>

                <div className="admin-alert-icon">
                  {alert.icon}
                </div>

                <div className="admin-alert-info">
                  <h3>{alert.type}</h3>

                  <p>
                    📍 {alert.location}
                  </p>

                  <span>
                    🕒 {alert.time}
                  </span>
                </div>

                <div className="admin-alert-meta">

                  <span
                    className={`admin-severity ${alert.severity.toLowerCase()}`}
                  >
                    {alert.severity}
                  </span>

                  <span className="admin-alert-status">
                    {alert.status}
                  </span>

                </div>

              </div>
            ))}

          </div>

        </div>

        {/* System Overview */}
        <div className="admin-panel">

          <div className="admin-panel-header">
            <div>
              <p className="page-label">SYSTEM HEALTH</p>
              <h2>System Overview</h2>
            </div>
          </div>

          <div className="system-health-list">

            <div className="system-health-item">
              <div>
                <span>Backend Server</span>
                <small>API services</small>
              </div>

              <span className="health-status online">
                ● Online
              </span>
            </div>

            <div className="system-health-item">
              <div>
                <span>Database</span>
                <small>Data storage</small>
              </div>

              <span className="health-status online">
                ● Online
              </span>
            </div>

            <div className="system-health-item">
              <div>
                <span>IoT Network</span>
                <small>Sensor connection</small>
              </div>

              <span className="health-status online">
                ● Online
              </span>
            </div>

            <div className="system-health-item">
              <div>
                <span>Notification Service</span>
                <small>Emergency notifications</small>
              </div>

              <span className="health-status online">
                ● Online
              </span>
            </div>

          </div>

        </div>

      </section>

      {/* Admin Actions */}
      <section className="admin-actions-section">

        <div className="admin-panel-header">
          <div>
            <p className="page-label">MANAGEMENT</p>
            <h2>Quick Management</h2>
          </div>
        </div>

       <div className="admin-actions">

        <Link
          to="/admin/users"
          className="admin-action-card"
        >
          <span>👥</span>
          <h3>Manage Users</h3>
          <p>View and manage registered users.</p>
        </Link>

        <Link
          to="/admin/rescue-teams"
          className="admin-action-card"
        >
          <span>🚑</span>
          <h3>Manage Rescue Teams</h3>
          <p>Assign and monitor rescue teams.</p>
        </Link>

        <Link to="/admin/sensors" className="admin-action-card">
          <span>📡</span>
          <h3>Manage Sensors</h3>
          <p>Monitor connected IoT devices.</p>
        </Link>

        <Link to="/admin/notifications" className="admin-action-card">
          <span>🔔</span>
          <h3>Notifications</h3>
          <p>Manage emergency notifications.</p>
        </Link>

        <p className="demo-data-note">
          Note: Dashboard statistics and system status are sample
          frontend data. Live information will be available after
          backend integration.
        </p>


      </div>

      </section>

    </div>
  );
}

export default AdminDashboard;