import { ArrowUp, Linkedin } from "lucide-react";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-links">
        <a href="#home" className="footer-brand">KUSH<span>®</span></a>
        <a
          href="https://www.linkedin.com/in/kush-shrivastava-73a23a2aa/"
          className="footer-linkedin"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Connect on LinkedIn"
        >
          <Linkedin size={16} />
          LinkedIn
        </a>
      </div>
      <p>Flutter & Android Developer · Noida, India</p>
      <a href="#home" className="back-to-top" aria-label="Back to top">
        <ArrowUp size={17} />
      </a>
    </footer>
  );
}

export default Footer;