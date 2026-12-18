import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { FiArrowUpRight, FiGithub, FiMaximize2, FiX } from "react-icons/fi";
import { featuredProjects } from "../data/featuredProjects";
import { profile } from "../data/portfolio";
import AiProjectPortfolio from "./AiProjectPortfolio";

const fleetOps = featuredProjects.find(({ id }) => id === "fleetops");
const projects = [fleetOps, ...featuredProjects.filter(({ id }) => id !== "fleetops")];

export default function ProjectShowcase() {
  const [preview, setPreview] = useState(null);
  const dialog = useRef(null);

  const openPreview = (project) => {
    setPreview(project);
    dialog.current.showModal();
  };

  return (
    <section
      id="projects"
      tabIndex={-1}
      className="work-section container"
      aria-labelledby="work-heading"
    >
      <div className="work-heading">
        <h2 id="work-heading">Selected work</h2>
        <a className="work-ai-link" href="#ai-projects">
          Independent AI projects <FiArrowUpRight aria-hidden="true" />
        </a>
      </div>

      <div className="project-showcase">
        {projects.map((project) => {
          const isFleetOps = project === fleetOps;
          return (
            <article
              className={`project project-case${isFleetOps ? " project-lead" : ""}`}
              key={project.id}
              id={`project-${project.id}`}
            >
              <div className="project-summary">
                <h3>{isFleetOps ? <Link to="/projects/fleetops">{project.name}</Link> : project.name}</h3>
                <p className="project-category">{project.category}</p>
                <p className="project-description">{project.description}</p>
                {project.inProgress && <p className="project-status">AI optimisation in progress</p>}
                <div className="project-actions">
                  {isFleetOps && (
                    <Link className="portfolio-button portfolio-button-primary" to="/projects/fleetops">
                      Read FleetOps case study <FiArrowUpRight aria-hidden="true" />
                    </Link>
                  )}
                  {project.source && (
                    <a
                      href={project.source}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${project.name} source code`}
                    >
                      Source code <FiArrowUpRight aria-hidden="true" />
                    </a>
                  )}
                  {!project.source && (
                    <a href={`mailto:${profile.email}?subject=${encodeURIComponent(`About ${project.name}`)}`}>
                      Discuss project <FiArrowUpRight aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
              <button
                className="project-preview"
                type="button"
                onClick={() => openPreview(project)}
                aria-label={`View ${project.name} screenshot`}
                aria-haspopup="dialog"
              >
                <img
                  src={project.image}
                  alt={project.alt}
                  width={project.width}
                  height={project.height}
                  loading="lazy"
                  decoding="async"
                />
                <span className="project-zoom" aria-hidden="true"><FiMaximize2 /></span>
              </button>
            </article>
          );
        })}
      </div>

      <AiProjectPortfolio />

      <div className="github-note">
        <p>More experiments live on GitHub.</p>
        <a href={profile.github} target="_blank" rel="noreferrer">
          <FiGithub aria-hidden="true" /> Browse repositories{" "}
          <FiArrowUpRight aria-hidden="true" />
        </a>
      </div>

      <dialog
        ref={dialog}
        className="project-dialog"
        aria-labelledby="project-preview-title"
        onClose={() => setPreview(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            const rect = event.currentTarget.getBoundingClientRect();
            if (
              event.clientX < rect.left ||
              event.clientX > rect.right ||
              event.clientY < rect.top ||
              event.clientY > rect.bottom
            )
              dialog.current.close();
          }
        }}
      >
        <div className="project-dialog-header">
          <h2 id="project-preview-title">
            {preview?.name} <span>Project screenshot</span>
          </h2>
          <button
            type="button"
            className="project-dialog-close"
            onClick={() => dialog.current.close()}
            aria-label="Close screenshot"
          >
            <FiX aria-hidden="true" />
          </button>
        </div>
        {preview && (
          <>
            <img
              src={preview.image}
              alt={preview.alt}
              width={preview.width}
              height={preview.height}
            />
            <a
              className="project-original"
              href={preview.image}
              target="_blank"
              rel="noreferrer"
            >
              Open full-resolution image <FiArrowUpRight aria-hidden="true" />
            </a>
          </>
        )}
      </dialog>
    </section>
  );
}
