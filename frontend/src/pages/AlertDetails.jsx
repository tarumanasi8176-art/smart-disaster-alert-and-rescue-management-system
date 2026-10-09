
import { Link, useParams } from "react-router-dom";

function AlertDetails() {
  const { id } = useParams();

  const alerts = [
    {
      id: "1",
      type: "Flood",
      location: "Zone A",
      severity: "High",
      time: "10 minutes ago",
      icon: "🌊",
      description:
        "Water levels have increased significantly. Residents should move to higher ground and avoid flooded roads.",
      action:
        "Move to a safe elevated location and follow instructions from emergency authorities.",
    },
    {
      id: "2",
      type: "Fire",
      location: "Zone B",
      severity: "Critical",
      time: "25 minutes ago",
      icon: "🔥",
      description:
        "Smoke and temperature sensors have detected unusual activity in the monitored area.",
      action:
        "Keep away from the affected area and contact local emergency services if necessary.",
    },
    {
      id: "3",
      type: "Earthquake",
      location: "Zone C",
      severity: "Medium",
      time: "1 hour ago",
      icon: "🌍",
      description:
        "Seismic activity has been detected. Stay alert and check your surroundings for hazards.",
      action:
        "Follow official safety guidance and move away from damaged structures.",
    },
    {
      id: "4",
      type: "Gas Leak",
      location: "Zone D",
      severity: "Low",
      time: "2 hours ago",
      icon: "☣️",
      description:
        "The sample gas sensor reading is slightly above its normal level. Monitoring is active.",
      action:
        "Avoid the suspected area. If you smell gas, leave immediately without operating electrical switches and contact emergency services from a safe location.",
    },
  ];

  const alert = alerts.find((item) => item.id === id);

  if (!alert) {
    return (
      <div className="alert-details-page">
        <h1>Alert Not Found</h1>
        <p>The requested alert could not be found.</p>
        <Link to="/alerts" className="details-back-button">
          Back to Alerts
        </Link>
      </div>
    );
  }

  return (
    <div className="alert-details-page">
      <Link to="/alerts" className="details-back-link">
        ← Back to Alerts
      </Link>

      <section className="alert-details-header">
        <div className="details-icon">{alert.icon}</div>
        <div>
          <p className="page-label">EMERGENCY CENTER / ALERT DETAILS</p>
          <h1>{alert.type} Alert</h1>
          <p>{alert.location} · Reported {alert.time}</p>
        </div>
        <span className={`details-severity ${alert.severity.toLowerCase()}`}>
          {alert.severity} Severity
        </span>
      </section>

      <div className="alert-details-grid">
        <section className="details-panel">
          <h2>Incident Information</h2>
          <div className="details-info-row">
            <span>Disaster Type</span>
            <strong>{alert.type}</strong>
          </div>
          <div className="details-info-row">
            <span>Location</span>
            <strong>{alert.location}</strong>
          </div>
          <div className="details-info-row">
            <span>Severity</span>
            <strong>{alert.severity}</strong>
          </div>
          <div className="details-info-row">
            <span>Reported</span>
            <strong>{alert.time}</strong>
          </div>
          <h3>Description</h3>
          <p>{alert.description}</p>
        </section>

        <section className="details-panel safety-panel">
          <h2>Recommended Safety Action</h2>
          <p>{alert.action}</p>
          <div className="safety-notice">
            These are sample demonstration alerts. Follow official emergency
            instructions and contact local emergency services when needed.
          </div>
          <Link to="/emergency-request" className="details-emergency-button">
            Request Emergency Assistance
          </Link>
        </section>
      </div>
    </div>
  );
}

export default AlertDetails;

