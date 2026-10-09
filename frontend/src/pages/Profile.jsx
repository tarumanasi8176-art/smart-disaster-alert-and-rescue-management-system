import { useState } from "react";

function Profile() {
  const [isEditing, setIsEditing] = useState(false);

  const [profile, setProfile] = useState({
    name: "SmartRescue User",
    email: "user@example.com",
    phone: "+91 98765 43210",
    accountType: "Citizen",
    emergencyContact: "+91 98765 00000",
  });

  const [notificationsEnabled, setNotificationsEnabled] =
    useState(true);

  const handleChange = (e) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value,
    });
  };

  const handleSave = () => {
    setIsEditing(false);
    alert("Profile updated successfully!");
  };

  return (
    <div className="profile-page">

      {/* Header */}
      <section className="profile-header">

        <div>
          <p className="page-label">ACCOUNT</p>

          <h1>My Profile</h1>

          <p>
            Manage your personal information and emergency
            preferences.
          </p>
        </div>

        {!isEditing && (
          <button
            className="edit-profile-btn"
            onClick={() => setIsEditing(true)}
          >
            ✏️ Edit Profile
          </button>
        )}

      </section>

      {/* Profile Card */}
      <section className="profile-main-card">

        <div className="profile-avatar-section">

          <div className="profile-avatar">
            👤
          </div>

          <div>
            <h2>{profile.name}</h2>
            <p>{profile.accountType}</p>
          </div>

        </div>

        <div className="profile-details">

          <div className="profile-field">
            <label>Full Name</label>

            {isEditing ? (
              <input
                type="text"
                name="name"
                value={profile.name}
                onChange={handleChange}
              />
            ) : (
              <p>{profile.name}</p>
            )}
          </div>

          <div className="profile-field">
            <label>Email Address</label>

            {isEditing ? (
              <input
                type="email"
                name="email"
                value={profile.email}
                onChange={handleChange}
              />
            ) : (
              <p>{profile.email}</p>
            )}
          </div>

          <div className="profile-field">
            <label>Phone Number</label>

            {isEditing ? (
              <input
                type="text"
                name="phone"
                value={profile.phone}
                onChange={handleChange}
              />
            ) : (
              <p>{profile.phone}</p>
            )}
          </div>

          <div className="profile-field">
            <label>Account Type</label>

            <p>{profile.accountType}</p>
          </div>

          <div className="profile-field">
            <label>Emergency Contact</label>

            {isEditing ? (
              <input
                type="text"
                name="emergencyContact"
                value={profile.emergencyContact}
                onChange={handleChange}
              />
            ) : (
              <p>{profile.emergencyContact}</p>
            )}
          </div>

        </div>

        {isEditing && (
          <div className="profile-edit-actions">

            <button
              className="cancel-profile-btn"
              onClick={() => setIsEditing(false)}
            >
              Cancel
            </button>

            <button
              className="save-profile-btn"
              onClick={handleSave}
            >
              ✓ Save Changes
            </button>

          </div>
        )}

      </section>

      {/* Emergency Notifications */}
      <section className="profile-settings-card">

        <div className="profile-settings-icon">
          🔔
        </div>

        <div className="profile-settings-content">

          <h2>Emergency Notifications</h2>

          <p>
            Receive important disaster alerts and emergency
            notifications on your account.
          </p>

        </div>

        <button
          className={`notification-toggle ${
            notificationsEnabled ? "enabled" : ""
          }`}
          onClick={() =>
            setNotificationsEnabled(!notificationsEnabled)
          }
          aria-label="Toggle emergency notifications"
        >
          <span></span>
        </button>

      </section>

      {/* Security */}
      <section className="profile-security-card">

        <div>
          <p className="page-label">ACCOUNT SECURITY</p>

          <h2>Password & Security</h2>

          <p>
            Keep your account secure by regularly updating
            your password.
          </p>
        </div>

        <button
          className="change-password-btn"
          onClick={() =>
            alert("Password change feature will be connected to the backend later.")
          }
        >
          🔐 Change Password
        </button>

      </section>

    </div>
  );
}

export default Profile;