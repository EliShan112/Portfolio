import React from "react";
import "./Hero.css";

function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-container">
        <div className="hero-content">
          <h1 className="hero-title">
            Hey, I'm a <span className="highlight">Full-Stack</span> Developer
          </h1>
          <p className="hero-subtitle">
            Building beautiful, scalable web applications with modern
            technologies
          </p>
          <div className="hero-buttons">
            <a href="#projects" className="btn btn-primary">
              View My Work
            </a>
            <a href="#contact" className="btn btn-secondary">
              Get in Touch
            </a>
          </div>
        </div>
        <div className="hero-animation">
          <div className="code-block">
            <div className="code-header">
              <span className="dot red"></span>
              <span className="dot yellow"></span>
              <span className="dot green"></span>
            </div>
            <pre>
              <code>{`function buildAwesome() {
  return {
    frontend: 'React',
    backend: 'Node.js',
    database: 'MongoDB',
    result: '🚀'
  }
}`}</code>
            </pre>
          </div>
        </div>
      </div>
      <div className="scroll-indicator">
        <span></span>
      </div>
    </section>
  );
}

export default Hero;
