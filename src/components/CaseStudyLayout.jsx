import { useEffect } from "react";
import PropTypes from "prop-types";
import { Link } from "react-router-dom";
import { FiArrowLeft, FiArrowUpRight } from "react-icons/fi";
import { profile } from "../data/portfolio";
import "./CaseStudyLayout.css";

export default function CaseStudyLayout({ title, backTo, backLabel, children }) {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = `${title} | Kulcsár Zsolt`;
    return () => { document.title = previousTitle; };
  }, [title]);

  return (
    <div className="case-page">
      <a className="skip-link" href="#case-main">Skip to case study</a>
      <header className="case-masthead">
        <div className="case-wrap">
          <Link className="case-wordmark" to="/">Kulcsár Zsolt<span aria-hidden="true">.</span></Link>
          <Link className="case-text-link" to={backTo}>
            <FiArrowLeft aria-hidden="true" /> {backLabel}
          </Link>
        </div>
      </header>
      <main id="case-main" tabIndex={-1}>{children}</main>
      <footer className="case-footer">
        <div className="case-wrap">
          <Link className="case-text-link" to="/#projects">Selected work <FiArrowUpRight aria-hidden="true" /></Link>
          <a className="case-text-link" href={`mailto:${profile.email}`}>Contact <FiArrowUpRight aria-hidden="true" /></a>
        </div>
      </footer>
    </div>
  );
}

CaseStudyLayout.propTypes = {
  title: PropTypes.string.isRequired,
  backTo: PropTypes.string.isRequired,
  backLabel: PropTypes.string.isRequired,
  children: PropTypes.node.isRequired,
};
