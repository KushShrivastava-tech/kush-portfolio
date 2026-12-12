
import { useEffect, useState } from "react";
import { ArrowUpRight, Linkedin, Menu, X } from "lucide-react";

function Navbar() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.classList.toggle("menu-open", open);
    return () => document.body.classList.remove("menu-open");
  }, [open]);

  return (
    <nav className="navbar">
      <a href="#home" className="logo" onClick={() => setOpen(false)}>
        KUSH<span>®</span>
      </a>

      <div className={`nav-links ${open ? "nav-links-open" : ""}`}>
        <a href="#about" onClick={() => setOpen(false)}>About</a>
        <a href="#expertise" onClick={() => setOpen(false)}>Expertise</a>
        <a href="#projects" onClick={() => setOpen(false)}>Projects</a>
        <a href="#contact" onClick={() => setOpen(false)}>Contact</a>
      </div>

      <div className="nav-actions">
        <a
          href="https://www.linkedin.com/in/kush-shrivastava-73a23a2aa/"
          className="nav-linkedin"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Connect on LinkedIn"
        >
          <Linkedin size={18} />
        </a>
        <a href="#contact" className="nav-cta">
          Let's Talk <ArrowUpRight size={16} />
        </a>
      </div>

      <button
        className="mobile-menu"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
      >
        {open ? <X size={23} /> : <Menu size={23} />}
      </button>
    </nav>
  );
}

export default Navbar;
