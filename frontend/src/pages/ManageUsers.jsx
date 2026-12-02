
import { useState } from "react";
import { Link } from "react-router-dom";

const initialUsers = [
  {
    id: 1,
    name: "Rahul Sharma",
    email: "rahul@example.com",
    phone: "+91 98765 43210",
    role: "Citizen",
    status: "Active",
  },
  {
    id: 2,
    name: "Priya Patil",
    email: "priya@example.com",
    phone: "+91 98765 12345",
    role: "Citizen",
    status: "Active",
  },
  {
    id: 3,
    name: "Amit Kumar",
    email: "amit@example.com",
    phone: "+91 98765 67890",
    role: "Rescue Team",
    status: "Active",
  },
  {
    id: 4,
    name: "Sneha Joshi",
    email: "sneha@example.com",
    phone: "+91 98765 24680",
    role: "Citizen",
    status: "Inactive",
  },
  {
    id: 5,
    name: "Admin User",
    email: "admin@smartrescue.com",
    phone: "+91 98765 11111",
    role: "Admin",
    status: "Active",
  },
];

function getSavedUsers() {
  try {
    const saved = localStorage.getItem("smartRescueUsers");
    return saved ? JSON.parse(saved) : initialUsers;
  } catch {
    return initialUsers;
  }
}

function ManageUsers() {
  const [users, setUsers] = useState(getSavedUsers);
  const [searchTerm, setSearchTerm] = useState("");
  const [roleFilter, setRoleFilter] = useState("All");

  const updateUsers = (updatedUsers) => {
    setUsers(updatedUsers);

    try {
      localStorage.setItem(
        "smartRescueUsers",
        JSON.stringify(updatedUsers)
      );
    } catch {
      alert("Unable to save changes in this browser.");
    }
  };

  const handleToggleStatus = (id) => {
    const updatedUsers = users.map((user) =>
      user.id === id
        ? {
            ...user,
            status: user.status === "Active" ? "Inactive" : "Active",
          }
        : user
    );

    updateUsers(updatedUsers);
  };

  const handleDelete = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to remove this user?"
    );

    if (confirmed) {
      updateUsers(users.filter((user) => user.id !== id));
    }
  };

  const filteredUsers = users.filter((user) => {
    const matchesSearch =
      `${user.name} ${user.email} ${user.role}`
        .toLowerCase()
        .includes(searchTerm.toLowerCase());

    const matchesRole =
      roleFilter === "All" || user.role === roleFilter;

    return matchesSearch && matchesRole;
  });

  return (
    <div className="manage-users-page">
      <section className="manage-users-header">
        <div>
          <p className="page-label">ADMINISTRATION</p>
          <h1>Manage Users</h1>
          <p>
            View, manage, and monitor registered users
            in the SmartRescue system.
          </p>
        </div>

        <Link to="/admin" className="back-admin-btn">
          ← Back to Admin
        </Link>
      </section>

      <section className="user-management-stats">
        <div className="user-management-card">
          <div className="user-management-icon">👥</div>
          <div>
            <span>{users.length}</span>
            <p>Total Users</p>
          </div>
        </div>

        <div className="user-management-card">
          <div className="user-management-icon">✅</div>
          <div>
            <span>
              {users.filter((user) => user.status === "Active").length}
            </span>
            <p>Active Users</p>
          </div>
        </div>

        <div className="user-management-card">
          <div className="user-management-icon">👤</div>
          <div>
            <span>
              {users.filter((user) => user.role === "Citizen").length}
            </span>
            <p>Citizens</p>
          </div>
        </div>

        <div className="user-management-card">
          <div className="user-management-icon">🚑</div>
          <div>
            <span>
              {users.filter((user) => user.role === "Rescue Team").length}
            </span>
            <p>Rescue Team Members</p>
          </div>
        </div>
      </section>

      <section className="users-management-section">
        <div className="users-section-header">
          <div>
            <p className="page-label">USER DIRECTORY</p>
            <h2>Registered Users</h2>
          </div>

          <div className="user-search">
            🔍
            <input
              type="text"
              placeholder="Search users..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        <div className="users-filter">
          <label htmlFor="roleFilter">Filter by role:</label>
          <select
            id="roleFilter"
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value)}
          >
            <option value="All">All Users</option>
            <option value="Citizen">Citizens</option>
            <option value="Rescue Team">Rescue Team</option>
            <option value="Admin">Admins</option>
          </select>
        </div>

        <div className="users-table-container">
          <table className="users-table">
            <thead>
              <tr>
                <th>User</th>
                <th>Contact</th>
                <th>Role</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredUsers.length > 0 ? (
                filteredUsers.map((user) => (
                  <tr key={user.id}>
                    <td>
                      <div className="user-name-cell">
                        <div className="user-avatar">
                          {user.name.charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <strong>{user.name}</strong>
                          <small>User ID: #{user.id}</small>
                        </div>
                      </div>
                    </td>

                    <td>
                      <div className="user-contact">
                        <span>{user.email}</span>
                        <small>{user.phone}</small>
                      </div>
                    </td>

                    <td>
                      <span
                        className={`user-role-badge ${user.role
                          .toLowerCase()
                          .replace(" ", "-")}`}
                      >
                        {user.role}
                      </span>
                    </td>

                    <td>
                      <span
                        className={`user-status-badge ${user.status.toLowerCase()}`}
                      >
                        <span className="status-dot-small"></span>
                        {user.status}
                      </span>
                    </td>

                    <td>
                      <div className="user-actions">
                        <button
                          className="user-status-btn"
                          onClick={() => handleToggleStatus(user.id)}
                        >
                          {user.status === "Active" ? "Disable" : "Activate"}
                        </button>

                        <button
                          className="user-delete-btn"
                          onClick={() => handleDelete(user.id)}
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="no-users-found">
                    <div>
                      <span>🔍</span>
                      <h3>No Users Found</h3>
                      <p>
                        Try another search term or role filter.
                      </p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

export default ManageUsers;
