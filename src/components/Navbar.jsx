import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const isDashboard = location.pathname === "/dashboard";

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className="navbar">
      <div className="shell navbar-inner">
        <Link to="/" className="brand" onClick={closeMenu}>
          <span className="brand-text">TapaRide</span>
        </Link>

        <button
          type="button"
          className="nav-toggle"
          aria-label="Toggle navigation menu"
          aria-expanded={isMenuOpen}
          onClick={() => setIsMenuOpen((prev) => !prev)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav
          className={`nav-right ${isMenuOpen ? "is-open" : ""}`}
          aria-label="Main navigation"
        >
          <ul>
            <li><Link to="/bus" onClick={closeMenu}>Book a Trip</Link></li>
            <li><Link to="/parcel" onClick={closeMenu}>Send Parcel</Link></li>
            <li><Link to="/track" onClick={closeMenu}>Track</Link></li>
            <li><Link to="/support" onClick={closeMenu}>Support</Link></li>
          </ul>
          <div className="nav-auth-mobile">
            <Link to="/login" className="btn-text" onClick={closeMenu}>Log In</Link>
            <Link to="/signup" className="btn-signup" onClick={closeMenu}>Sign Up</Link>
          </div>
        </nav>

        {isDashboard ? (
          <div className="account-chip-wrap">
            <button type="button" className="notif-btn">🔔</button>
            <button type="button" className="account-chip">
              <span className="mini-avatar">JU</span>
              <span>
                <strong>Jean Uwimana</strong>
                <small>My Account</small>
              </span>
            </button>
          </div>
        ) : (
          <div className={`nav-auth ${isMenuOpen ? "is-open" : ""}`}>
            <Link to="/login" className="btn-text">Log In</Link>
            <Link to="/signup" className="btn-signup">Sign Up</Link>
          </div>
        )}
      </div>
    </header>
  );
}

export default Navbar;
