import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">

      <Link to="/" className="navbar-logo">
        <span className="logo-icon">🚨</span>

        <span>SmartRescue</span>
      </Link>


      <div className="navbar-links">

        <Link to="/">
          Home
        </Link>

        <a href="/#features">
          Features
        </a>

        <Link to="/login" className="login-btn">
          Login
        </Link>

      </div>

    </nav>
  );
}

export default Navbar;