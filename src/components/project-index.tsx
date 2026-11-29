"use client";

import { useState } from "react";
import type { Project } from "../data/projects";

type ProjectIndexProps = {
  projects: Project[];
};

export function ProjectIndex({ projects }: ProjectIndexProps) {
  const [activeProjectId, setActiveProjectId] = useState<string | null>(
    projects[0]?.id ?? null
  );

  if (projects.length === 0) {
    return <p className="empty-projects">No project records are available.</p>;
  }

  return (
    <ol className="project-leaves" aria-label="Project records">
      {projects.map((project) => {
        const isOpen = project.id === activeProjectId;
        const panelId = `leaf-${project.id}`;

        return (
          <li
            key={project.id}
            className={`project-leaf${isOpen ? " is-open" : ""}`}
          >
            <button
              type="button"
              className="leaf-toggle"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() =>
                setActiveProjectId(isOpen ? null : project.id)
              }
            >
              <span className="leaf-title">
                <span className="leaf-name">{project.name}</span>
                <span className="leaf-category">{project.category}</span>
              </span>
              <span className="leaf-stack">
                {project.technologies.map((technology) => (
                  <span key={technology}>{technology}</span>
                ))}
              </span>
              <span className="leaf-cue">
                {isOpen ? "Fold" : "Unfold"}
                <svg aria-hidden="true" viewBox="0 0 20 20">
                  <path d="M4 10h11M10 4l6 6-6 6" />
                </svg>
              </span>
            </button>

            <div className="leaf-fold" id={panelId} inert={isOpen ? undefined : true}>
              <div className="leaf-fold-inner">
                <div className="leaf-detail">
                  <p className="leaf-description">{project.description}</p>
                  <dl className="leaf-facts">
                    <div>
                      <dt>Role</dt>
                      <dd>{project.role}</dd>
                    </div>
                    <div>
                      <dt>Stack</dt>
                      <dd>
                        <ul className="leaf-tech" aria-label="Technology stack">
                          {project.technologies.map((technology) => (
                            <li key={technology}>{technology}</li>
                          ))}
                        </ul>
                      </dd>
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
                      className="leaf-source"
                      href={project.links.github}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Open source repository
                      <svg aria-hidden="true" viewBox="0 0 20 20">
                        <path d="M4 10h11M10 4l6 6-6 6" />
                      </svg>
                    </a>
                  )}
                </div>
              </div>
            </div>
          </li>
        );
      })}
    </ol>
  );
}