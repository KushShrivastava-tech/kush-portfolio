import { motion } from "framer-motion";

const skills = [
  ["01", "Flutter", "Cross-platform application development"],
  ["02", "Dart", "Typed, maintainable application logic"],
  ["03", "Android / Java", "Native Android development"],
  ["04", "BLoC / Cubit", "Predictable state management"],
  ["05", "REST APIs", "Data integration and JSON parsing"],
  ["06", "Architecture", "Repository pattern and clean workflows"],
];

function Expertise() {
  return (
    <section className="section expertise-section" id="expertise">
      <div className="section-label section-label-light"><span>02</span><p>Expertise / Skills</p></div>
      <div className="expertise-heading">
        <h2>Core capabilities.</h2>
        <p>Tools and practices used to build dependable mobile products.</p>
      </div>
      <div className="skill-grid">
        {skills.map(([number, title, description], index) => (
          <motion.article className="skill-card" key={title} initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.06 }} viewport={{ once: true, amount: 0.2 }}>
            <span>{number}</span><h3>{title}</h3><p>{description}</p>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

export default Expertise;