import { Link } from "react-router-dom";
import { FiArrowUpRight } from "react-icons/fi";
import { independentAiProjects } from "../data/aiProjects";
import "./AiProjectPortfolio.css";

export default function AiProjectPortfolio() {
  return (
    <section className="ai-portfolio" id="ai-projects" aria-labelledby="ai-heading">
      <header className="ai-index-heading">
        <h3 id="ai-heading">Independent AI projects</h3>
        <p>Design briefs and evaluation plans</p>
      </header>
      <ul className="ai-index-list">
        {independentAiProjects.map((project) => (
          <li key={project.id}>
            <Link to={`/projects/${project.id}`}>
              <span className="ai-index-area">{project.area}</span>
              <span className="ai-index-name">{project.name}</span>
              <FiArrowUpRight aria-hidden="true" />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
