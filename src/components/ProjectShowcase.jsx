import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { FiArrowUpRight, FiGithub, FiMaximize2, FiX } from "react-icons/fi";
import { featuredProjects } from "../data/featuredProjects";
import { profile } from "../data/portfolio";
import AiProjectPortfolio from "./AiProjectPortfolio";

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
        <div className="work-project-links">
          <Link className="work-ai-link" to="/projects/fleetops">
            FleetOps case study <FiArrowUpRight aria-hidden="true" />
          </Link>
          <a className="work-ai-link" href="#ai-projects">
            Independent AI projects <FiArrowUpRight aria-hidden="true" />
          </a>
        </div>
      </div>

      <div className="project-showcase">
        {featuredProjects.map((project) => (
          <article
            className="project project-case"
            key={project.id}
            id={`project-${project.id}`}
          >
            <header className="project-case-heading">
              <div>
                <p className="project-category">{project.category}</p>
                <h3>
                  {project.id === "fleetops" ? (
                    <Link to="/projects/fleetops">{project.name}</Link>
                  ) : project.name}
                </h3>
              </div>
              {project.inProgress && (
                <p className="project-status">AI optimisation in progress</p>
              )}
            </header>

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
              <span className="project-zoom" aria-hidden="true">
                <FiMaximize2 /> View screenshot
              </span>
            </button>

            <div className="project-case-body">
              <div className="project-summary">
                <h4>{project.headline}</h4>
                <p>{project.description}</p>
                <ul
                  className="project-capabilities"
                  aria-label={`${project.name} focus areas`}
                >
                  {project.capabilities.map((capability) => (
                    <li key={capability}>{capability}</li>
                  ))}
                </ul>
              </div>
              <div
                className={`project-focus${project.inProgress ? " project-roadmap" : ""}`}
              >
                <h4>{project.focusLabel}</h4>
                <p>{project.focus}</p>
                <div className="project-actions">
                  {project.id === "fleetops" && (
                    <Link className="fleetops-case-link" to="/projects/fleetops">
                      Read FleetOps case study <FiArrowUpRight aria-hidden="true" />
                    </Link>
                  )}
                  <a
                    href={`mailto:${profile.email}?subject=${encodeURIComponent(`About ${project.name}`)}`}
                  >
                    Discuss project <FiArrowUpRight aria-hidden="true" />
                  </a>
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
                </div>
              </div>
            </div>
          </article>
        ))}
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
