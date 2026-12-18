import { Link } from "react-router-dom";
import { FiArrowDown, FiArrowRight, FiArrowUpRight, FiGithub } from "react-icons/fi";
import CaseStudyLayout from "../components/CaseStudyLayout";
import { featuredProjects } from "../data/featuredProjects";
import { fleetOpsCaseStudy as study } from "../data/fleetOpsCaseStudy";

const fleetOps = featuredProjects.find((project) => project.id === "fleetops");
const sections = [
  ["problem", "Problem & users"],
  ["workflow", "Workflow & requirements"],
  ["architecture", "System design"],
  ["decisions", "Design decisions"],
  ["verification", "Testing & delivery"],
  ["outcomes", "Outcomes"],
  ["ai-roadmap", "AI roadmap"],
];

export default function FleetOpsCaseStudy() {
  return (
    <CaseStudyLayout title="FleetOps case study" backTo="/#project-fleetops" backLabel="Back to work">
      <header className="case-hero case-wrap case-hero-fleet">
        <div>
          <h1>FleetOps</h1>
          <p className="case-deck">One system for the office and the road</p>
          <p className="case-lead">{study.summary}</p>
          <dl className="case-meta">
            <div><dt>Product</dt><dd>Office web app + driver PWA</dd></div>
            <div><dt>Stack</dt><dd>ASP.NET Core, PostgreSQL, TypeScript</dd></div>
          </dl>
          <div className="case-actions">
            <a className="portfolio-button portfolio-button-primary" href="#problem">Read the case study <FiArrowDown aria-hidden="true" /></a>
            <a className="portfolio-button" href={fleetOps.source} target="_blank" rel="noreferrer"><FiGithub aria-hidden="true" /> Source code</a>
            <Link className="case-text-link case-direct-roadmap" to="/projects/fleetops/ai">AI roadmap <FiArrowRight aria-hidden="true" /></Link>
          </div>
        </div>
        <figure className="case-figure">
          <img src={fleetOps.image} width={fleetOps.width} height={fleetOps.height} alt={fleetOps.alt} fetchPriority="high" />
          <figcaption>
            <span>FleetOps office app with demo data</span>
            <a href={fleetOps.image} target="_blank" rel="noreferrer" aria-label="Open full-size FleetOps screenshot">
              Full size <FiArrowUpRight aria-hidden="true" />
            </a>
          </figcaption>
        </figure>
      </header>

      <div className="case-reading case-wrap">
        <aside className="case-sidebar">
          <nav aria-label="Case study contents">
            <p>On this page</p>
            {sections.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}
          </nav>
        </aside>
        <article className="case-article" aria-label="FleetOps case study">
          <section className="case-section" id="problem">
            <h2>Fleet issues surfaced too late</h2>
            <p>Phone calls and paper can get a driver through one shift. The office needs a record that lasts across shifts, especially when a defect, document expiry, or absence changes tomorrow’s plan. Re-entering approved hours for payroll adds another chance for error.</p>
            <h3>Who needs what</h3>
            <dl className="case-rows">
              {study.users.map(({ role, goal, workflow }) => (
                <div key={role}><dt>{role}</dt><dd>{goal}<span>{workflow}</span></dd></div>
              ))}
            </dl>
          </section>

          <section className="case-section" id="workflow">
            <h2>From roadside report to office follow-up</h2>
            <p>A phone report depends on someone answering, remembering the issue, and handing it over. In FleetOps the driver’s report becomes a record the office can acknowledge and follow through.</p>
            <ol className="case-flow">
              {study.defectFlow.map(({ title, detail }) => <li key={title}><h3>{title}</h3><p>{detail}</p></li>)}
            </ol>
            <h3>Acceptance criteria</h3>
            <dl className="case-rows">
              {study.requirements.map(({ title, detail }) => <div key={title}><dt>{title}</dt><dd>{detail}</dd></div>)}
            </dl>
          </section>

          <section className="case-section" id="architecture">
            <h2>Two clients, one modular API</h2>
            <p>The office and driver apps share an API contract. Each backend module owns its domain rules and exposes contracts for other modules. Notifications use adapters so the demo can exercise the entire workflow without live providers.</p>
            <ol className="case-architecture" aria-label="Request path">
              {study.architecture.map(({ title, detail }) => <li key={title}><h3>{title}</h3><p>{detail}</p></li>)}
            </ol>
            <a className="case-text-link case-source" href={`${fleetOps.source}/blob/main/src/Modules/README.md`} target="_blank" rel="noreferrer">Module boundaries in the repository <FiArrowUpRight aria-hidden="true" /></a>
          </section>

          <section className="case-section" id="decisions">
            <h2>Six engineering decisions</h2>
            <div className="case-decisions">
              {study.decisions.map(({ title, reason, tradeoff }) => (
                <div key={title}><h3>{title}</h3><p>{reason}</p><p><strong>Trade-off</strong> {tradeoff}</p></div>
              ))}
            </div>
          </section>

          <section className="case-section" id="verification">
            <h2>How changes are verified</h2>
            <p>Backend integration tests use PostgreSQL through Testcontainers. Architecture tests enforce module boundaries. Playwright covers office and driver workflows, including vehicle defects, notifications, absences, and payroll.</p>
            <p>The AI-assisted delivery process starts with a written story and acceptance criteria. An agent implements it on a branch. Review checks the build, tests, migration state, and generated client before a change merges. GitHub Actions repeats the checks for deployment.</p>
            <a className="case-text-link case-source" href={`${fleetOps.source}/blob/main/.github/workflows/ci.yml`} target="_blank" rel="noreferrer">View the CI workflow <FiArrowUpRight aria-hidden="true" /></a>
          </section>

          <section className="case-section" id="outcomes">
            <h2>What the demo demonstrates</h2>
            <p>The demo brings office planning and offline driver reporting together over an API with 15 feature modules. Staff can act on driver reports, see readiness issues, and export approved timesheets.</p>
            <p>Business impact is still to be measured. Useful baselines are time spent on payroll preparation, elapsed time from defect reporting to acknowledgement, and the share of documents renewed before expiry.</p>
          </section>

          <section className="case-section case-next" id="ai-roadmap">
            <h2>FleetOps AI roadmap</h2>
            <p>Six design briefs cover document search, dispatcher assistance, fleet queries, driver voice reports, handover photos, and route optimisation. Each includes a proposed workflow and a plan for testing it.</p>
            <Link className="portfolio-button portfolio-button-primary" to="/projects/fleetops/ai">Explore the AI roadmap <FiArrowRight aria-hidden="true" /></Link>
          </section>
        </article>
      </div>
    </CaseStudyLayout>
  );
}
