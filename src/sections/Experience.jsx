import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

function Experience() {
  return (
    <section className="section experience-section" id="experience">
      <div className="section-label"><span>03</span><p>Experience</p></div>
      <div className="experience-layout">
        <h2>Where I’m<br />contributing.</h2>
        <motion.article className="experience-card" initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.3 }}>
          <div className="experience-top"><span>Current</span><ArrowUpRight size={20} /></div>
          <h3>Development Trainee</h3>
          <p className="company">ANR Software Pvt. Ltd.</p>
          <p>Developing mobile application features and gaining hands-on experience with Flutter, Dart and modern application workflows.</p>
        </motion.article>
      </div>
    </section>
  );
}

export default Experience;