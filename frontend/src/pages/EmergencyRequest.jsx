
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

  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData((current) => ({
      ...current,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setMessage("");

    if (Number(formData.people) < 1) {
      setMessage("Number of people must be at least 1.");
      return;
    }

    const newRequest = {
      ...formData,
      id: Date.now(),
      status: "Pending",
      submittedAt: new Date().toLocaleString(),
    };

    try {
      const existingRequests = JSON.parse(
        localStorage.getItem("smartRescueRequests") || "[]"
      );

      localStorage.setItem(
        "smartRescueRequests",
        JSON.stringify([...existingRequests, newRequest])
      );

      setSubmitted(true);
    } catch {
      setMessage("Unable to save your request. Please try again.");
    }
  };

  const resetForm = () => {
    setFormData({
      emergencyType: "",
      location: "",
      people: "",
      priority: "",
      description: "",
    });
    setSubmitted(false);
    setMessage("");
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
        {submitted ? (
          <div className="request-success">
            <div className="request-success-icon">✓</div>
            <h2>Request Submitted Successfully!</h2>
            <p>
              Your emergency request has been saved in this
              browser for demonstration.
            </p>
            <p>
              <strong>Emergency:</strong> {formData.emergencyType}
            </p>
            <p>
              <strong>Location:</strong> {formData.location}
            </p>
            <p>
              <strong>Priority:</strong> {formData.priority}
            </p>

            <div className="request-form-actions">
              <button
                type="button"
                className="cancel-request-btn"
                onClick={() => navigate("/dashboard")}
              >
                Back to Dashboard
              </button>
              <button
                type="button"
                className="submit-request-btn"
                onClick={resetForm}
              >
                Submit Another Request
              </button>
            </div>
          </div>
        ) : (
          <>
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
                  <label htmlFor="emergencyType">Emergency Type</label>
                  <select
                    id="emergencyType"
                    name="emergencyType"
                    value={formData.emergencyType}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select emergency type</option>
                    <option value="Flood">Flood</option>
                    <option value="Fire">Fire</option>
                    <option value="Earthquake">Earthquake</option>
                    <option value="Gas Leak">Gas Leak</option>
                    <option value="Medical Emergency">Medical Emergency</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="priority">Priority Level</label>
                  <select
                    id="priority"
                    name="priority"
                    value={formData.priority}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select priority</option>
                    <option value="Critical">Critical</option>
                    <option value="High">High</option>
                    <option value="Medium">Medium</option>
                    <option value="Low">Low</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="location">Emergency Location</label>
                <input
                  id="location"
                  type="text"
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  placeholder="Enter your current location"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="people">
                  Number of People Requiring Help
                </label>
                <input
                  id="people"
                  type="number"
                  name="people"
                  value={formData.people}
                  onChange={handleChange}
                  placeholder="Enter number of people"
                  min="1"
                  step="1"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="description">Emergency Description</label>
                <textarea
                  id="description"
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Describe the emergency situation..."
                  rows="5"
                  required
                />
              </div>

              {message && (
                <p className="auth-error" role="alert">
                  {message}
                </p>
              )}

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
          </>
        )}
      </section>
    </div>
  );
}

export default EmergencyRequest;
