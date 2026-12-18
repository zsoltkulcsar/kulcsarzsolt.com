import { useEffect, useRef, useState } from "react";
import {
  FiArrowUpRight,
  FiGithub,
  FiLinkedin,
  FiMenu,
  FiX,
} from "react-icons/fi";
import ProjectShowcase from "../components/ProjectShowcase";
import portrait from "../assets/images/about.jpg";
import heroPortrait from "../assets/images/hero-portrait.jpg";
import { profile } from "../data/portfolio";
import usePortfolioScroll from "../hooks/usePortfolioScroll";

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRoot = useRef(null);
  const menuButton = useRef(null);
  const portfolio = useRef(null);
  const hero = useRef(null);
  const story = useRef(null);
  const chapter = usePortfolioScroll(portfolio, hero, story);
  const chapterIds = ["home", "projects", "about", "contact"];

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const animations = new Set();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(({ target, isIntersecting }) => {
          if (!isIntersecting) return;
          observer.unobserve(target);
          if (reducedMotion.matches) return;
          // A one-time entrance connects the hero to the work without hiding content.
          const animation = target.animate(
            [
              { opacity: 0, transform: "translateY(24px)" },
              { opacity: 1, transform: "translateY(0)" },
            ],
            {
              duration: 540,
              delay: 0,
              fill: "backwards",
              easing: "cubic-bezier(0.22, 1, 0.36, 1)",
            },
          );
          animations.add(animation);
          animation.onfinish = () => animations.delete(animation);
        });
      },
      { threshold: 0.12 },
    );
    document
      .querySelectorAll(".work-heading, .project, .about-grid, .contact-top")
      .forEach((element) => observer.observe(element));
    const stopMotion = () => {
      if (reducedMotion.matches)
        animations.forEach((animation) => animation.cancel());
    };
    reducedMotion.addEventListener("change", stopMotion);
    return () => {
      observer.disconnect();
      animations.forEach((animation) => animation.cancel());
      reducedMotion.removeEventListener("change", stopMotion);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const dismissOutside = (event) => {
      if (!menuRoot.current?.contains(event.target)) setMenuOpen(false);
    };
    const dismissOnEscape = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButton.current?.focus();
      }
    };
    document.addEventListener("pointerdown", dismissOutside);
    document.addEventListener("keydown", dismissOnEscape);
    return () => {
      document.removeEventListener("pointerdown", dismissOutside);
      document.removeEventListener("keydown", dismissOnEscape);
    };
  }, [menuOpen]);

  return (
    <div className="portfolio" ref={portfolio}>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <div className="header-backdrop" aria-hidden="true" />
      <header className="hero-header">
        <a className="wordmark" href="#home">
          Kulcsár Zsolt<span aria-hidden="true">.</span>
        </a>
        <div className="header-actions">
          <a
            className="header-github"
            href={profile.github}
            target="_blank"
            rel="noreferrer"
          >
            View GitHub <FiArrowUpRight aria-hidden="true" />
          </a>
          <div className="menu-root" ref={menuRoot}>
            <button
              ref={menuButton}
              className="menu-button"
              type="button"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="portfolio-navigation"
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? (
                <FiX aria-hidden="true" />
              ) : (
                <FiMenu aria-hidden="true" />
              )}
            </button>
            <nav
              id="portfolio-navigation"
              className="menu-panel"
              aria-label="Main navigation"
              hidden={!menuOpen}
            >
              <a href="#projects" onClick={() => setMenuOpen(false)}>
                Work <FiArrowUpRight aria-hidden="true" />
              </a>
              <a href="#ai-projects" onClick={() => setMenuOpen(false)}>
                Independent AI projects <FiArrowUpRight aria-hidden="true" />
              </a>
              <a href="#about" onClick={() => setMenuOpen(false)}>
                About <FiArrowUpRight aria-hidden="true" />
              </a>
              <a href="#contact" onClick={() => setMenuOpen(false)}>
                Contact <FiArrowUpRight aria-hidden="true" />
              </a>
            </nav>
          </div>
        </div>
      </header>
      <div className="section-rail" aria-label="Page sections">
        <a
          href={`#${chapterIds[chapter]}`}
          aria-label={`${chapterIds[chapter]}, section ${chapter + 1} of 4`}
          aria-current="location"
        >
          {String(chapter + 1).padStart(2, "0")}
        </a>
        <span aria-hidden="true" />
        <a href="#contact" aria-label="Contact, section 4 of 4">
          04
        </a>
      </div>
      <main id="main" tabIndex={-1}>
        <div id="home" className="home-anchor" />
        <section className="hero" aria-labelledby="hero-heading" ref={hero}>
          <div className="hero-scene">
            <div className="hero-copy">
              <p className="hello">Hello!</p>
              <h1 id="hero-heading">
                I’m <span>Zsolt,</span>
                <br />
                Software Engineer
              </h1>
              <p className="hero-description">
                I build with C# and .NET, work across the web stack, and explore
                AI engineering.
              </p>
              <a className="hero-contact" href={`mailto:${profile.email}`}>
                <span className="round-arrow">
                  <FiArrowUpRight aria-hidden="true" />
                </span>
                Let’s Talk
              </a>
            </div>
            <div className="portrait-stage">
              <div className="portrait-orbit" aria-hidden="true" />
              <div className="portrait-window">
                <img
                  src={heroPortrait}
                  width="1536"
                  height="2048"
                  alt="Zsolt outdoors with the city and river behind him"
                  fetchPriority="high"
                />
              </div>
            </div>
            <div className="hero-specialty">
              <div className="mini-portrait" aria-hidden="true">
                <img src={portrait} width="768" height="1024" alt="" />
              </div>
              <p>
                Backend at heart.
                <br />I also build <span>for the web.</span>
              </p>
            </div>
            <div className="portrait-caption">
              <strong>.NET</strong>
              <span>Backend & web</span>
            </div>
            <div className="hero-footer">
              <a
                className="hero-repository"
                href={profile.github}
                target="_blank"
                rel="noreferrer"
              >
                <FiGithub aria-hidden="true" />
                github.com/zsoltkulcsar
              </a>
              <a
                className="work-link"
                href="#projects"
                aria-label="Selected work"
              >
                <span className="scroll-mouse" aria-hidden="true">
                  <span className="scroll-wheel" />
                </span>
                <span className="scroll-label">Explore work</span>
              </a>
              <div className="hero-socials">
                <span>Find me on:</span>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub profile"
                >
                  <FiGithub aria-hidden="true" />
                </a>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn profile"
                >
                  <FiLinkedin aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </section>
        <div className="landing-hold" aria-hidden="true" />
        <div className="story-flow" ref={story}>
          <ProjectShowcase />

          <section
            id="about"
            tabIndex={-1}
            className="about-section"
            aria-labelledby="about-heading"
          >
            <div className="container about-grid">
              <div>
                <p className="section-label">.NET engineer at RebelDot</p>
                <h2 id="about-heading">About me</h2>
              </div>
              <div className="about-copy">
                <p>
                  I’m Zsolt, a .NET engineer at RebelDot. I work on backend
                  systems, build across the web stack, and have spent the past
                  year digging into AI engineering.
                </p>
                <p>
                  Before RebelDot, I worked at Endava and IT Perspectives.
                  Outside those roles, I’ve also led Pulse Blog, a project for
                  the Hungarian youth community in Romania.
                </p>
                <div className="about-links">
                  <a href={profile.linkedin} target="_blank" rel="noreferrer">
                    LinkedIn <FiArrowUpRight aria-hidden="true" />
                  </a>
                  <a href={profile.github} target="_blank" rel="noreferrer">
                    GitHub <FiArrowUpRight aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </section>
          <footer
            id="contact"
            tabIndex={-1}
            className="contact-section"
            aria-labelledby="contact-heading"
          >
            <div className="container">
              <div className="contact-top">
                <p id="contact-heading">Have something in mind?</p>
                <a className="contact-email" href={`mailto:${profile.email}`}>
                  Let’s talk <FiArrowUpRight aria-hidden="true" />
                </a>
                <a className="email-address" href={`mailto:${profile.email}`}>
                  {profile.email}
                </a>
              </div>
              <div className="footer-bottom">
                <span>© {new Date().getFullYear()} Kulcsár Zsolt</span>
                <div className="contact-links">
                  <a href={profile.github} target="_blank" rel="noreferrer">
                    GitHub <FiArrowUpRight aria-hidden="true" />
                  </a>
                  <a href={profile.linkedin} target="_blank" rel="noreferrer">
                    LinkedIn <FiArrowUpRight aria-hidden="true" />
                  </a>
                  <a href="#home">Back to top ↑</a>
                </div>
              </div>
            </div>
          </footer>
        </div>
      </main>
    </div>
  );
}
