import React from "react";
import "./Skills.css";

function Skills() {
  const skillCategories = [
    {
      category: "Frontend",
      skills: [
        "React",
        "Vue.js",
        "TypeScript",
        "Next.js",
        "HTML5",
        "JavaScript",
        "Tailwind CSS",
        "Redux",
      ],
    },
    {
      category: "Backend",
      skills: [
        "Node.js",
        "Express.js",
        "Python",
        "Django",
        "GraphQL",
        "REST API",
        "Microservices",
      ],
    },
    {
      category: "Databases",
      skills: [
        "MongoDB",
        "PostgreSQL",
        "MySQL",
        "Firebase",
        "Redis",
        "Elasticsearch",
      ],
    },
    {
      category: "Tools & DevOps",
      skills: ["Git", "Docker", "AWS", "CI/CD", "Jenkins", "Linux", "Nginx"],
    },
  ];

  return (
    <section id="skills" className="skills">
      <div className="skills-container">
        <h2 className="section-title">Skills & Technologies</h2>
        <div className="skills-grid">
          {skillCategories.map((category, index) => (
            <div key={index} className="skill-category">
              <h3 className="category-title">{category.category}</h3>
              <div className="skills-list">
                {category.skills.map((skill, idx) => (
                  <span key={idx} className="skill-tag">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
