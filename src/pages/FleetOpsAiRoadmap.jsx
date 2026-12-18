import CaseStudyLayout from "../components/CaseStudyLayout";
import ProjectBrief from "../components/ProjectBrief";
import { fleetOpsAiProjects } from "../data/aiProjects";

export default function FleetOpsAiRoadmap() {
  return (
    <CaseStudyLayout title="FleetOps AI roadmap" backTo="/projects/fleetops" backLabel="FleetOps case study">
      <header className="case-hero case-wrap case-hero-brief">
        <h1>FleetOps AI roadmap</h1>
        <p className="case-lead">Six designs for the office app, driver PWA, and FleetOps knowledge base. Benchmark results are pending.</p>
      </header>
      <div className="case-reading case-wrap">
        <aside className="case-sidebar">
          <nav aria-label="FleetOps AI projects">
            <p>On this page</p>
            {fleetOpsAiProjects.map((project) => <a key={project.id} href={`#${project.id}`}>{project.name}</a>)}
          </nav>
        </aside>
        <div className="case-article">
          {fleetOpsAiProjects.map((project) => <ProjectBrief key={project.id} project={project} roadmap />)}
        </div>
      </div>
    </CaseStudyLayout>
  );
}
