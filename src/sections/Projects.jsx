import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    number: "01",
    title: "Cafe Menu & Ordering",
    type: "Mobile application",
    description: "A complete cafe ordering experience with product discovery, category filters, sorting, cart, authentication and offline caching.",
    tech: ["Flutter", "Dart", "Cubit", "REST API"],
    className: "project-cafe",
    url: "https://github.com/KushShrivastava-tech/cafe-menu-ordering-app",
  },
  {
    number: "02",
    title: "Employee Management",
    type: "Android / Flutter",
    description: "Employee information, leave workflows, notifications and role-based application experiences.",
    tech: ["Android", "Java", "Flutter"],
    className: "project-employee",
  },
  {
    number: "03",
    title: "Restaurant Management",
    type: "Mobile application",
    description: "Restaurant-focused mobile UI and application workflows designed for clear, practical usage.",
    tech: ["Flutter", "Dart", "Mobile UI"],
    className: "project-restaurant",
  },
];

function PhoneMockup({ variant }) {
  return (
    <div className={`phone-mockup ${variant}`} aria-label="Mobile application preview">
      <div className="phone-speaker" />
      <div className="phone-screen">
        <div className="phone-status"><span>9:41</span><span>•••</span></div>
        <div className="phone-nav"><span>◀</span><strong>{variant === "project-cafe" ? "Menu" : variant === "project-employee" ? "Team" : "Tables"}</strong><span>···</span></div>
        <div className="phone-feature">
          <span />
          <div />
        </div>
        <div className="phone-chips"><span /><span /><span /></div>
        <div className="phone-list">
          <article><i /><div><b /><b /></div></article>
          <article><i /><div><b /><b /></div></article>
          <article><i /><div><b /><b /></div></article>
        </div>
      </div>
    </div>
  );
}

function Projects() {
  return (
    <section className="section projects-section" id="projects">
      <div className="section-label"><span>04</span><p>Selected Projects</p></div>

      <div className="projects-heading">
        <h2>Selected work.</h2>
        <p>Mobile products built around practical workflows and clear interfaces.</p>
      </div>

      <div className="project-list">
        {projects.map((project, index) => (
          <motion.article className="project-row" key={project.title} initial={{ opacity: 0, y: 35 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ delay: index * 0.05 }}>
            <div className="project-info">
              <div className="project-number">{project.number}</div>
              <div>
                <p className="project-type">{project.type}</p>
                <h3>{project.title}</h3>
                <p className="project-description">{project.description}</p>
                <div className="project-tech">{project.tech.map((item) => <span key={item}>{item}</span>)}</div>
              </div>
              {project.url ? (
                <a
                  className="project-link"
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View ${project.title} on GitHub`}
                >
                  <ArrowUpRight className="project-arrow" size={25} />
                </a>
              ) : (
                <ArrowUpRight className="project-arrow project-arrow-static" size={25} />
              )}
            </div>
            <div className={`project-visual ${project.className}`}>
              <PhoneMockup variant={project.className} />
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

export default Projects;