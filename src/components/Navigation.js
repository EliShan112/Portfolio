import React, { useState } from "react";
import "./Navigation.css";

function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const handleNavClick = () => {
    setIsOpen(false);
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        <div className="nav-logo">
          <a href="#home">
            Asif<span className="accent">.</span>
          </a>
        </div>
        <div className={`nav-menu ${isOpen ? "active" : ""}`}>
          <a href="#home" className="nav-link" onClick={handleNavClick}>
            Home
          </a>
          <a href="#about" className="nav-link" onClick={handleNavClick}>
            About
          </a>
          <a href="#skills" className="nav-link" onClick={handleNavClick}>
            Skills
          </a>
          <a href="#projects" className="nav-link" onClick={handleNavClick}>
            Projects
          </a>
          <a href="#contact" className="nav-link" onClick={handleNavClick}>
            Contact
          </a>
        </div>
        <div
          className={`hamburger ${isOpen ? "active" : ""}`}
          onClick={toggleMenu}
        >
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
    </nav>
  );
}

export default Navigation;
