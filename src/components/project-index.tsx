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
    return <p className="empty-records">No project records are available.</p>;
  }

  return (
    <ol className="record-list" aria-label="Project records">
      {projects.map((project, index) => {
        const isOpen = project.id === activeProjectId;
        const panelId = `record-${project.id}`;

        return (
          <li
            key={project.id}
            className={`record${isOpen ? " is-open" : ""}`}
          >
            <button
              type="button"
              className="record-toggle"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() =>
                setActiveProjectId(isOpen ? null : project.id)
              }
            >
              <span className="record-callno" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="record-head">
                <span className="record-name">{project.name}</span>
                <span className="record-category">{project.category}</span>
              </span>
              <span className="record-stack">
                {project.technologies.map((technology) => (
                  <span key={technology}>{technology}</span>
                ))}
              </span>
              <span className="record-cue">
                {isOpen ? "Return card" : "Pull card"}
                <svg aria-hidden="true" viewBox="0 0 20 20">
                  <path d="M5 8l5 5 5-5" />
                </svg>
              </span>
            </button>

            <div
              className="record-fold"
              id={panelId}
              inert={isOpen ? undefined : true}
            >
              <div className="record-fold-inner">
                <div className="record-detail">
                  <p className="field-label">Card notes</p>
                  <p className="record-description">{project.description}</p>
                  <dl className="record-facts">
                    <div>
                      <dt>Role</dt>
                      <dd>{project.role}</dd>
                    </div>
                    <div>
                      <dt>Stack</dt>
                      <dd>
                        <ul className="record-tech" aria-label="Technology stack">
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
                      className="source-action"
                      href={project.links.github}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Open source repository
                    </a>
                  )}
                </div>
              </div>
            </div>

            <span className="card-hole" aria-hidden="true" />
          </li>
        );
      })}
    </ol>
  );
}
