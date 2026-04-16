import React from "react";
import "./Projects.css";

function Projects() {
  const projects = [
    {
      id: 1,
      title: "Ai Chatbot Platform",
      description:
        "A full-stack AI chatbot web application with nextjs frontend, express backend, and MongoDB database with full authentication.",
      technologies: ["Next.js", "Express.js", "MongoDB", "Jwt", "tailwind"],
      image: "🛒",
      link: "https://ai-god-seven.vercel.app",
    },
    {
      id: 2,
      title: "Hotel Booking System",
      description:
        "A full-stack hotel booking application with nextjs frontend, express backend, and MongoDB database with full authentication.",
      technologies: ["Next.js", "Express.js", "MongoDB", "Jwt", "tailwind"],
      image: "🏨",
      link: "https://homi-fy-theta.vercel.app/",
    },
    {
      id: 3,
      title: "Real-time chat application",
      description:
        "A real-time web application for seamless communication between users.",
      technologies: ["Next.js", "Express.js", "MongoDB", "Socket.io"],
      image: "✓",
      link: "#",
    },
    {
      id: 4,
      title: "Blog Platform",
      description:
        "Scalable blogging platform with rich text editor, comments, and search functionality.",
      technologies: ["Next.js", "GraphQL", "PostgreSQL", "Docker"],
      image: "📝",
      link: "#",
    },
    {
      id: 5,
      title: "Analytics Dashboard",
      description:
        "Data visualization dashboard for tracking metrics, analytics, and business intelligence.",
      technologies: ["React", "D3.js", "Python", "PostgreSQL"],
      image: "📊",
      link: "#",
    },
    {
      id: 6,
      title: "Weather App",
      description:
        "Real-time weather application with location services and detailed weather forecasts.",
      technologies: ["React", "Node.js", "OpenWeather API", "Mapbox"],
      image: "🌤️",
      link: "#",
    },
  ];

  return (
    <section id="projects" className="projects">
      <div className="projects-container">
        <h2 className="section-title">Featured Projects</h2>
        <div className="projects-grid">
          {projects.map((project) => (
            <div key={project.id} className="project-card">
              <div className="project-image">{project.image}</div>
              <h3 className="project-title">{project.title}</h3>
              <p className="project-description">{project.description}</p>
              <div className="project-technologies">
                {project.technologies.map((tech, idx) => (
                  <span key={idx} className="tech-badge">
                    {tech}
                  </span>
                ))}
              </div>
              <a href={project.link} className="project-link">
                View Project →
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
