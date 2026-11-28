import React, { useState, useEffect } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import "../Style/MainNav.css";
import logo from "../Assets/logo.png";

export default function MainNav() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const location = useLocation();
  const navigate = useNavigate();

  const isHome = location.pathname !== "/";

  useEffect(() => {
    const token = localStorage.getItem("token");
    setIsLoggedIn(!!token);
  }, [location.pathname]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userID");
    setIsLoggedIn(false);
    navigate("/accounts/login/");
  };

  return (
    <nav className={`cambridge-nav ${isMenuOpen ? "menu-open" : ""}`}>
      <div className="cambridge-container">
        <div className="cambridge-logo">
          <Link to="/" onClick={() => setIsMenuOpen(false)}>
            <img src={logo} alt="logo" width={50} /> ICFLS
          </Link>
        </div>

        <button
          className="menu-toggle-btn"
          onClick={toggleMenu}
          aria-label="Toggle navigation"
        >
          <div className="bar"></div>
          <div className="bar"></div>
          <div className="bar"></div>
        </button>

        {/* الروابط الثلاثة في المنتصف بدون أي خلفية */}
        <ul
          className={`cambridge-links cambridge-center-links ${
            isMenuOpen ? "active" : ""
          }`}
          style={{ fontWeight: "500" }}
        >
          <li>
            {isHome ? (
              <NavLink
                to="/"
                end
                onClick={toggleMenu}
                className={({ isActive }) => (isActive ? "active-underline" : "")}
              >
                Home
              </NavLink>
            ) : (
              <NavLink
                to="/go/codecheck"
                onClick={toggleMenu}
                className={({ isActive }) => (isActive ? "active-underline" : "")}
              >
                Code-Checker
              </NavLink>
            )}
          </li>

          <li>
            <NavLink
              to="/support"
              onClick={toggleMenu}
              className={({ isActive }) => (isActive ? "active-underline" : "")}
            >
              Support
            </NavLink>
          </li>

          {isLoggedIn && (
            <li>
              <NavLink
                to="/go/resources/"
                onClick={toggleMenu}
                className={({ isActive }) => (isActive ? "active-underline" : "")}
              >
                Resources
              </NavLink>
            </li>
          )}
        </ul>

        {/* أزرار الحساب في الطرف */}
        <ul
          className={`cambridge-links cambridge-auth-links ${
            isMenuOpen ? "active" : ""
          }`}
          style={{ fontWeight: "500" }}
        >
          {isLoggedIn ? (
            <li>
              <Link
                to="/accounts/login/"
                onClick={() => {
                  toggleMenu();
                  handleLogout();
                }}
              >
                Logout
              </Link>
            </li>
          ) : (
            <>
              <li>
                <NavLink
                  to="/accounts/login/"
                  onClick={toggleMenu}
                  className={({ isActive }) => (isActive ? "active-underline" : "")}
                >
                  Login
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/accounts/select-role"
                  onClick={toggleMenu}
                  className={({ isActive }) => (isActive ? "active-underline" : "")}
                >
                  Register
                </NavLink>
              </li>
            </>
          )}
        </ul>
      </div>

      {isMenuOpen && (
        <div className="menu-overlay" onClick={toggleMenu}></div>
      )}
    </nav>
  );
}