import React from "react";
import "./Footer.css";
import { FaWhatsapp } from "react-icons/fa";

const Footer: React.FC = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-about">
          <h2 className="footer-logo">OmaJones</h2>
          <p>
            Delivering high-quality food preservatives, flavors, and chemical solutions
            to enhance freshness, taste, and shelf-life across industries.
          </p>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>
          <ul>
            <li><a href="#Home">Home</a></li>
            <li><a href="#About">About</a></li>
            <li><a href="#Products">Products</a></li>
            <li><a href="#Contact">Contact</a></li>
          </ul>
        </div>

        <div className="footer-contact">
          <h3>Contact Us</h3>
          <p>📍 23 Market Road, Onitsha, Nigeria</p>
          <p>📞 +234 803 258 8726</p>
          <p>✉️ info@foodpreserveco.com</p>
        </div>

        {/* 🔥 Updated Section */}
        <div className="footer-business">
          <h3>Let's Do Business</h3>

          <a
            href="https://wa.me/2348032588726"
            target="_blank"
            rel="noopener noreferrer"
            className="whatsapp-btn"
          >
            <FaWhatsapp className="wa-icon" />
            Chat on WhatsApp
          </a>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} FoodPreserve Co. All Rights Reserved.</p>
        <p>
          Coded and Designed by{" "}
          <a href="https://nemerem-portfolio.vercel.app/">Anthony Chinemerem</a>
        </p>
      </div>
    </footer>
  );
};

export default Footer;
