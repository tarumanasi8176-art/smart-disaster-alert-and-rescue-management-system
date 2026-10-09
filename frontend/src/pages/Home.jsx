import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="home-page">

      {/* Hero / Welcome Section */}
      <section className="hero-section">
        <div className="hero-content">

          <p className="hero-tag">
            WELCOME TO SMARTRESCUE
          </p>

          <h1>
            Smart Disaster Alert
            <br />
            & Rescue Management
          </h1>

          <p className="hero-description">
            An AI and IoT powered platform for real-time disaster
            monitoring, emergency alerts, and efficient rescue
            management.
          </p>

          <div className="hero-buttons">
            <Link to="/login" className="primary-btn">
              Get Started
            </Link>

            <a href="#features" className="secondary-btn">
              Learn More
            </a>
          </div>
        </div>

        <div className="hero-card">
          <div className="alert-icon">🚨</div>

          <h3>Emergency Monitoring</h3>

          <p>
            Real-time disaster alerts and rescue coordination.
          </p>

          <div className="hero-status">
            <span className="status-dot"></span>
            System Ready
          </div>
        </div>
      </section>


      {/* Features Section */}
      <section
        className="features-section"
        id="features"
      >
        <div className="section-heading">

          <p>OUR FEATURES</p>

          <h2>
            Technology for Emergency Response
          </h2>

          <span>
            Intelligent technology designed to help monitor,
            detect, alert, and respond to disaster situations.
          </span>

        </div>


        <div className="features-grid">

          <div className="feature-card">

            <div className="feature-icon">
              🚨
            </div>

            <h3>
              Smart Alerts
            </h3>

            <p>
              Receive real-time emergency notifications
              during disaster situations.
            </p>

          </div>


          <div className="feature-card">

            <div className="feature-icon">
              📡
            </div>

            <h3>
              IoT Monitoring
            </h3>

            <p>
              Monitor environmental sensors and detect
              dangerous conditions automatically.
            </p>

          </div>


          <div className="feature-card">

            <div className="feature-icon">
              🤖
            </div>

            <h3>
              AI Detection
            </h3>

            <p>
              Use intelligent analysis to identify potential
              disaster situations.
            </p>

          </div>


          <div className="feature-card">

            <div className="feature-icon">
              🚑
            </div>

            <h3>
              Rescue Management
            </h3>

            <p>
              Coordinate rescue requests, teams, and
              emergency operations efficiently.
            </p>

          </div>

        </div>
      </section>


      {/* Welcome Information Section */}
      <section className="welcome-info-section">

        <div className="welcome-info-card">

          <div className="welcome-info-icon">
            🛡️
          </div>

          <div>
            <p className="hero-tag">
              SMART EMERGENCY RESPONSE
            </p>

            <h2>
              One platform for disaster awareness and rescue coordination
            </h2>

            <p>
              SmartRescue brings together AI-powered detection,
              IoT sensor monitoring, emergency alerts, location
              awareness, and rescue management in one platform.
            </p>
          </div>

          <Link
            to="/login"
            className="primary-btn"
          >
            Enter SmartRescue
          </Link>

        </div>

      </section>

    </div>
  );
}

export default Home;