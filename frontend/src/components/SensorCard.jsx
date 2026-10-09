function SensorCard({
  name,
  type,
  value,
  unit = "",
  status = "Online",
  icon = "📡",
}) {
  const statusClass = status.toLowerCase().replace(/\s+/g, "-");

  return (
    <div className="sensor-card">
      <div className="sensor-card-top">
        <div className="sensor-card-icon">
          {icon}
        </div>

        <span className={`sensor-status ${statusClass}`}>
          <span className="sensor-status-dot"></span>
          {status}
        </span>
      </div>

      <div className="sensor-card-content">
        <p className="sensor-type">{type}</p>

        <h3>{name}</h3>

        <div className="sensor-value">
          <strong>{value}</strong>
          <span>{unit}</span>
        </div>
      </div>
    </div>
  );
}

export default SensorCard;