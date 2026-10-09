import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Login() {
const navigate = useNavigate();

const [email, setEmail] = useState("");
const [password, setPassword] = useState("");
const [rememberMe, setRememberMe] = useState(false);
const [error, setError] = useState("");
const [showPassword, setShowPassword] = useState(false);

function handleLogin(event) {
event.preventDefault();
setError("");


if (!email.trim() || !password) {
  setError("Please enter your email and password.");
  return;
}

// Frontend demo login; real authentication requires backend integration.
if (rememberMe) {
  localStorage.setItem("smartRescueEmail", email.trim());
} else {
  localStorage.removeItem("smartRescueEmail");
}

navigate("/dashboard");


}

return ( <div className="auth-page"> <div className="auth-card"> <Link to="/" className="auth-logo"> <span className="auth-logo-icon">🚨</span> <h1>SmartRescue</h1> </Link>


    <div className="auth-heading">
      <h2>Welcome Back!</h2>
      <p>Login to access your disaster management dashboard.</p>
    </div>

    <form onSubmit={handleLogin}>
      <div className="form-group">
        <label htmlFor="email">Email Address</label>
        <input
          id="email"
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          autoComplete="email"
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="password">Password</label>

        <div className="password-input-wrapper">
          <input
            id="password"
            type={showPassword ? "text" : "password"}
            placeholder="Enter your password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            autoComplete="current-password"
            required
          />

          <button
            type="button"
            className="toggle-password"
            onClick={() => setShowPassword(!showPassword)}
            aria-label={showPassword ? "Hide password" : "Show password"}
          >
            {showPassword ? "Hide" : "Show"}
          </button>
        </div>
      </div>

      <div className="form-options">
        <label className="remember-me">
          <input
            type="checkbox"
            checked={rememberMe}
            onChange={(event) => setRememberMe(event.target.checked)}
          />
          <span>Remember me</span>
        </label>

        <Link to="/forgot-password" className="forgot-password">
          Forgot Password?
        </Link>
      </div>

      {error && (
        <p className="auth-error" role="alert">
          {error}
        </p>
      )}

      <button type="submit" className="auth-submit-btn">
        Login
      </button>
    </form>

    <div className="auth-footer">
      <p>
        Don't have an account?{" "}
        <Link to="/register">Create Account</Link>
      </p>

      <p className="auth-home-link">
        <Link to="/">← Back to Home</Link>
      </p>
    </div>
  </div>
</div>


);
}

export default Login;
