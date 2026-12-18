import PropTypes from "prop-types";
import { FiArrowUpRight, FiChevronDown, FiGithub } from "react-icons/fi";
import { aiProjects } from "../data/aiProjects";
import { profile } from "../data/portfolio";
import "./AiProjectPortfolio.css";

const caseStudies = aiProjects.slice(0, 3);
const projectIndex = aiProjects.slice(caseStudies.length);

function RepositoryLink({ project }) {
  return (
    <a
      className="ai-repository"
      href={`${profile.github}/${project.id}`}
      target="_blank"
      rel="noreferrer"
      aria-label={`${project.name} on GitHub`}
    >
      <FiGithub aria-hidden="true" />
      GitHub <FiArrowUpRight aria-hidden="true" />
    </a>
  );
}

RepositoryLink.propTypes = {
  project: PropTypes.shape({
    id: PropTypes.string.isRequired,
    name: PropTypes.string.isRequired,
  }).isRequired,
};

export default function AiProjectPortfolio() {
  return (
    <section className="ai-portfolio" id="ai-projects" aria-labelledby="ai-heading">
      <div className="ai-portfolio-main">
        <div className="ai-intro">
          <h3 id="ai-heading">AI engineering projects</h3>
          <p>
            Each case study covers the workflow, design decisions, and how I’ll
            evaluate it. Implementation and benchmark results are pending.
          </p>
        </div>
        <div className="ai-case-studies">
          {caseStudies.map((project) => (
            <details className="ai-study" name="ai-case-study" key={project.id}>
              <summary>
                <span className="ai-study-copy">
                  <span className="ai-project-area">{project.area}</span>
                  <span className="ai-study-title">{project.name}</span>
                  <span className="ai-project-summary">{project.summary}</span>
                </span>
                <FiChevronDown className="ai-chevron" aria-hidden="true" />
              </summary>
              <div className="ai-case-content">
                <h4>Problem</h4>
                <p>{project.problem}</p>
                <h4>Proposed design</h4>
                <p>{project.approach}</p>
                <h4>How I’ll measure it</h4>
                <p>{project.evaluation}</p>
                <h4>Stretch goal</h4>
                <p>{project.next}</p>
                <RepositoryLink project={project} />
              </div>
            </details>
          ))}
        </div>
      </div>
      <details className="ai-project-index">
        <summary>
          <span>Explore {projectIndex.length} more project briefs</span>
          <FiChevronDown className="ai-chevron" aria-hidden="true" />
        </summary>
        <ul>
          {projectIndex.map((project) => (
            <li key={project.id}>
              <div>
                <h4>{project.name}</h4>
                <p>{project.summary}</p>
              </div>
              <RepositoryLink project={project} />
            </li>
          ))}
        </ul>
      </details>
    </section>
  );
}
