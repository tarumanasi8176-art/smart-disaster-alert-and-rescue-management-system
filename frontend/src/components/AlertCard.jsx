function AlertCard({
  type,
  location,
  severity,
  time,
  description,
  icon = "🚨",
  onClick,
}) {
  return (
    <div className="alert-card">
      <div className="alert-card-icon">
        {icon}
      </div>

      <div className="alert-card-content">
        <div className="alert-card-header">
          <h3>{type}</h3>

          <span
            className={`alert-severity ${severity?.toLowerCase()}`}
          >
            {severity}
          </span>
        </div>

        <p className="alert-card-location">
          📍 {location}
        </p>

        {description && (
          <p className="alert-card-description">
            {description}
          </p>
        )}

        <span className="alert-card-time">
          🕒 {time}
        </span>
      </div>

      {onClick && (
        <button
          type="button"
          className="alert-card-button"
          onClick={onClick}
        >
          View Details
        </button>
      )}
    </div>
  );
}

export default AlertCard;