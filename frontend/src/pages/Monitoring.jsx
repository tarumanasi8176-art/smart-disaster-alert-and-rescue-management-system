
import SensorCard from "../components/SensorCard";

function Monitoring() {
  const sensors = [
    {
      id: 1,
      name: "Temperature",
      type: "Temperature Sensor",
      value: "28",
      unit: "°C",
      status: "Online",
      icon: "🌡️",
      location: "Zone A",
      reading: "28 °C",
    },
    {
      id: 2,
      name: "Air Quality",
      type: "Air Quality Sensor",
      value: "Good",
      unit: "",
      status: "Online",
      icon: "💨",
      location: "Zone D",
      reading: "Good",
    },
    {
      id: 3,
      name: "Smoke Detection",
      type: "Smoke Sensor",
      value: "Low",
      unit: "",
      status: "Warning",
      icon: "🔥",
      location: "Zone B",
      reading: "Low",
    },
    {
      id: 4,
      name: "Water Level",
      type: "Water Level Sensor",
      value: "32",
      unit: "%",
      status: "Online",
      icon: "💧",
      location: "Zone C",
      reading: "32%",
    },
  ];

  const connectedSensors = [
    ...sensors.filter((sensor) => sensor.id !== 2),
    {
      id: 5,
      name: "Gas Sensor",
      type: "Gas Sensor",
      value: "Normal",
      unit: "",
      status: "Offline",
      icon: "☣️",
      location: "Zone D",
      reading: "No current reading",
    },
  ];

  const onlineCount = connectedSensors.filter(
    (sensor) => sensor.status === "Online"
  ).length;

  const warningCount = connectedSensors.filter(
    (sensor) => sensor.status === "Warning"
  ).length;

  const offlineCount = connectedSensors.filter(
    (sensor) => sensor.status === "Offline"
  ).length;

  return (
    <div className="monitoring-page">
      <section className="monitoring-header">
        <div className="monitoring-header-content">
          <p className="page-label">IOT MONITORING</p>
          <h1>Disaster Sensor Monitoring</h1>
          <p>
            Monitor environmental conditions and review the
            reported status of disaster-monitoring sensors.
          </p>
        </div>

        <div className="system-status">
          <span className="status-dot"></span>
          Demo Monitoring
        </div>
      </section>

      <section className="monitoring-summary">
        <div className="monitoring-summary-card">
          <span className="monitoring-summary-icon">📡</span>
          <div>
            <p>Registered Sensors</p>
            <h2>{connectedSensors.length}</h2>
          </div>
        </div>

        <div className="monitoring-summary-card">
          <span className="monitoring-summary-icon">🟢</span>
          <div>
            <p>Online</p>
            <h2>{onlineCount}</h2>
          </div>
        </div>

        <div className="monitoring-summary-card">
          <span className="monitoring-summary-icon">⚠️</span>
          <div>
            <p>Warnings</p>
            <h2>{warningCount}</h2>
          </div>
        </div>

        <div className="monitoring-summary-card">
          <span className="monitoring-summary-icon">🔴</span>
          <div>
            <p>Offline</p>
            <h2>{offlineCount}</h2>
          </div>
        </div>
      </section>

      <section className="monitoring-sensors-section">
        <div className="section-title">
          <h2>Environmental Readings</h2>
          <p>Overview of the sample sensor readings</p>
        </div>

        <div className="sensor-grid">
          {sensors.map((sensor) => (
            <SensorCard
              key={sensor.id}
              name={sensor.name}
              type={sensor.type}
              value={sensor.value}
              unit={sensor.unit}
              status={sensor.status}
              icon={sensor.icon}
            />
          ))}
        </div>
      </section>

      <section className="sensor-table-section">
        <div className="section-title">
          <h2>Connected Sensors</h2>
          <p>Reported status of registered monitoring devices</p>
        </div>

        <div className="sensor-table-wrapper">
          <div className="sensor-table">
            <div className="table-row table-header">
              <span>Sensor</span>
              <span>Location</span>
              <span>Reading</span>
              <span>Status</span>
            </div>

            {connectedSensors.map((sensor) => (
              <div className="table-row" key={sensor.id}>
                <span data-label="Sensor">{sensor.type}</span>
                <span data-label="Location">{sensor.location}</span>
                <span data-label="Reading">{sensor.reading}</span>

                <span
                  data-label="Status"
                  className={
                    sensor.status === "Offline"
                      ? "offline"
                      : sensor.status === "Warning"
                      ? "warning"
                      : "online"
                  }
                >
                  {sensor.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        <p className="monitoring-demo-note">
          Note: These are sample readings for frontend demonstration.
          Live IoT readings will require integration with the backend
          and connected hardware.
        </p>
      </section>
    </div>
  );
}

export default Monitoring;
