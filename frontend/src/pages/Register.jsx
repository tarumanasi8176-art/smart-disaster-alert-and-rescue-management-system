import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Register() {
const navigate = useNavigate();

const [name, setName] = useState("");
const [email, setEmail] = useState("");
const [password, setPassword] = useState("");
const [confirmPassword, setConfirmPassword] = useState("");
const [showPassword, setShowPassword] = useState(false);
const [error, setError] = useState("");

function handleRegister(event) {
event.preventDefault();
setError("");


if (name.trim().length < 2) {
  setError("Please enter your full name.");
  return;
}

if (password.length < 6) {
  setError("Password must contain at least 6 characters.");
  return;
}

if (password !== confirmPassword) {
  setError("Passwords do not match.");
  return;
}

// Frontend demonstration only; registration is not sent to a backend.
localStorage.setItem(
  "smartRescueRegisteredUser",
  JSON.stringify({
    name: name.trim(),
    email: email.trim(),
  })
);

navigate("/login", {
  state: { registrationSuccess: true },
});


}

return ( <div className="auth-page"> <div className="auth-card"> <Link to="/" className="auth-logo"> <span className="auth-logo-icon">🚨</span> <h1>SmartRescue</h1> </Link>


    <div className="auth-heading">
      <h2>Create Account</h2>
      <p>Join SmartRescue for disaster alerts and rescue assistance.</p>
    </div>

    <form onSubmit={handleRegister}>
      <div className="form-group">
        <label htmlFor="name">Full Name</label>
        <input
          id="name"
          type="text"
          placeholder="Enter your full name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          autoComplete="name"
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="register-email">Email Address</label>
        <input
          id="register-email"
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          autoComplete="email"
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="register-password">Password</label>
        <div className="password-input-wrapper">
          <input
            id="register-password"
            type={showPassword ? "text" : "password"}
            placeholder="Create a password (min. 6 characters)"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            autoComplete="new-password"
            minLength={6}
            required
          />
          <button
            type="button"
            className="toggle-password"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? "Hide" : "Show"}
          </button>
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="confirm-password">Confirm Password</label>
        <input
          id="confirm-password"
          type={showPassword ? "text" : "password"}
          placeholder="Re-enter your password"
          value={confirmPassword}
          onChange={(event) => setConfirmPassword(event.target.value)}
          autoComplete="new-password"
          required
        />
      </div>

      {error && (
        <p className="auth-error" role="alert">
          {error}
        </p>
      )}

      <button type="submit" className="auth-submit-btn">
        Create Account
      </button>
    </form>

    <div className="auth-footer">
      <p>
        Already have an account? <Link to="/login">Login</Link>
      </p>

      <p className="auth-home-link">
        <Link to="/">← Back to Home</Link>
      </p>
    </div>
  </div>
</div>


);
}

export default Register;
