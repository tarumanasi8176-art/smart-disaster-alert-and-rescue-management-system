
import { useState } from "react";
import { Link } from "react-router-dom";

const initialTeams = [
  {
    id: 1,
    name: "Rescue Team Alpha",
    leader: "Amit Sharma",
    members: 6,
    location: "Zone A - Riverside",
    incident: "Flood Alert",
    status: "Available",
    phone: "Not provided",
  },
  {
    id: 2,
    name: "Rescue Team Bravo",
    leader: "Priya Patil",
    members: 5,
    location: "Zone B - Industrial Area",
    incident: "Fire Alert",
    status: "On Mission",
    phone: "Not provided",
  },
  {
    id: 3,
    name: "Medical Team Charlie",
    leader: "Rahul Verma",
    members: 4,
    location: "Zone C - City Center",
    incident: "Medical Assistance",
    status: "Available",
    phone: "Not provided",
  },
  {
    id: 4,
    name: "Rescue Team Delta",
    leader: "Sneha Joshi",
    members: 7,
    location: "Zone D - Hill Area",
    incident: "None",
    status: "Offline",
    phone: "Not provided",
  },
];

function Rescue() {
  const [teams, setTeams] = useState(initialTeams);
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");

  const filteredTeams = teams.filter((team) => {
    const matchesStatus = filter === "All" || team.status === filter;
    const query = search.toLowerCase();

    const matchesSearch =
      team.name.toLowerCase().includes(query) ||
      team.location.toLowerCase().includes(query) ||
      team.leader.toLowerCase().includes(query);

    return matchesStatus && matchesSearch;
  });

  function changeStatus(id, status) {
    setTeams((currentTeams) =>
      currentTeams.map((team) =>
        team.id === id ? { ...team, status } : team
      )
    );
  }

  const availableCount = teams.filter(
    (team) => team.status === "Available"
  ).length;

  const missionCount = teams.filter(
    (team) => team.status === "On Mission"
  ).length;

  const offlineCount = teams.filter(
    (team) => team.status === "Offline"
  ).length;

  return (
    <div className="rescue-page">
      <div className="rescue-page-header">
        <div className="rescue-header-content">
          <span className="rescue-eyebrow">
            SMARTRESCUE / OPERATIONS
          </span>
          <h1>Rescue Management</h1>
          <p>
            View rescue teams, their assignments, and availability.
          </p>
        </div>

        <Link
          to="/emergency-request"
          className="rescue-request-button"
        >
          + Emergency Request
        </Link>
      </div>

      <div className="rescue-summary-grid">
        <div className="rescue-summary-card">
          <span className="rescue-summary-icon">🚑</span>
          <div>
            <p>Total Teams</p>
            <h2>{teams.length}</h2>
          </div>
        </div>

        <div className="rescue-summary-card">
          <span className="rescue-summary-icon">✅</span>
          <div>
            <p>Available</p>
            <h2>{availableCount}</h2>
          </div>
        </div>

        <div className="rescue-summary-card">
          <span className="rescue-summary-icon">🛟</span>
          <div>
            <p>On Mission</p>
            <h2>{missionCount}</h2>
          </div>
        </div>

        <div className="rescue-summary-card">
          <span className="rescue-summary-icon">⚪</span>
          <div>
            <p>Offline</p>
            <h2>{offlineCount}</h2>
          </div>
        </div>
      </div>

      <section className="rescue-teams-panel">
        <div className="rescue-panel-header">
          <div>
            <h2>Rescue Teams</h2>
            <p>Search teams and update their demo status.</p>
          </div>
        </div>

        <div className="rescue-toolbar">
          <input
            type="search"
            aria-label="Search rescue teams"
            placeholder="Search by team, leader, or location..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />

          <select
            aria-label="Filter by team status"
            value={filter}
            onChange={(event) => setFilter(event.target.value)}
          >
            <option value="All">All Statuses</option>
            <option value="Available">Available</option>
            <option value="On Mission">On Mission</option>
            <option value="Offline">Offline</option>
          </select>
        </div>

        <div className="rescue-team-list">
          {filteredTeams.map((team) => (
            <article className="rescue-team-card" key={team.id}>
              <div className="rescue-team-main">
                <div className="rescue-team-avatar">🚑</div>

                <div className="rescue-team-info">
                  <h3>{team.name}</h3>
                  <p>Team Leader: {team.leader}</p>
                  <p>📍 {team.location}</p>
                </div>

                <span
                  className={`rescue-status ${
                    team.status === "Available"
                      ? "status-available"
                      : team.status === "On Mission"
                        ? "status-mission"
                        : "status-offline"
                  }`}
                >
                  {team.status}
                </span>
              </div>

              <div className="rescue-team-details">
                <div>
                  <span>Team Members</span>
                  <strong>{team.members}</strong>
                </div>

                <div>
                  <span>Assignment</span>
                  <strong>{team.incident}</strong>
                </div>

                <div>
                  <span>Contact</span>
                  <strong>{team.phone}</strong>
                </div>
              </div>

              <div className="rescue-team-actions">
                <label htmlFor={`team-status-${team.id}`}>
                  Update demo status
                </label>

                <select
                  id={`team-status-${team.id}`}
                  value={team.status}
                  onChange={(event) =>
                    changeStatus(team.id, event.target.value)
                  }
                >
                  <option value="Available">Available</option>
                  <option value="On Mission">On Mission</option>
                  <option value="Offline">Offline</option>
                </select>
              </div>
            </article>
          ))}

          {filteredTeams.length === 0 && (
            <p className="rescue-empty-state">
              No rescue teams match your search or selected filter.
            </p>
          )}
        </div>

        <p className="rescue-demo-note">
          Demonstration data only. Team details and status changes are
          not connected to the backend.
        </p>
      </section>
    </div>
  );
}

export default Rescue;
