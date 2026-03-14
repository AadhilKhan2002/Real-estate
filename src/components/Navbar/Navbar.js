import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {

  const navigate = useNavigate();

  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  const [menuOpen, setMenuOpen] = useState(false);

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    navigate("/login");
  };

  return (

    <nav className="navbar">

      {/* Logo */}
      <div className="logo">
        <span className="logo-text">PrimeNest Realty</span>
      </div>

      {/* Mobile Menu Icon */}
      <div
        className="hamburger"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        ☰
      </div>

      {/* Navigation Links */}
      <div className={menuOpen ? "nav-links active" : "nav-links"}>

        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/blogs">Blogs</Link>

        {token && role === "Admin" && (
          <Link to="/admindashbord">
            AdminDashboard
          </Link>
        )}

        {token && role === "Agent/Owner" && (
          <Link to="/agentdashboard">
            AgentDashboard
          </Link>
        )}

        {token ? (

          <button
            onClick={logout}
            className="logout-btn"
          >
            Logout
          </button>

        ) : (

          <>
            <Link to="/register">Register</Link>
            <Link to="/login">Login</Link>
          </>

        )}

      </div>

    </nav>

  );

};

export default Navbar;