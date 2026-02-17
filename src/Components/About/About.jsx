import React from "react";
import { FaAward } from "react-icons/fa";
import { FiUsers } from "react-icons/fi";
import { VscFolderLibrary } from "react-icons/vsc";
import "./About.css";
import ImageMe from "../../assets/me-about.png";

function About() {
  return (
    <section className="about" id="about">
      <div className="top-section">
        <h5>Get To Know</h5>
        <h2>About Me</h2>
      </div>

      <div className="container about-container">
        <div className="about-me">
          <div className="about-me-image">
            <img src={ImageMe} alt="About Me" />
          </div>
        </div>

        <div className="about-content">
          <div className="about-cards">
            <article className="about-card">
              <FaAward className="about-icon" />
              <h5>Experience</h5>
              <small>3+ years working</small>
            </article>

            <article className="about-card">
              <FiUsers className="about-icon" />
              <h5>Clients</h5>
              <small>200+ worldwide</small>
            </article>

            <article className="about-card">
              <VscFolderLibrary className="about-icon" />
              <h5>Projects</h5>
              <small>80+ Completed</small>
            </article>
          </div>

          <p>
            Front-End Developer passionate about creating beautiful, responsive websites and turning ideas into real
            world projects. Strong leadership background from managing a pharmacy, with excellent responsibility,
            fast learning ability, and a love for challenges. Experienced in leveraging AI tools and modern
            technologies to build smarter solutions, aiming to grow into a Full-Stack Developer.
          </p>

          <a href="#contact" className="btn btn-primary">
            Let&apos;s Talk
          </a>
        </div>
      </div>
    </section>
  );
}

export default About;
