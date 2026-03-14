import React from "react";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">

      <div className="footer-container">

        <div className="footer-section">
          <h3>RealEstate</h3>
          <p>
            We help you manage real estate agents and properties easily.
            Our platform makes property management simple and efficient.
          </p>
        </div>

        <div className="footer-section">
          <h4>Quick Links</h4>
          <ul>
            <li>Home</li>
            <li>Add Agent</li>
            <li>Agents</li>
            <li>Contact</li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Contact</h4>
          <p>Email: info@realestate.com</p>
          <p>Phone: +91 9876543210</p>
          <p>City: Hyderabad</p>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© 2026 RealEstate. All rights reserved.</p>
      </div>

    </footer>
  );
};

export default Footer;