import React from "react";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer">
      <div className="shell footer-grid">
        <div className="footer-col">
          <h3>TapaRide</h3>
          <p>
            Revolutionizing inter-city transport and logistics across Rwanda with smart,
            reliable, and secure digital solutions.
          </p>
          <div className="social-list">
            <a href="https://x.com" target="_blank" rel="noreferrer">t</a>
            <a href="https://facebook.com" target="_blank" rel="noreferrer">f</a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer">i</a>
          </div>
        </div>

        <div className="footer-col">
          <h4>Services</h4>
          <Link to="/bus">Book Bus Tickets</Link>
          <Link to="/parcel">Send a Parcel</Link>
          <Link to="/track">Track Shipment</Link>
          <Link to="/info/corporate">Corporate Accounts</Link>
        </div>

        <div className="footer-col">
          <h4>Company</h4>
          <Link to="/info/about">About Us</Link>
          <Link to="/info/careers">Careers</Link>
          <Link to="/info/partners">Partner with Us</Link>
          <Link to="/support">Contact Support</Link>
        </div>

        <div className="footer-col">
          <h4>Get the App</h4>
          <p>Book faster and track easily with the TapaRide mobile app.</p>
          <Link to="/info/app" className="store-btn">Download on the App Store</Link>
          <Link to="/info/app" className="store-btn">Get it on Google Play</Link>
        </div>
      </div>

      <div className="shell footer-bottom">
        <span>© {new Date().getFullYear()} TapaRide Rwanda. All rights reserved.</span>
        <div>
          <Link to="/info/privacy">Privacy Policy</Link>
          <Link to="/info/terms">Terms of Service</Link>
        </div>
      </div>
    </footer>
  );
}

export default Footer;

