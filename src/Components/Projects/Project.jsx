import React from "react";
import "./Project.css";

import Project1 from "../../assets/portfolio1.jpg";
import Project2 from "../../assets/portfolio2.jpg";
import Project3 from "../../assets/portfolio3.jpg";
import Project4 from "../../assets/portfolio4.jpg";
import Project5 from "../../assets/portfolio5.png";
import Project6 from "../../assets/portfolio6.jpg";

const projects = [
  {
    id: 1,
    image: Project1,
    title: "E-Commerce UI",
    github: "#",
    demo: "#"
  },
  {
    id: 2,
    image: Project2,
    title: "Dashboard Analytics",
    github: "#",
    demo: "#"
  },
  {
    id: 3,
    image: Project3,
    title: "Restaurant Landing Page",
    github: "#",
    demo: "#"
  },
  {
    id: 4,
    image: Project4,
    title: "Travel Booking Platform",
    github: "#",
    demo: "#"
  },
  {
    id: 5,
    image: Project5,
    title: "Portfolio Website",
    github: "#",
    demo: "#"
  },
  {
    id: 6,
    image: Project6,
    title: "Task Management App",
    github: "#",
    demo: "#"
  }
];

function Project() {
  return (
    <section id="projects" className="projects">
      <div className="projects-title">
        <h5>My Recent Work</h5>
        <h2>Portfolio</h2>
      </div>

      <div className="container projects-container">
        {projects.map((project) => (
          <article key={project.id} className="project-item">
            <div className="project-item-image">
              <img src={project.image} alt={project.title} />
            </div>

            <h3>{project.title}</h3>

            <div className="project-item-cta">
              <a href={project.github} className="btn" target="_blank" rel="noreferrer">
                GitHub
              </a>
              <a href={project.demo} className="btn btn-primary" target="_blank" rel="noreferrer">
                Live Demo
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Project;
