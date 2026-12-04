import { Menu, X } from "lucide-react";
import { useState, useEffect } from "react";

const links = [
  ["About", "#about"],
  ["How I work", "#process"],
  ["Projects", "#projects"],
  ["Contact", "#contact"]
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition =
        window.scrollY + window.innerHeight * 0.35;

      let currentSection = "";

      links.forEach(([, href]) => {
        const section = document.querySelector(href);

        if (section) {
          const sectionTop =
            section.getBoundingClientRect().top + window.scrollY;

          if (scrollPosition >= sectionTop) {
            currentSection = href;
          }
        }
      });

      // Keep Contact active when reaching the bottom of the page
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 10;

      if (atBottom) {
        currentSection = "#contact";
      }

      setActive(currentSection);
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true
    });

    window.addEventListener("resize", handleScroll);

    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  const handleNavigation = (href) => {
    setActive(href);
    setOpen(false);
  };

  return (
    <header className="site-header">

      {/* Brand */}
      <a
        className="brand"
        href="#home"
        aria-label="Mohamed Farhan home"
        onClick={() => {
          setActive("");
          setOpen(false);
        }}
      >
        <span className="brand-mark">MF</span>
        <span>Mohamed Farhan</span>
      </a>

      {/* Navigation */}
      <nav
        className={open ? "main-nav is-open" : "main-nav"}
        aria-label="Main navigation"
      >
        {links.map(([label, href]) => (
          <a
            key={href}
            href={href}
            className={active === href ? "active" : ""}
            aria-current={active === href ? "location" : undefined}
            onClick={() => handleNavigation(href)}
          >
            {label}
          </a>
        ))}
      </nav>

      {/* Header Right */}
      <div className="header-right">
        <span className="availability">
          <i />
          Available
        </span>

        <button
          className="menu-button"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

    </header>
  );
}