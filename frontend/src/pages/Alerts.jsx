import { useState } from "react";
import { useNavigate } from "react-router-dom";
import AlertCard from "../components/AlertCard";

function Alerts() {
const navigate = useNavigate();
const [activeFilter, setActiveFilter] = useState("All");

const alerts = [
{
id: 1,
type: "Flood",
location: "Zone A",
severity: "High",
time: "10 minutes ago",
icon: "🌊",
message:
"Water level has increased significantly. Residents are advised to move to a safe location.",
},
{
id: 2,
type: "Fire",
location: "Zone B",
severity: "Critical",
time: "25 minutes ago",
icon: "🔥",
message:
"Smoke and temperature sensors detected unusual activity. Emergency response has been notified.",
},
{
id: 3,
type: "Earthquake",
location: "Zone C",
severity: "Medium",
time: "1 hour ago",
icon: "🌍",
message:
"Seismic activity detected. Please remain alert and follow emergency safety instructions.",
},
{
id: 4,
type: "Gas Leak",
location: "Zone D",
severity: "Low",
time: "2 hours ago",
icon: "☣️",
message:
"Gas concentration is slightly above the normal level. Monitoring is currently active.",
},
];

const filters = ["All", "Critical", "High", "Medium", "Low"];

const filteredAlerts =
activeFilter === "All"
? alerts
: alerts.filter(
(alert) => alert.severity === activeFilter
);

return ( <div className="alerts-page"> <section className="alerts-header"> <div> <p className="page-label">EMERGENCY CENTER</p>


      <h1>Disaster Alerts</h1>

      <p>
        Monitor disaster alerts, review emergency information,
        and stay informed about potential dangers.
      </p>
    </div>

    <div className="alert-summary">
      <span className="alert-summary-number">
        {alerts.length}
      </span>

      <span>Total Alerts</span>
    </div>
  </section>

  <section className="alert-controls">
    {filters.map((filter) => {
      const count =
        filter === "All"
          ? alerts.length
          : alerts.filter(
              (alert) => alert.severity === filter
            ).length;

      return (
        <button
          key={filter}
          type="button"
          className={`filter-btn ${
            activeFilter === filter ? "active" : ""
          }`}
          onClick={() => setActiveFilter(filter)}
          aria-pressed={activeFilter === filter}
        >
          {filter === "All" ? "All Alerts" : filter}
          <span className="filter-count">{count}</span>
        </button>
      );
    })}
  </section>

  <section className="alerts-container">
    {filteredAlerts.length > 0 ? (
      filteredAlerts.map((alert) => (
        <AlertCard
          key={alert.id}
          type={alert.type}
          location={alert.location}
          severity={alert.severity}
          time={alert.time}
          description={alert.message}
          icon={alert.icon}
          onClick={() => navigate(`/alerts/${alert.id}`)}
        />
      ))
    ) : (
      <div className="alerts-empty">
        <span>🔍</span>
        <h3>No alerts found</h3>
        <p>There are no alerts in this category.</p>
      </div>
    )}
  </section>
   
   <p className="alerts-demo-note">
      Note: These are sample alerts for frontend demonstration.
    </p>
</div>


);
}

export default Alerts;
