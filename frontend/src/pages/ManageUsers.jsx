import { useState } from "react";
import { Link } from "react-router-dom";

function ManageUsers() {
  const [users, setUsers] = useState([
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
  ]);

  const [searchTerm, setSearchTerm] = useState("");

  const handleToggleStatus = (id) => {
    setUsers(
      users.map((user) =>
        user.id === id
          ? {
              ...user,
              status:
                user.status === "Active"
                  ? "Inactive"
                  : "Active",
            }
          : user
      )
    );
  };

  const handleDelete = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to remove this user?"
    );

    if (confirmed) {
      setUsers(users.filter((user) => user.id !== id));
    }
  };

  const filteredUsers = users.filter((user) =>
    `${user.name} ${user.email} ${user.role}`
      .toLowerCase()
      .includes(searchTerm.toLowerCase())
  );

  return (
    <div className="manage-users-page">

      {/* Header */}
      <section className="manage-users-header">
        <div>
          <p className="page-label">ADMINISTRATION</p>
          <h1>Manage Users</h1>
          <p>
            View, manage, and monitor registered users
            in the SmartRescue system.
          </p>
        </div>

        <Link
          to="/admin"
          className="back-admin-btn"
        >
          ← Back to Admin
        </Link>
      </section>

      {/* Stats */}
      <section className="user-management-stats">

        <div className="user-management-card">
          <div className="user-management-icon">
            👥
          </div>
          <div>
            <span>{users.length}</span>
            <p>Total Users</p>
          </div>
        </div>

        <div className="user-management-card">
          <div className="user-management-icon">
            ✅
          </div>
          <div>
            <span>
              {users.filter(
                (user) => user.status === "Active"
              ).length}
            </span>
            <p>Active Users</p>
          </div>
        </div>

        <div className="user-management-card">
          <div className="user-management-icon">
            👤
          </div>
          <div>
            <span>
              {users.filter(
                (user) => user.role === "Citizen"
              ).length}
            </span>
            <p>Citizens</p>
          </div>
        </div>

        <div className="user-management-card">
          <div className="user-management-icon">
            🚑
          </div>
          <div>
            <span>
              {users.filter(
                (user) => user.role === "Rescue Team"
              ).length}
            </span>
            <p>Rescue Team Members</p>
          </div>
        </div>

      </section>

      {/* Users Section */}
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
              onChange={(e) =>
                setSearchTerm(e.target.value)
              }
            />
          </div>
        </div>

        {/* Desktop Table */}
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
                          {user.name
                            .charAt(0)
                            .toUpperCase()}
                        </div>

                        <div>
                          <strong>{user.name}</strong>
                          <small>
                            User ID: #{user.id}
                          </small>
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
                          onClick={() =>
                            handleToggleStatus(user.id)
                          }
                        >
                          {user.status === "Active"
                            ? "Disable"
                            : "Activate"}
                        </button>

                        <button
                          className="user-delete-btn"
                          onClick={() =>
                            handleDelete(user.id)
                          }
                        >
                          Delete
                        </button>

                      </div>
                    </td>

                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="5"
                    className="no-users-found"
                  >
                    <div>
                      <span>🔍</span>
                      <h3>No Users Found</h3>
                      <p>
                        Try searching with a different
                        name, email, or role.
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