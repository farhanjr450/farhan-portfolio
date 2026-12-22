import {
  ArrowUpRight, Award, Braces, Code2,
  GraduationCap, Lightbulb, Mail, PenTool, Search, Send,
  BadgeCheck, Sparkles
} from "lucide-react";
import Header from "./components/Header";
import SectionLabel from "./components/SectionLabel";
import ProjectCard from "./components/ProjectCard";
import { credentials, process, projects } from "./data/portfolio";
import { useEffect, useRef, useState } from "react";
import ProjectModal from "./components/ProjectModel";

// const marqueeItems = [
//   "UI Design", "UX Thinking", "Wireframing", "Prototyping",
//   "Design Systems", "Responsive Layouts", "Developer Handoff", "Frontend Craft"
// ];

const iconMap = {
  search: Search, lightbulb: Lightbulb, pen: PenTool, code: Code2,
  graduation: GraduationCap, certificate: BadgeCheck, brackets: Braces, award: Award
};

export default function App() {
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText("farhanjr450@gmail.com");
      const button = document.querySelector(".copy-email");
      if (button) {
        button.dataset.label = "Email copied";
        window.setTimeout(() => { button.dataset.label = ""; }, 1800);
      }
    } catch { window.location.href = "mailto:farhanjr450@gmail.com"; }
  };

  const [selectedProject, setSelectedProject] = useState(null);
  const progressRef = useRef(null);

  // Active nav link (scroll-spy): highlights the section currently on screen
  useEffect(() => {
    const links = Array.from(document.querySelectorAll(".main-nav a[href^='#']"));
    if (!links.length) return;

    const setActive = (id) => {
      links.forEach((link) => {
        const on = link.getAttribute("href") === `#${id}`;
        link.classList.toggle("active", on);
        if (on) link.setAttribute("aria-current", "page");
        else link.removeAttribute("aria-current");
      });
    };

    const sections = links
      .map((link) => document.getElementById(link.getAttribute("href").slice(1)))
      .filter(Boolean);

    let locked = false;
    let lockTimer;

    // Clicking a link highlights it right away; ignore the spy while smooth-scrolling
    const onClick = (e) => {
      const link = e.target.closest(".main-nav a[href^='#']");
      if (!link) return;
      setActive(link.getAttribute("href").slice(1));
      locked = true;
      window.clearTimeout(lockTimer);
      lockTimer = window.setTimeout(() => { locked = false; }, 900);
    };
    document.addEventListener("click", onClick);

    const spy = new IntersectionObserver(
      (entries) => {
        if (locked) return;
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      // a thin band across the middle of the viewport decides the active section
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );
    sections.forEach((section) => spy.observe(section));

    // At the very bottom of the page, the last section wins
    const onScrollEnd = () => {
      if (locked) return;
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      if (atBottom && sections.length) setActive(sections[sections.length - 1].id);
    };
    window.addEventListener("scroll", onScrollEnd, { passive: true });

    setActive(sections[0]?.id ?? "home");

    return () => {
      spy.disconnect();
      document.removeEventListener("click", onClick);
      window.removeEventListener("scroll", onScrollEnd);
      window.clearTimeout(lockTimer);
    };
  }, []);

  // Scroll progress bar + reveal-on-scroll
  useEffect(() => {
    document.documentElement.classList.add("js");

    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? window.scrollY / max : 0;
      if (progressRef.current) progressRef.current.style.transform = `scaleX(${ratio})`;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      }),
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    document.querySelectorAll("[data-reveal]").forEach((el) => observer.observe(el));

    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  return (
    <>
      <div className="scroll-progress" ref={progressRef} />
      <div className="ambient ambient-a" /><div className="ambient ambient-b" />
      <Header />
      <main>
        <section className="hero page-shell" id="home">
          <div className="hero-copy">
            <div className="eyebrow"><i className="status-dot" /><span>PORTFOLIO / 2026</span><b />UI/UX & FRONTEND DESIGNER</div>
            <p className="hero-kicker">Independent digital design practice</p>
            <h1>Design with<br /><em>intent.</em></h1>
            <p className="hero-intro">I turn complex product requirements into clear, usable digital experiences.</p>
            <p className="hero-support">From user flows and wireframes to polished Figma prototypes, responsive UI systems and developer-ready handoff.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={17} /></a>
              <button className="button button-outline copy-email" onClick={copyEmail}><Mail size={16} /><span>Copy email</span></button>
            </div>
            <div className="hero-stats">
              <div><b>04</b><small>Case studies</small></div>
              <div><b>Figma<span>→</span>Code</b><small>Design to build</small></div>
              <div><b>100%</b><small>Responsive</small></div>
            </div>
          </div>
          <div className="hero-visual">
            <img src="/images/multi-ui-mockup.png" alt="A desktop and mobile product interface concept" />
            <div className="hero-orbit" aria-hidden="true" />
            <div className="floating-note"><span className="note-icon"><Sparkles size={17} /></span><span><b>Thoughtful by design</b><small>Clarity in every interaction</small></span></div>
            <div className="floating-note note-top"><span className="note-icon"><span className="status-dot" /></span><span><b>Open to new projects</b><small>Typically replies within a day</small></span></div>
            <span className="visual-caption">DESIGN · BUILD · REFINE</span>
          </div>
        </section>

        {/* <div className="marquee" aria-hidden="true">
          <div className="marquee-track">
            {[...marqueeItems, ...marqueeItems].map((item, i) => (
              <span key={i}>{item}<i>✦</i></span>
            ))}
          </div>
        </div> */}

        <section className="about-section page-shell" id="about">
          <div className="about-panel" data-reveal>

            {/* Left: photo */}
            <div className="about-media">
              <div className="about-image">
                <img
                  src="/images/profile.png"
                  alt="Mohamed Farhan - UI/UX Designer and Frontend Developer"
                />
                <span className="image-caption">
                  DESIGNER · DEVELOPER · CREATIVE THINKER
                </span>
              </div>
            </div>

            {/* Right: intro */}
            <div className="about-content">
              <SectionLabel>A LITTLE ABOUT ME</SectionLabel>

              <h2>
                Good design should feel
                <br />
                <em>simple, useful and human.</em>
              </h2>

              <p>
                I’m Mohamed Farhan, a UI/UX designer and frontend developer
                interested in turning complex ideas into calm, considered
                digital products.
              </p>

              <p>
                I enjoy the space where thoughtful design meets clean
                implementation — making sure an experience looks right,
                feels intuitive and works beautifully across devices.
              </p>

              <div className="about-stats">
                <div><b>01</b><small>Curious mindset</small></div>
                <div><b>02</b><small>Detail oriented</small></div>
                <div><b>03</b><small>Always learning</small></div>
              </div>
            </div>

            {/* Full-width: skills & tools */}
            <div className="about-skills">
              <SectionLabel>SKILLS & TOOLS</SectionLabel>

              <div className="skills-container">
                <div className="skill-category">
                  <h4>UI/UX Design</h4>
                  <ul className="tool-grid">
                    <li>UI Design</li>
                    <li>Wireframing</li>
                    <li>Prototyping</li>
                    <li>Responsive Design</li>
                    <li>Design Systems</li>
                  </ul>
                </div>

                <div className="skill-category">
                  <h4>Tools & Technologies</h4>
                  <ul className="tool-grid">
                    <li>Figma</li>
                    <li>FigJam</li>
                    <li>Miro</li>
                    <li>Git</li>
                  </ul>
                </div>

                <div className="skill-category">
                  <h4>AI Tools</h4>
                  <ul className="tool-grid">
                    <li>ChatGPT</li>
                    <li>Claude AI</li>
                    <li>GitHub Copilot</li>
                  </ul>
                </div>
              </div>
            </div>

          </div>
        </section>

        <section className="credentials-section page-shell" data-reveal>
          <SectionLabel>EDUCATION / CREDENTIALS</SectionLabel>
          <div className="credential-row">
            {credentials.map(item => {
              const Icon = iconMap[item.icon];
              return <article className="credential" key={item.title}>
                <span className="credential-icon"><Icon size={29} strokeWidth={1.65} /></span>
                <span><b>{item.title}</b><small>{item.detail}</small></span>
              </article>;
            })}
          </div>
        </section>

        <section className="process-section page-shell" id="process">
          <div className="process-intro" data-reveal>
            <SectionLabel>HOW I WORK</SectionLabel>
            <h2>A simple,<br />focused process<span>.</span></h2>
            <p>From idea to launch, I follow a clear and collaborative workflow.</p>
          </div>

          <div className="process-grid">
            {process.map(item => {
              const Icon = iconMap[item.icon];
              return <article className="process-card" key={item.number} data-reveal>
                <div className="process-icon"><Icon size={22} strokeWidth={1.8} /></div>
                <span className="process-number">{item.number}</span>
                <h3>{item.title}</h3><p>{item.text}</p>
              </article>;
            })}
          </div>
        </section>

        <section className="work-section page-shell" id="projects">
          <div className="work-heading" data-reveal>
            <div><SectionLabel>SELECTED WORK</SectionLabel><h2>Designing meaningful<br /><em>experiences.</em></h2><p>Four products, four problem spaces: real estate, retail, learning and restaurant operations. Each case study
              shows the hierarchy, flow and responsive decisions behind the screens.</p></div>
            <div className="project-grid">
              {projects.map((project) => (
                <ProjectCard
                  key={project.name}
                  project={project}
                  onViewDetails={setSelectedProject}
                />
              ))}
            </div>

            <ProjectModal
              project={selectedProject}
              onClose={() => setSelectedProject(null)}
            />

          </div>
        </section>

        <section className="contact-section page-shell" id="contact">
          <div className="contact-card" data-reveal>
            <div className="contact-orb" />
            <SectionLabel line={false}>HAVE A PROJECT IN MIND?</SectionLabel>
            <h2>Let’s make something<br /><em>meaningful.</em></h2>
            <p>Have an idea, a product challenge or an opportunity? I’d love to hear about it.</p>
            <a className="button button-light" href="mailto:farhanjr450@gmail.com">Get in touch <Send size={16} /></a>
            <span className="contact-email">farhanjr450@gmail.com</span>
          </div>
        </section>
      </main>
      <footer className="site-footer page-shell"><a className="brand footer-brand" href="#home"><span className="brand-mark">MF</span><span>Mohamed Farhan</span></a><span>Designed with intention · © 2026</span><a href="#home">Back to top ↑</a></footer>
    </>
  );
}