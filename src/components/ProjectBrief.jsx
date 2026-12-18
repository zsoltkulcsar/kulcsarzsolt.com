import PropTypes from "prop-types";
import { FiArrowUpRight, FiGithub } from "react-icons/fi";
import { profile } from "../data/portfolio";

export default function ProjectBrief({ project, roadmap = false }) {
  return (
    <section className="case-section" id={project.id} aria-label={roadmap ? undefined : "Project brief"}>
      {roadmap && (
        <>
          <h2>{project.name}</h2>
          <p className="case-brief-summary">{project.summary}</p>
        </>
      )}
      <dl className="case-rows">
        <div><dt>Problem</dt><dd>{project.problem}</dd></div>
        <div><dt>Proposed design</dt><dd>{project.approach}</dd></div>
        <div><dt>Evaluation plan</dt><dd>{project.evaluation}</dd></div>
        {project.next && <div><dt>Stretch goal</dt><dd>{project.next}</dd></div>}
      </dl>
      <a
        className="case-text-link case-source"
        href={`${profile.github}/${project.id}`}
        target="_blank"
        rel="noreferrer"
        aria-label={`${project.name} on GitHub`}
      >
        <FiGithub aria-hidden="true" /> Project repository <FiArrowUpRight aria-hidden="true" />
      </a>
    </section>
  );
}

ProjectBrief.propTypes = {
  project: PropTypes.shape({
    id: PropTypes.string.isRequired,
    name: PropTypes.string.isRequired,
    summary: PropTypes.string.isRequired,
    problem: PropTypes.string.isRequired,
    approach: PropTypes.string.isRequired,
    evaluation: PropTypes.string.isRequired,
    next: PropTypes.string,
  }).isRequired,
  roadmap: PropTypes.bool,
};
