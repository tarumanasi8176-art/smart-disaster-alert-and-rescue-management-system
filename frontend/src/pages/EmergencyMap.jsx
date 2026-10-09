import { useState } from "react";

const initialIncidents = [
{
id: 1,
type: "Flood Alert",
location: "Zone A - Riverside",
severity: "Critical",
status: "Rescue Required",
icon: "🌊",
x: 28,
y: 30,
},
{
id: 2,
type: "Fire Alert",
location: "Zone B - Industrial Area",
severity: "High",
status: "Team Dispatched",
icon: "🔥",
x: 70,
y: 40,
},
{
id: 3,
type: "Earthquake Alert",
location: "Zone C - City Center",
severity: "Medium",
status: "Monitoring",
icon: "🌍",
x: 48,
y: 70,
},
];

const rescueTeams = [
{ id: 1, name: "Rescue Team Alpha", location: "Zone A", status: "Available" },
{ id: 2, name: "Rescue Team Bravo", location: "Zone B", status: "On Mission" },
{ id: 3, name: "Medical Team Charlie", location: "Zone C", status: "Available" },
];

function EmergencyMap() {
const [filter, setFilter] = useState("All");
const [selectedIncident, setSelectedIncident] = useState(null);
const [showTeams, setShowTeams] = useState(true);

const incidents =
filter === "All"
? initialIncidents
: initialIncidents.filter(
(incident) => incident.severity === filter
);

return ( <div className="emergency-map-page"> <div className="map-page-header"> <div> <span className="map-eyebrow">SMARTRESCUE / OPERATIONS</span> <h1>Emergency Map</h1> <p>Monitor reported incidents and rescue team locations.</p> </div>

```
    <span className="map-live-status">
      <span className="map-live-dot" />
      Demo Data
    </span>
  </div>

  <div className="map-summary-grid">
    <div className="map-summary-card">
      <span>🚨</span>
      <div>
        <p>Active Incidents</p>
        <h2>{initialIncidents.length}</h2>
      </div>
    </div>

    <div className="map-summary-card">
      <span>🔴</span>
      <div>
        <p>Critical Alerts</p>
        <h2>
          {initialIncidents.filter(
            (incident) => incident.severity === "Critical"
          ).length}
        </h2>
      </div>
    </div>

    <div className="map-summary-card">
      <span>🚑</span>
      <div>
        <p>Rescue Teams</p>
        <h2>{rescueTeams.length}</h2>
      </div>
    </div>

    <div className="map-summary-card">
      <span>📍</span>
      <div>
        <p>Affected Zones</p>
        <h2>{initialIncidents.length}</h2>
      </div>
    </div>
  </div>

  <div className="map-controls">
    <div>
      <label htmlFor="incident-filter">Filter incidents</label>
      <select
        id="incident-filter"
        value={filter}
        onChange={(event) => {
          setFilter(event.target.value);
          setSelectedIncident(null);
        }}
      >
        <option value="All">All Severities</option>
        <option value="Critical">Critical</option>
        <option value="High">High</option>
        <option value="Medium">Medium</option>
      </select>
    </div>

    <label className="map-team-toggle">
      <input
        type="checkbox"
        checked={showTeams}
        onChange={(event) => setShowTeams(event.target.checked)}
      />
      Show rescue teams
    </label>
  </div>

  <div className="map-content-grid">
    <section className="map-visual-panel">
      <div className="map-panel-heading">
        <h2>Incident Location Overview</h2>
        <span>Illustrative map</span>
      </div>

      <div className="map-canvas">
        <div className="map-waterway" />
        <div className="map-road map-road-one" />
        <div className="map-road map-road-two" />
        <div className="map-road map-road-three" />
        <div className="map-road map-road-four" />

        <span className="map-zone-label zone-a">ZONE A</span>
        <span className="map-zone-label zone-b">ZONE B</span>
        <span className="map-zone-label zone-c">ZONE C</span>

        {incidents.map((incident) => (
          <button
            key={incident.id}
            type="button"
            className={`map-marker severity-${incident.severity.toLowerCase()} ${
              selectedIncident?.id === incident.id ? "selected" : ""
            }`}
            style={{ left: `${incident.x}%`, top: `${incident.y}%` }}
            onClick={() => setSelectedIncident(incident)}
            title={incident.type}
            aria-label={`Select ${incident.type}`}
          >
            {incident.icon}
          </button>
        ))}

        {showTeams &&
          rescueTeams.map((team, index) => (
            <div
              key={team.id}
              className="map-team-marker"
              style={{
                left: `${18 + index * 29}%`,
                top: `${83 - (index % 2) * 17}%`,
              }}
              title={team.name}
            >
              🚑
            </div>
          ))}

        <div className="map-north-indicator">↑ N</div>
        <div className="map-legend">
          <strong>Legend</strong>
          <span><i className="legend-dot critical-dot" /> Critical</span>
          <span><i className="legend-dot high-dot" /> High</span>
          <span><i className="legend-dot medium-dot" /> Medium</span>
          {showTeams && <span>🚑 Rescue team</span>}
        </div>
      </div>

      <p className="map-demo-note">
        This is a sample visualization, not a live geographical map.
        Incident coordinates and team positions are illustrative.
      </p>
    </section>

    <section className="map-incident-panel">
      <div className="map-panel-heading">
        <h2>Incident List</h2>
        <span>{incidents.length} shown</span>
      </div>

      {incidents.length === 0 ? (
        <p>No incidents match this filter.</p>
      ) : (
        <div className="map-incident-list">
          {incidents.map((incident) => (
            <button
              type="button"
              key={incident.id}
              className={`map-incident-item ${
                selectedIncident?.id === incident.id ? "active" : ""
              }`}
              onClick={() => setSelectedIncident(incident)}
            >
              <span className="map-incident-icon">{incident.icon}</span>
              <span className="map-incident-text">
                <strong>{incident.type}</strong>
                <small>{incident.location}</small>
                <small>{incident.status}</small>
              </span>
              <span
                className={`map-severity-badge ${incident.severity.toLowerCase()}`}
              >
                {incident.severity}
              </span>
            </button>
          ))}
        </div>
      )}

      {selectedIncident && (
        <div className="map-selected-details">
          <h3>Selected Incident</h3>
          <p><strong>Type:</strong> {selectedIncident.type}</p>
          <p><strong>Location:</strong> {selectedIncident.location}</p>
          <p><strong>Severity:</strong> {selectedIncident.severity}</p>
          <p><strong>Status:</strong> {selectedIncident.status}</p>
          <button
            type="button"
            onClick={() => setSelectedIncident(null)}
          >
            Close Details
          </button>
        </div>
      )}
    </section>
  </div>

  <section className="map-teams-section">
    <div className="map-panel-heading">
      <h2>Rescue Team Status</h2>
      <span>{rescueTeams.length} teams</span>
    </div>

    <div className="map-teams-grid">
      {rescueTeams.map((team) => (
        <div className="map-team-card" key={team.id}>
          <span className="map-team-card-icon">🚑</span>
          <div>
            <strong>{team.name}</strong>
            <p>{team.location}</p>
            <span
              className={`team-status ${
                team.status === "Available" ? "available" : "on-mission"
              }`}
            >
              {team.status}
            </span>
          </div>
        </div>
      ))}
    </div>
  </section>
</div>


);
}

export default EmergencyMap;
