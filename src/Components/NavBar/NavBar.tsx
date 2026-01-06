import React, { useState } from "react";
import { FaPhoneVolume } from "react-icons/fa6";
import "./NavBar.css";

const NavBar: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        {/* Logo / Brand Name */}
        <div className="nav-logo">
          <a href="#home">
            Oma<span>Jones</span>
          </a>
        </div>

        {/* Hamburger Icon */}
        <div className="menu-icon" onClick={toggleMenu}>
          <div className={menuOpen ? "bar bar1 active" : "bar bar1"}></div>
          <div className={menuOpen ? "bar bar2 active" : "bar bar2"}></div>
          <div className={menuOpen ? "bar bar3 active" : "bar bar3"}></div>
        </div>

        {/* Navigation Links */}
        <ul className={menuOpen ? "nav-links open" : "nav-links"}>
          <li>
            <a className="links" href="#home" onClick={() => setMenuOpen(false)}>
              Home
            </a>
          </li>
          <li>
            <a className="links" href="#about" onClick={() => setMenuOpen(false)}>
              About
            </a>
          </li>
          <li>
            <a className="links" href="#services" onClick={() => setMenuOpen(false)}>
              Our Services
            </a>
          </li>
          <li>
            <a className="links" href="#products" onClick={() => setMenuOpen(false)}>
              Products
            </a>
          </li>
          <li>
            <a className="links" href="#testimonials" onClick={() => setMenuOpen(false)}>
              Testimonials
            </a>
          </li>
          <li>
            <a
              href="#contact"
              className="contact-btn"
              onClick={() => setMenuOpen(false)}
            >
              Contact Us <FaPhoneVolume className="beep-icon" />
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default NavBar;
