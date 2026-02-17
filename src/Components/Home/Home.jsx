import React from "react";
import { FaLinkedinIn, FaGithub } from "react-icons/fa";
import "./Home.css";
import HeroPhoto from "../../assets/ChatGPT Image Feb 16, 2026, 01_54_01 PM.png";
import CV from "../../assets/Ahmed-Badr-FlowCV-Resume-20260214.pdf";

function Home() {
  return (
    <section className="home" id="home">
      <div className="container home-container">
        <h4>Hello I am</h4>
        <h1>Ahmed Badr</h1>
        <h4 className="text-light">Front-End Developer</h4>

        <div className="btns">
          <a href={CV} className="btn" download="Ahmed-Badr-CV.pdf">
            Download CV
          </a>
          <a href="#contact" className="btn btn-primary">
            Let's Talk
          </a>
        </div>

        <div className="home-socials">
          <a href="https://www.linkedin.com/in/ahmed-badr-707931242/" target="_blank" rel="noreferrer" aria-label="LinkedIn">
            <FaLinkedinIn />
          </a>
          <a href="https://github.com/" target="_blank" rel="noreferrer" aria-label="GitHub">
            <FaGithub />
          </a>
        </div>

        <a href="#about" className="scroll-down">
          Scroll Down
        </a>

        <div className="me">
          <img src={HeroPhoto} alt="Ahmed Badr developer portrait" />
        </div>
      </div>
    </section>
  );
}

export default Home;
