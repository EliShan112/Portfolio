import React from "react";
import "./About.css";

function About() {
  return (
    <section id="about" className="about">
      <div className="about-container">
        <h2 className="section-title">About Me</h2>
        <div className="about-content">
          <div className="about-text">
            <p>
              I'm a passionate full-stack web developer with expertise in
              building modern, responsive, and scalable web applications. With a
              strong foundation in both frontend and backend technologies, I
              create seamless user experiences backed by robust server-side
              solutions.
            </p>
            <p>
              My journey in web development started with a curiosity about how
              things work on the internet, and it has evolved into a
              professional career where I get to solve complex problems and
              create meaningful digital experiences.
            </p>
            <p>
              I'm committed to writing clean, maintainable code and continuously
              learning new technologies to stay at the forefront of web
              development. When I'm not coding, you'll find me exploring new
              frameworks, contributing to open source, or sharing knowledge with
              the developer community.
            </p>
          </div>
          <div className="about-stats">
            <div className="stat">
              <h3>20+</h3>
              <p>Projects Completed</p>
            </div>
            <div className="stat">
              <h3>2+</h3>
              <p>Years Experience</p>
            </div>
            <div className="stat">
              <h3>30+</h3>
              <p>Happy Clients</p>
            </div>
            <div className="stat">
              <h3>100%</h3>
              <p>Satisfied Customers</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
