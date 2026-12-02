
import { Link } from "react-router-dom";

function Help() {
  return (
    <div className="help-page">
      <section className="help-header">
        <div className="help-header-content">
          <p className="page-label">EMERGENCY ASSISTANCE</p>
          <h1>Help & Emergency Assistance</h1>
          <p>
            Get immediate assistance, emergency contacts, and
            safety information during disaster situations.
          </p>
        </div>

        <div className="help-status">
          <span className="status-dot"></span>
          Emergency Assistance Information
        </div>
      </section>

      <section className="help-emergency-card">
        <div className="help-emergency-icon">🚨</div>

        <div className="help-emergency-content">
          <h2>Need Emergency Help?</h2>
          <p>
            If you are in immediate danger, request rescue
            assistance from the emergency response team.
          </p>
        </div>

        <Link to="/emergency-request" className="emergency-help-btn">
          Request Emergency Help
        </Link>
      </section>

      <section className="help-section">
        <div className="help-section-heading">
          <p className="page-label">IMPORTANT CONTACTS</p>
          <h2>Emergency Contacts</h2>
        </div>

        <div className="contact-grid">
          <div className="contact-card">
            <span>🚓</span>
            <div>
              <h3>Police</h3>
              <p>Emergency assistance</p>
              <a href="tel:112">112</a>
            </div>
          </div>

          <div className="contact-card">
            <span>🚒</span>
            <div>
              <h3>Fire & Rescue</h3>
              <p>Fire emergency services</p>
              <a href="tel:101">101</a>
            </div>
          </div>

          <div className="contact-card">
            <span>🚑</span>
            <div>
              <h3>Ambulance</h3>
              <p>Medical emergency</p>
              <a href="tel:108">108</a>
            </div>
          </div>

          <div className="contact-card">
            <span>🌐</span>
            <div>
              <h3>National Emergency</h3>
              <p>General emergency services</p>
              <a href="tel:112">112</a>
            </div>
          </div>
        </div>
      </section>

      <section className="help-section">
        <div className="help-section-heading">
          <p className="page-label">QUICK ASSISTANCE</p>
          <h2>What Do You Need?</h2>
        </div>

        <div className="quick-help-grid">
          <Link to="/emergency-map" className="quick-help-card">
            <span>🗺️</span>
            <div>
              <h3>Emergency Map</h3>
              <p>View active disaster locations and rescue teams.</p>
            </div>
          </Link>

          <Link to="/alerts" className="quick-help-card">
            <span>🚨</span>
            <div>
              <h3>View Alerts</h3>
              <p>Check the latest disaster and emergency alerts.</p>
            </div>
          </Link>

          <Link to="/rescue" className="quick-help-card">
            <span>🚑</span>
            <div>
              <h3>Rescue Operations</h3>
              <p>View active rescue operations and teams.</p>
            </div>
          </Link>

          <Link to="/notifications" className="quick-help-card">
            <span>🔔</span>
            <div>
              <h3>Notifications</h3>
              <p>Check your latest emergency notifications.</p>
            </div>
          </Link>
        </div>
      </section>

      <section className="help-section">
        <div className="help-section-heading">
          <p className="page-label">SAFETY GUIDANCE</p>
          <h2>Basic Emergency Safety Tips</h2>
        </div>

        <div className="safety-tips">
          <div>
            <span>1</span>
            <p>Stay calm and move to a safe location.</p>
          </div>

          <div>
            <span>2</span>
            <p>Follow official emergency instructions.</p>
          </div>

          <div>
            <span>3</span>
            <p>Avoid damaged buildings and dangerous areas.</p>
          </div>

          <div>
            <span>4</span>
            <p>Keep your phone available for emergency alerts.</p>
          </div>
        </div>
      </section>

      <p className="help-demo-note">
        Note: This page provides emergency contact information and
        frontend navigation. It does not directly dispatch rescue services.
        For immediate danger, contact the appropriate emergency service.
      </p>
    </div>
  );
}

export default Help;
