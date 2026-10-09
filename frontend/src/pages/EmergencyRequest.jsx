import { useState } from "react";
import { useNavigate } from "react-router-dom";

function EmergencyRequest() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    emergencyType: "",
    location: "",
    people: "",
    priority: "",
    description: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    alert("Emergency rescue request submitted successfully!");

    navigate("/rescue");
  };

  return (
    <div className="emergency-request-page">

      <section className="emergency-request-header">
        <div>
          <p className="page-label">EMERGENCY RESPONSE</p>

          <h1>Request Emergency Help</h1>

          <p>
            Submit an emergency rescue request and provide
            important information to the rescue team.
          </p>
        </div>

        <div className="help-status">
          <span className="status-dot"></span>
          Emergency Services Available
        </div>
      </section>

      <section className="emergency-request-card">

        <div className="request-warning">
          🚨 <strong>Emergency Assistance</strong>

          <p>
            If you are in immediate danger, provide your
            current location and emergency details below.
          </p>
        </div>

        <form onSubmit={handleSubmit}>

          <div className="form-row">

            <div className="form-group">
              <label>Emergency Type</label>

              <select
                name="emergencyType"
                value={formData.emergencyType}
                onChange={handleChange}
                required
              >
                <option value="">
                  Select emergency type
                </option>

                <option value="Flood">Flood</option>
                <option value="Fire">Fire</option>
                <option value="Earthquake">
                  Earthquake
                </option>
                <option value="Gas Leak">
                  Gas Leak
                </option>
                <option value="Medical Emergency">
                  Medical Emergency
                </option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div className="form-group">
              <label>Priority Level</label>

              <select
                name="priority"
                value={formData.priority}
                onChange={handleChange}
                required
              >
                <option value="">
                  Select priority
                </option>

                <option value="Critical">
                  Critical
                </option>

                <option value="High">High</option>
                <option value="Medium">Medium</option>
                <option value="Low">Low</option>
              </select>
            </div>

          </div>

          <div className="form-group">
            <label>Emergency Location</label>

            <input
              type="text"
              name="location"
              value={formData.location}
              onChange={handleChange}
              placeholder="Enter your current location"
              required
            />
          </div>

          <div className="form-group">
            <label>
              Number of People Requiring Help
            </label>

            <input
              type="number"
              name="people"
              value={formData.people}
              onChange={handleChange}
              placeholder="Enter number of people"
              min="1"
              required
            />
          </div>

          <div className="form-group">
            <label>Emergency Description</label>

            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Describe the emergency situation..."
              rows="5"
              required
            ></textarea>
          </div>

          <div className="request-form-actions">

            <button
              type="button"
              className="cancel-request-btn"
              onClick={() => navigate("/help")}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="submit-request-btn"
            >
              🚨 Submit Emergency Request
            </button>

          </div>

        </form>

      </section>

    </div>
  );
}

export default EmergencyRequest;