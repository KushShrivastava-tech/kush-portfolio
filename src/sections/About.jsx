import { motion } from "framer-motion";

function About() {
  return (
    <section className="section about-section" id="about">
      <motion.div className="section-label" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }}>
        <span>01</span>
        <p>About / Profile</p>
      </motion.div>

      <div className="about-grid">
        <motion.h2 initial={{ opacity: 0, y: 35 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.25 }}>
          Building useful mobile experiences with <em>clarity.</em>
        </motion.h2>
        <motion.div className="about-copy" initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.25 }}>
          <p>I'm Kush Shrivastava, a Flutter and Android developer focused on thoughtful UI, reliable application flows and clean mobile architecture.</p>
          <p>I completed my MCA in 2025 and currently work as a Development Trainee at ANR Software Pvt. Ltd.</p>
        </motion.div>
      </div>

      <div className="profile-facts">
        <div><span>Current role</span><strong>Development Trainee</strong></div>
        <div><span>Company</span><strong>ANR Software Pvt. Ltd.</strong></div>
        <div><span>Education</span><strong>MCA · 2025</strong></div>
        <div><span>Based in</span><strong>Noida, India</strong></div>
      </div>
    </section>
  );
}

export default About;