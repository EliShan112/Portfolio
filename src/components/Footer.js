import React from "react";
import "./Footer.css";

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          <p>&copy; {currentYear} Full-Stack Developer. All rights reserved.</p>
          <div className="footer-links">
            <a href="#home">Home</a>
            <a href="#projects">Projects</a>
            <a href="#contact">Contact</a>
          </div>
        </div>
        <p className="footer-credit">
          Designed & Built with <span className="heart">❤</span> by Asif
        </p>
      </div>
    </footer>
  );
}

export default Footer;
