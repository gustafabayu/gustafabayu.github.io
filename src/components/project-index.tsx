import type { Project, ProjectCategory } from "../data/projects";

type ProjectArchiveProps = {
  projects: Project[];
  categories: ProjectCategory[];
};

export function ProjectArchive({ projects, categories }: ProjectArchiveProps) {
  if (projects.length === 0) {
    return <p className="empty-archive">No project records are available.</p>;
  }

  const orderedProjects = categories.flatMap((category) =>
    projects.filter((project) => project.category === category.name)
  );
  const recordNumbers = new Map(
    orderedProjects.map((project, index) => [
      project.id,
      String(index + 1).padStart(2, "0"),
    ])
  );

  return (
    <div className="archive">
      {categories.map((category, index) => {
        const group = projects.filter(
          (project) => project.category === category.name
        );
        const groupTitleId = `category-${category.slug}-title`;

        return (
          <section
            key={category.slug}
            id={`category-${category.slug}`}
            className="category-group"
            aria-labelledby={groupTitleId}
          >
            <header className="group-head">
              <span className="group-code" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 id={groupTitleId}>{category.name}</h3>
              <span className="group-count">
                {group.length} {group.length === 1 ? "record" : "records"}
              </span>
            </header>

            <ol className="project-list">
              {group.map((project) => (
                <li key={project.id} className="project-row">
                  <span className="project-number" aria-hidden="true">
                    {recordNumbers.get(project.id)}
                  </span>
                  <div className="project-copy">
                    <h4 className="project-name">{project.name}</h4>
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
          </section>
        );
      })}
    </div>
  );
}
