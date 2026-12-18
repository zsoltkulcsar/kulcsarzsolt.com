import { Navigate, useParams } from "react-router-dom";
import CaseStudyLayout from "../components/CaseStudyLayout";
import ProjectBrief from "../components/ProjectBrief";
import { independentAiProjects } from "../data/aiProjects";

export default function AiProjectCaseStudy() {
  const { projectId } = useParams();
  const project = independentAiProjects.find(({ id }) => id === projectId);

  if (!project) return <Navigate to="/#ai-projects" replace />;

  return (
    <CaseStudyLayout title={project.name} backTo="/#ai-projects" backLabel="All independent AI projects">
      <header className="case-hero case-wrap case-hero-brief">
        <h1>{project.name}</h1>
        <p className="case-lead">{project.summary}</p>
        <p className="case-note">Design brief. Implementation and benchmark results are pending.</p>
      </header>
      <div className="case-wrap case-single-project">
        <ProjectBrief project={project} />
      </div>
    </CaseStudyLayout>
  );
}
