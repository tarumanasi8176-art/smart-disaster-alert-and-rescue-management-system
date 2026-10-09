import { Link } from "react-router-dom";

function Dashboard() {
  const recentAlerts = [
    {
      type: "Flood",
      location: "Zone A",
      severity: "Critical",
      time: "10 minutes ago",
      icon: "🌊",
    },
    {
      type: "Fire",
      location: "Zone B",
      severity: "High",
      time: "25 minutes ago",
      icon: "🔥",
    },
    {
      type: "Earthquake",
      location: "Zone C",
      severity: "Medium",
      time: "1 hour ago",
      icon: "🌍",
    },
  ];

  return (
    <div className="dashboard-page">

      {/* Dashboard Header */}
      <section className="dashboard-header">
        <div>
          <p className="page-label">SMARTRESCUE DASHBOARD</p>

          <h1>Emergency Dashboard</h1>

          <p>
            Monitor disaster alerts, request rescue assistance,
            and stay informed about emergency situations.
          </p>
        </div>

        <div className="dashboard-status">
          <span className="status-dot"></span>
          System Operational
        </div>
      </section>

      {/* Statistics */}
      <section className="dashboard-stats">

        <div className="dashboard-stat-card">
          <div className="dashboard-stat-icon">🚨</div>

          <div>
            <span>Active Alerts</span>
            <h2>4</h2>
            <small>Currently active</small>
          </div>
        </div>

        <div className="dashboard-stat-card">
          <div className="dashboard-stat-icon">⚠️</div>

          <div>
            <span>High Priority</span>
            <h2>2</h2>
            <small>Need attention</small>
          </div>
        </div>

        <div className="dashboard-stat-card">
          <div className="dashboard-stat-icon">🚑</div>

          <div>
            <span>Rescue Requests</span>
            <h2>3</h2>
            <small>Under processing</small>
          </div>
        </div>

        <div className="dashboard-stat-card">
          <div className="dashboard-stat-icon">📡</div>

          <div>
            <span>IoT Sensors</span>
            <h2>12</h2>
            <small>All connected</small>
          </div>
        </div>

      </section>

      {/* Main Dashboard Content */}
      <section className="dashboard-content">

        {/* Recent Alerts */}
        <div className="dashboard-panel">

          <div className="panel-header">
            <div>
              <p className="page-label">EMERGENCY CENTER</p>
              <h2>Recent Alerts</h2>
            </div>

            <Link to="/alerts" className="panel-link">
              View All
            </Link>
          </div>

          <div className="recent-alerts">

            {recentAlerts.map((alert, index) => (
              <div className="recent-alert" key={index}>

                <div className="recent-alert-icon">
                  {alert.icon}
                </div>

                <div className="recent-alert-info">
                  <h3>{alert.type}</h3>

                  <p>
                    📍 {alert.location}
                  </p>

                  <span>
                    🕒 {alert.time}
                  </span>
                </div>

                <span
                  className={`dashboard-severity ${alert.severity.toLowerCase()}`}
                >
                  {alert.severity}
                </span>

              </div>
            ))}

          </div>

        </div>

        {/* Quick Actions */}
        <div className="dashboard-panel">

          <div className="panel-header">
            <div>
              <p className="page-label">EMERGENCY SERVICES</p>
              <h2>Quick Actions</h2>
            </div>
          </div>

          <div className="quick-actions">

            <Link to="/rescue" className="quick-action">
              <span>🚑</span>

              <div>
                <h3>Request Rescue</h3>
                <p>Send an emergency rescue request.</p>
              </div>
            </Link>

            <Link to="/alerts" className="quick-action">
              <span>🚨</span>

              <div>
                <h3>View Alerts</h3>
                <p>Check current disaster alerts.</p>
              </div>
            </Link>

            <Link to="/monitoring" className="quick-action">
              <span>📡</span>

              <div>
                <h3>Sensor Monitoring</h3>
                <p>View live environmental sensors.</p>
              </div>
            </Link>

            <Link to="/profile" className="quick-action">
              <span>👤</span>

              <div>
                <h3>My Profile</h3>
                <p>Manage your account information.</p>
              </div>
            </Link>

          </div>

        </div>

      </section>

      {/* Emergency Information */}
      <section className="dashboard-info">

        <div className="emergency-info-card">

          <div className="emergency-info-icon">
            🆘
          </div>

          <div>
            <h2>Emergency Assistance</h2>

            <p>
              If you are currently in danger, use the rescue
              request option to notify the emergency response team.
            </p>
          </div>

          <Link to="/rescue" className="emergency-btn">
            Request Help
          </Link>

        </div>

      </section>

    </div>
  );
}

export default Dashboard;