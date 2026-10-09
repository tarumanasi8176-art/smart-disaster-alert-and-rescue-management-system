import { useState } from "react";
import { Link } from "react-router-dom";

function ManageRescueTeams() {
  const [teams, setTeams] = useState([
    {
      id: 1,
      name: "Team Alpha",
      leader: "Rajesh Kumar",
      members: 6,
      location: "Zone A",
      status: "Deployed",
      availability: "Busy",
    },
    {
      id: 2,
      name: "Team Bravo",
      leader: "Amit Sharma",
      members: 5,
      location: "Zone B",
      status: "En Route",
      availability: "Busy",
    },
    {
      id: 3,
      name: "Team Charlie",
      leader: "Vikas Patil",
      members: 7,
      location: "Zone D",
      status: "Available",
      availability: "Available",
    },
    {
      id: 4,
      name: "Team Delta",
      leader: "Suresh More",
      members: 5,
      location: "Zone C",
      status: "Available",
      availability: "Available",
    },
    {
      id: 5,
      name: "Team Echo",
      leader: "Rohan Desai",
      members: 8,
      location: "Central Station",
      status: "Standby",
      availability: "Available",
    },
  ]);

  const [searchTerm, setSearchTerm] = useState("");

  const handleToggleAvailability = (id) => {
    setTeams(
      teams.map((team) =>
        team.id === id
          ? {
              ...team,
              availability:
                team.availability === "Available"
                  ? "Busy"
                  : "Available",
            }
          : team
      )
    );
  };

  const handleDeploy = (id) => {
    setTeams(
      teams.map((team) =>
        team.id === id
          ? {
              ...team,
              status: "Deployed",
              availability: "Busy",
            }
          : team
      )
    );

    alert("Rescue team deployed successfully!");
  };

  const filteredTeams = teams.filter((team) =>
    `${team.name} ${team.leader} ${team.location} ${team.status}`
      .toLowerCase()
      .includes(searchTerm.toLowerCase())
  );

  return (
    <div className="manage-teams-page">

      {/* Header */}
      <section className="manage-teams-header">
        <div>
          <p className="page-label">ADMINISTRATION</p>
          <h1>Manage Rescue Teams</h1>
          <p>
            Monitor rescue teams, team availability,
            deployment status, and current locations.
          </p>
        </div>

        <Link
          to="/admin"
          className="back-admin-btn"
        >
          ← Back to Admin
        </Link>
      </section>

      {/* Statistics */}
      <section className="team-management-stats">

        <div className="team-management-card">
          <div className="team-management-icon">
            🚑
          </div>
          <div>
            <span>{teams.length}</span>
            <p>Total Teams</p>
          </div>
        </div>

        <div className="team-management-card">
          <div className="team-management-icon">
            ✅
          </div>
          <div>
            <span>
              {teams.filter(
                (team) =>
                  team.availability === "Available"
              ).length}
            </span>
            <p>Available Teams</p>
          </div>
        </div>

        <div className="team-management-card">
          <div className="team-management-icon">
            🚨
          </div>
          <div>
            <span>
              {teams.filter(
                (team) =>
                  team.availability === "Busy"
              ).length}
            </span>
            <p>Deployed Teams</p>
          </div>
        </div>

        <div className="team-management-card">
          <div className="team-management-icon">
            👥
          </div>
          <div>
            <span>
              {teams.reduce(
                (total, team) =>
                  total + team.members,
                0
              )}
            </span>
            <p>Total Members</p>
          </div>
        </div>

      </section>

      {/* Team Management */}
      <section className="teams-management-section">

        <div className="teams-section-header">

          <div>
            <p className="page-label">
              RESCUE OPERATIONS
            </p>
            <h2>Rescue Teams</h2>
          </div>

          <div className="team-search">
            🔍
            <input
              type="text"
              placeholder="Search teams..."
              value={searchTerm}
              onChange={(e) =>
                setSearchTerm(e.target.value)
              }
            />
          </div>

        </div>

        <div className="rescue-teams-grid">

          {filteredTeams.length > 0 ? (
            filteredTeams.map((team) => (

              <div
                className="admin-team-card"
                key={team.id}
              >

                <div className="admin-team-card-header">

                  <div className="admin-team-icon">
                    🚑
                  </div>

                  <span
                    className={`team-availability ${team.availability.toLowerCase()}`}
                  >
                    <span className="status-dot-small"></span>
                    {team.availability}
                  </span>

                </div>

                <h3>{team.name}</h3>

                <div className="team-details">

                  <div>
                    <span>👤 Team Leader</span>
                    <strong>{team.leader}</strong>
                  </div>

                  <div>
                    <span>👥 Members</span>
                    <strong>{team.members} Members</strong>
                  </div>

                  <div>
                    <span>📍 Current Location</span>
                    <strong>{team.location}</strong>
                  </div>

                  <div>
                    <span>📊 Status</span>
                    <strong>{team.status}</strong>
                  </div>

                </div>

                <div className="team-card-actions">

                  <button
                    className="team-toggle-btn"
                    onClick={() =>
                      handleToggleAvailability(team.id)
                    }
                  >
                    {team.availability === "Available"
                      ? "Set Busy"
                      : "Set Available"}
                  </button>

                  <button
                    className="team-deploy-btn"
                    onClick={() =>
                      handleDeploy(team.id)
                    }
                  >
                    🚑 Deploy Team
                  </button>

                </div>

              </div>

            ))
          ) : (

            <div className="no-teams-found">
              <span>🔍</span>
              <h3>No Rescue Teams Found</h3>
              <p>
                Try searching with a different
                team name or location.
              </p>
            </div>

          )}

        </div>

      </section>

    </div>
  );
}

export default ManageRescueTeams;