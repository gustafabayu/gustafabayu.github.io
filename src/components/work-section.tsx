import type { Project } from "../data/projects";

export function WorkSection({ projects }: { projects: Project[] }) {
  return (
    <section id="work" className="work" aria-labelledby="work-title">
      <div className="shell">
        <div className="section-head">
          <p className="eyebrow">Selected work</p>
          <h2 id="work-title">Read the code before we talk.</h2>
          <p className="section-count">
            {String(projects.length).padStart(2, "0")} projects
          </p>
        </div>
        {projects.length === 0 ? (
          <p className="empty-index">No public repositories are listed yet.</p>
        ) : (
          <ol className="project-index">
            {projects.map((project, index) => (
              <li key={project.id} className="project-row">
                <span className="project-num" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="project-main">
                  <div className="project-title-line">
                    <h3 className="project-name">{project.name}</h3>
                    <span className="project-category">{project.category}</span>
                  </div>
                  <p className="project-desc">{project.description}</p>
                </div>
                <dl className="project-meta">
                  <div>
                    <dt>Role</dt>
                    <dd>{project.role}</dd>
                  </div>
                  <div>
                    <dt>Stack</dt>
                    <dd>{project.technologies.join(" / ")}</dd>
                  </div>
                  {project.outcome && (
                    <div>
                      <dt>Outcome</dt>
                      <dd>{project.outcome}</dd>
                    </div>
                  )}
                </dl>
                {project.links.github && (
                  <a
                    className="project-link"
                    href={project.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Repository
                  </a>
                )}
              </li>
            ))}
          </ol>
        )}
      </div>
    </section>
  );
}
