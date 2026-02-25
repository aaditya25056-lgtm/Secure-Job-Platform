import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <div className="navbar">
      <div className="logo">AlwaysApply</div>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/">Find Jobs</Link>

        <div className="dropdown">
          <span>Employers ▾</span>
          <div className="dropdown-menu">
            <a>Post Job</a>
            <a>Manage Jobs</a>
            <a>Applications</a>
          </div>
        </div>

        <div className="dropdown">
          <span>Admin ▾</span>
          <div className="dropdown-menu">
            <a>User Management</a>
            <a>Job Moderation</a>
            <a>Reports</a>
          </div>
        </div>

        <Link to="/">About Us</Link>
      </div>

      <div className="nav-actions">
        <Link to="/login" className="btn-outline">Login</Link>
        <Link to="/register" className="btn-primary">Register</Link>
      </div>
    </div>
  );
}