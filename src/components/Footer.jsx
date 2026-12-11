import { ArrowUp } from "lucide-react";

function Footer() {
  return (
    <footer className="footer">
      <a href="#home" className="footer-brand">KUSH<span>®</span></a>
      <p>Flutter & Android Developer · Noida, India</p>
      <a href="#home" className="back-to-top" aria-label="Back to top">
        <ArrowUp size={17} />
      </a>
    </footer>
  );
}

export default Footer;