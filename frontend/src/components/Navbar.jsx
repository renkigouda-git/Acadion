import { useContext } from "react";

import {
  Link,
  useNavigate,
} from "react-router-dom";

import { AuthContext } from "../context/AuthContext";

import "./Navbar.css";

function Navbar() {

  const navigate = useNavigate();

  const { token, role, logout } =
    useContext(AuthContext);

  const handleLogout = () => {

    logout();

    navigate("/");
  };

  return (
    <nav className="navbar">

      <div className="navbar-logo">
        <Link to="/">
          Acadion
        </Link>
      </div>

      <div className="navbar-links">

        {/* BEFORE LOGIN */}

        {!token ? (
  <div className="navbar-right">
    <Link to="/login">
      <button className="login-btn">
        Login
      </button>
    </Link>

    <Link to="/register">
      <button className="join-btn">
        Join Free
      </button>
    </Link>
  </div>
) : (
  <>
    <div className="navbar-center">
      <Link to="/">
        Home
      </Link>

      {role === "ADMIN" && (
        <Link to="/admin/dashboard">
          Dashboard
        </Link>
      )}

      {role === "STUDENT" && (
        <Link to="/student/dashboard">
          Dashboard
        </Link>
      )}

      {role === "TEACHER" && (
        <Link to="/teacher/dashboard">
          Dashboard
        </Link>
      )}
    </div>

    <div className="navbar-right">
      <button
        className="logout-btn"
        onClick={handleLogout}
      >
        Logout
      </button>
    </div>
  </>
)}
      </div>
    </nav>
  );
}

export default Navbar;