import { motion } from "framer-motion";
import { ArrowUpRight, Linkedin, Mail, MapPin, Phone } from "lucide-react";

function Contact() {
  return (
    <section className="section contact-section" id="contact">
      <div className="section-label section-label-light"><span>05</span><p>Contact</p></div>
      <motion.div className="contact-grid" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.25 }}>
        <h2>Let’s build<br /><em>what’s next.</em></h2>
        <div className="contact-copy">
          <p>Open to mobile development opportunities and conversations about Flutter, Android and digital products.</p>
          <div className="contact-location"><MapPin size={18} /><span>Noida, India</span></div>
          <div className="contact-details">
            <a href="mailto:kushshrivastava685@gmail.com">
              <Mail size={17} />
              <span>kushshrivastava685@gmail.com</span>
            </a>
            <a href="tel:+918052993746">
              <Phone size={17} />
              <span>+91 8052993746</span>
            </a>
            <a
              href="https://www.linkedin.com/in/kush-shrivastava-73a23a2aa/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Linkedin size={17} />
              <span>Connect on LinkedIn</span>
            </a>
          </div>
          <a href="#home" className="contact-button">Back to home <ArrowUpRight size={17} /></a>
        </div>
      </motion.div>
    </section>
  );
}

export default Contact;