import PropTypes from "prop-types";
import { Link } from "react-router-dom";
import { FiArrowLeft, FiArrowUpRight } from "react-icons/fi";
import { profile } from "../data/portfolio";
import PortfolioHeader from "./PortfolioHeader";
import "./CaseStudyLayout.css";

export default function CaseStudyLayout({ backTo, backLabel, children }) {
  return (
    <div className="case-page">
      <a className="skip-link" href="#case-main">Skip to case study</a>
      <PortfolioHeader />
      <main id="case-main" tabIndex={-1}>
        <div className="case-wrap case-return">
          <Link className="case-text-link" to={backTo}>
            <FiArrowLeft aria-hidden="true" /> {backLabel}
          </Link>
        </div>
        {children}
      </main>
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
  backTo: PropTypes.string.isRequired,
  backLabel: PropTypes.string.isRequired,
  children: PropTypes.node.isRequired,
};
