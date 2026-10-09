import { useState } from "react";
import { Link } from "react-router-dom";

function ForgotPassword() {
const [email, setEmail] = useState("");
const [message, setMessage] = useState("");

function handleSubmit(event) {
event.preventDefault();


if (!email.trim()) {
  setMessage("Please enter your email address.");
  return;
}

setMessage(
  "Your email has been submitted. Password reset will be available once the backend is connected."
);


}

return ( <div className="auth-page"> <div className="auth-card"> <div className="auth-logo"> <span className="auth-logo-icon">🔐</span> <h1>SmartRescue</h1> </div>


    <div className="auth-heading">
      <h2>Forgot Password?</h2>
      <p>
        Enter your registered email address to request a password reset.
      </p>
    </div>

    <form onSubmit={handleSubmit}>
      <div className="form-group">
        <label htmlFor="reset-email">Email Address</label>
        <input
          id="reset-email"
          type="email"
          placeholder="Enter your registered email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
        />
      </div>

      <button type="submit" className="auth-submit-btn">
        Submit Request
      </button>

      {message && (
        <p className="auth-reset-message" role="status">
          {message}
        </p>
      )}
    </form>

    <div className="auth-footer">
      <p>
        Remember your password? <Link to="/login">Back to Login</Link>
      </p>
    </div>
  </div>
</div>


);
}

export default ForgotPassword;
