
import { useState } from "react";

const defaultProfile = {
  name: "SmartRescue User",
  email: "user@example.com",
  phone: "+91 98765 43210",
  accountType: "Citizen",
  emergencyContact: "+91 98765 00000",
};

function getSavedProfile() {
  try {
    const saved = localStorage.getItem("smartRescueProfile");
    return saved
      ? { ...defaultProfile, ...JSON.parse(saved) }
      : defaultProfile;
  } catch {
    return defaultProfile;
  }
}

function Profile() {
  const [profile, setProfile] = useState(getSavedProfile);
  const [originalProfile, setOriginalProfile] = useState(getSavedProfile);
  const [isEditing, setIsEditing] = useState(false);
  const [message, setMessage] = useState("");
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);

  const handleChange = (e) => {
    setProfile((current) => ({
      ...current,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSave = (e) => {
    e.preventDefault();

    if (!profile.name.trim() || !profile.email.trim()) {
      setMessage("Name and email are required.");
      return;
    }

    try {
      localStorage.setItem(
        "smartRescueProfile",
        JSON.stringify(profile)
      );

      setOriginalProfile({ ...profile });
      setIsEditing(false);
      setMessage("Profile updated successfully!");
    } catch {
      setMessage("Unable to save profile. Please try again.");
    }
  };

  const handleCancel = () => {
    setProfile({ ...originalProfile });
    setIsEditing(false);
    setMessage("");
  };

  return (
    <div className="profile-page">
      <section className="profile-header">
        <div className="profile-header-content">
          <p className="page-label">ACCOUNT</p>
          <h1>My Profile</h1>
          <p>
            Manage your personal information and emergency preferences.
          </p>
        </div>

        {!isEditing && (
          <button
            type="button"
            className="edit-profile-btn"
            onClick={() => {
              setMessage("");
              setIsEditing(true);
            }}
          >
            ✏️ Edit Profile
          </button>
        )}
      </section>

      <section className="profile-main-card">
        <div className="profile-avatar-section">
          <div className="profile-avatar">👤</div>
          <div className="profile-avatar-info">
            <h2>{profile.name}</h2>
            <p>{profile.accountType}</p>
          </div>
        </div>

        <form onSubmit={handleSave}>
          <div className="profile-details">
            <div className="profile-field">
              <label htmlFor="profile-name">Full Name</label>
              {isEditing ? (
                <input
                  id="profile-name"
                  type="text"
                  name="name"
                  value={profile.name}
                  onChange={handleChange}
                  required
                />
              ) : (
                <p>{profile.name}</p>
              )}
            </div>

            <div className="profile-field">
              <label htmlFor="profile-email">Email Address</label>
              {isEditing ? (
                <input
                  id="profile-email"
                  type="email"
                  name="email"
                  value={profile.email}
                  onChange={handleChange}
                  required
                />
              ) : (
                <p>{profile.email}</p>
              )}
            </div>

            <div className="profile-field">
              <label htmlFor="profile-phone">Phone Number</label>
              {isEditing ? (
                <input
                  id="profile-phone"
                  type="tel"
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
              <label htmlFor="profile-emergency">
                Emergency Contact
              </label>
              {isEditing ? (
                <input
                  id="profile-emergency"
                  type="tel"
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
                type="button"
                className="cancel-profile-btn"
                onClick={handleCancel}
              >
                Cancel
              </button>

              <button type="submit" className="save-profile-btn">
                ✓ Save Changes
              </button>
            </div>
          )}
        </form>

        {message && (
          <p className="profile-message" role="status">
            {message}
          </p>
        )}
      </section>

      <section className="profile-settings-card">
        <div className="profile-settings-icon">🔔</div>

        <div className="profile-settings-content">
          <h2>Emergency Notifications</h2>
          <p>
            Receive important disaster alerts and emergency
            notifications on your account.
          </p>
          <p className="profile-notification-state">
            {notificationsEnabled ? "Notifications enabled" : "Notifications disabled"}
          </p>
        </div>

        <button
          type="button"
          className={`notification-toggle ${
            notificationsEnabled ? "enabled" : ""
          }`}
          onClick={() =>
            setNotificationsEnabled((current) => !current)
          }
          aria-label="Toggle emergency notifications"
          aria-pressed={notificationsEnabled}
        >
          <span></span>
        </button>
      </section>

      <section className="profile-security-card">
        <div className="profile-security-content">
          <p className="page-label">ACCOUNT SECURITY</p>
          <h2>Password & Security</h2>
          <p>
            Keep your account secure by regularly updating your password.
          </p>
        </div>

        <button
          type="button"
          className="change-password-btn"
          onClick={() =>
            alert(
              "Password change feature will be connected to the backend later."
            )
          }
        >
          🔐 Change Password
        </button>
      </section>

      <p className="profile-demo-note">
        Profile information is saved locally in this browser for demonstration.
      </p>
    </div>
  );
}

export default Profile;
