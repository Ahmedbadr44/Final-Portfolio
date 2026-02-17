import React from "react";
import "./Skills.css";

import CssIcon from "../../assets/css3.svg";
import JsIcon from "../../assets/javascript.svg";
import ReactIcon from "../../assets/react.svg";
import TailwindIcon from "../../assets/tailwindcss.svg";
import NodeIcon from "../../assets/nodejs.svg";
import FigmaIcon from "../../assets/figma.svg";
import ExpressIcon from "../../assets/expressjs.svg";
import MongoIcon from "../../assets/mongodb.svg";

const skills = [
  { name: "CSS", subtitle: "User Interface", icon: CssIcon },
  { name: "JavaScript", subtitle: "Interaction", icon: JsIcon },
  { name: "React", subtitle: "Framework", icon: ReactIcon },
  { name: "TailwindCSS", subtitle: "User Interface", icon: TailwindIcon },
  { name: "NodeJS", subtitle: "Web Server", icon: NodeIcon },
  { name: "Figma", subtitle: "Design tool", icon: FigmaIcon },
  { name: "ExpressJS", subtitle: "Node Framework", icon: ExpressIcon },
  { name: "MongoDB", subtitle: "Database", icon: MongoIcon }
];

function Skills() {
  return (
    <section className="skills" id="skills">
      <div className="skills-title">
        <h5>What Skills I Have</h5>
        <h2>My Experience</h2>
      </div>

      <div className="container skills-grid">
        {skills.map((skill) => (
          <article className="skill-card" key={skill.name}>
            <div className="skill-icon-wrap">
              <img src={skill.icon} alt={skill.name} className="skill-icon" />
            </div>
            <div className="skill-info">
              <h4>{skill.name}</h4>
              <small>{skill.subtitle}</small>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Skills;
