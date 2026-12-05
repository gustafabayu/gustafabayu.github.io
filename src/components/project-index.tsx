import type { CSSProperties } from "react";
import type { Project } from "../data/projects";

const tilts = ["-1.1deg", "1.3deg", "-0.8deg", "1.4deg", "-1.2deg"];

export function ProjectWall({ projects }: { projects: Project[] }) {
  if (projects.length === 0) {
    return <p className="empty-wall">No project notices are pinned yet.</p>;
  }

  return (
    <div className="notice-wall">
      {projects.map((project, index) => (
        <div
          key={project.id}
          className="sheet-slot"
          style={{ "--tilt": tilts[index % tilts.length] } as CSSProperties}
        >
          <article className="sheet notice">
            <span className="pin" aria-hidden="true" />
            <p className="stamp">{project.category}</p>
            <h3 className="notice-name">{project.name}</h3>
            <p className="notice-desc">{project.description}</p>
            <dl className="notice-meta">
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
                className="notice-link"
                href={project.links.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                Open repository
              </a>
            )}
          </article>
        </div>
      ))}
    </div>
  );
}
