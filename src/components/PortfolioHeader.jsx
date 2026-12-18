import { useEffect, useRef, useState } from "react";
import PropTypes from "prop-types";
import { Link } from "react-router-dom";
import { FiArrowUpRight, FiMenu, FiX } from "react-icons/fi";
import { profile } from "../data/portfolio";

const destinations = [
  ["Work", "#projects"],
  ["Independent AI projects", "#ai-projects"],
  ["About", "#about"],
  ["Contact", "#contact"],
];

export default function PortfolioHeader({ home = false }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRoot = useRef(null);
  const menuButton = useRef(null);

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

  const wordmark = <>Kulcsár Zsolt<span aria-hidden="true">.</span></>;

  return (
    <header className={home ? "hero-header" : "case-masthead hero-header"}>
      {home ? (
        <a className="wordmark" href="#home">{wordmark}</a>
      ) : (
        <Link className="wordmark" to="/">{wordmark}</Link>
      )}
      <div className="header-actions">
        <a className="header-github" href={profile.github} target="_blank" rel="noreferrer">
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
            {menuOpen ? <FiX aria-hidden="true" /> : <FiMenu aria-hidden="true" />}
          </button>
          <nav
            id="portfolio-navigation"
            className="menu-panel"
            aria-label="Main navigation"
            hidden={!menuOpen}
          >
            {destinations.map(([label, hash]) => {
              const content = <>{label} <FiArrowUpRight aria-hidden="true" /></>;
              const close = () => setMenuOpen(false);
              return home ? (
                <a key={hash} href={hash} onClick={close}>{content}</a>
              ) : (
                <Link key={hash} to={`/${hash}`} onClick={close}>{content}</Link>
              );
            })}
          </nav>
        </div>
      </div>
    </header>
  );
}

PortfolioHeader.propTypes = { home: PropTypes.bool };
