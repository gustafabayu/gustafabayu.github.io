import type { Project } from "../data/projects";

export function ProjectIndex({ projects }: { projects: Project[] }) {
  if (projects.length === 0) {
    return <p className="empty-index">No public repositories are listed yet.</p>;
  }

  return (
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
  );
}
