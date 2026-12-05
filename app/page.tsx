import { ProjectArchive } from "../src/components/project-index";
import { projectCategories, projects } from "../src/data/projects";

export default function Home() {
  return (
    <div className="archive-site">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>

      <header className="site-header">
        <div className="header-inner">
          <a className="wordmark" href="#home" aria-label="Gustafa Bayu, home">
            <span className="wordmark-mark" aria-hidden="true">
              GB
            </span>
            <span className="wordmark-text">Gustafa Bayu</span>
          </a>
          <nav className="site-nav" aria-label="Primary navigation">
            <a href="#work">Work</a>
            <a href="#building">Practice</a>
            <a href="#about">About</a>
          </nav>
          <a className="header-cta" href="#contact">
            Start a conversation
          </a>
        </div>
      </header>

      <main id="main-content">
        <section id="home" className="hero" aria-labelledby="opening-title">
          <div className="hero-grid">
            <div className="hero-copy">
              <p className="eyebrow">Application developer / Portfolio archive</p>
              <h1 id="opening-title">
                Built in <em>layers.</em>
                <br />
                Made to <em>work.</em>
              </h1>
              <p className="hero-intro">
                Application developer focused on backend systems, APIs, and web
                applications, with more than 10 years of professional experience.
              </p>
              <div className="hero-actions">
                <a
                  className="primary-action"
                  href="https://linkedin.com/in/gustafabayu"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Start a project conversation
                </a>
                <a className="text-action" href="#work">
                  Open the archive
                </a>
              </div>
            </div>

            <aside className="archive-index" aria-labelledby="index-title">
              <div className="index-head">
                <h2 id="index-title">Archive index</h2>
                <span className="index-total">
                  {String(projects.length).padStart(2, "0")} records
                </span>
              </div>
              <ol className="index-list">
                {projectCategories.map((category, index) => (
                  <li key={category.slug}>
                    <a href={`#category-${category.slug}`}>
                      <span className="index-code">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="index-name">{category.name}</span>
                      <span className="index-count">
                        {String(category.count).padStart(2, "0")}
                      </span>
                    </a>
                  </li>
                ))}
              </ol>
              <p className="index-note">
                Every record links to its public repository.
              </p>
            </aside>
          </div>
        </section>

        <section id="work" className="work-section" aria-labelledby="work-title">
          <div className="section-inner">
            <div className="section-head">
              <p className="eyebrow">Work</p>
              <div className="section-title-row">
                <h2 id="work-title">Selected work, by category</h2>
                <p className="section-note">
                  {projects.length} records / {projectCategories.length} categories
                </p>
              </div>
              <p className="section-lead">
                Scan the archive by category. Each row states the role, the stack,
                and the confirmed outcome where one exists.
              </p>
            </div>
            <ProjectArchive projects={projects} categories={projectCategories} />
          </div>
        </section>

        <section id="building" className="practice-section" aria-labelledby="practice-title">
          <div className="section-inner practice-grid">
            <div className="practice-head">
              <p className="eyebrow">Practice</p>
              <h2 id="practice-title">Building beyond client work.</h2>
            </div>
            <div className="practice-body">
              <p className="practice-lead">
                I find real problems, validate an idea, ship a small first
                version, and learn from the people who use it.
              </p>
              <div className="practice-focus">
                <h3>Currently exploring</h3>
                <ul>
                  <li>Developer tools</li>
                  <li>Workflow automation</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="about-section" aria-labelledby="about-title">
          <div className="section-inner about-grid">
            <div className="about-head">
              <p className="eyebrow">About</p>
              <h2 id="about-title">Engineer. Product-minded.</h2>
              <dl className="about-facts">
                <div>
                  <dt>Name</dt>
                  <dd>Gustafa Bayu</dd>
                </div>
                <div>
                  <dt>Role</dt>
                  <dd>Application developer</dd>
                </div>
                <div>
                  <dt>Focus</dt>
                  <dd>Backend systems and APIs</dd>
                </div>
              </dl>
            </div>
            <div className="about-copy">
              <p>
                I focus on backend systems and APIs: the parts of software that
                need to be reliable, maintainable, and ready to evolve.
              </p>
              <p>
                Good engineering starts with understanding the problem. I ask
                questions, suggest simpler paths, and communicate clearly about
                what is feasible.
              </p>
              <p>
                Client work teaches execution and reliability. Product work
                teaches ownership and decision-making. Both shape how I build.
              </p>
              <p className="about-signoff">
                Gustafa Bayu
                <span>Application developer</span>
              </p>
            </div>
          </div>
        </section>

        <section id="contact" className="contact-section" aria-labelledby="contact-title">
          <div className="section-inner contact-inner">
            <p className="eyebrow">Contact</p>
            <h2 id="contact-title">Have a problem worth solving?</h2>
            <p className="contact-lead">
              Share a backend challenge, integration, MVP, or web application
              with me.
            </p>
            <div className="contact-actions">
              <a
                className="primary-action"
                href="https://linkedin.com/in/gustafabayu"
                target="_blank"
                rel="noopener noreferrer"
              >
                Start a conversation
              </a>
              <a
                className="text-action"
                href="https://github.com/gustafabayu"
                target="_blank"
                rel="noopener noreferrer"
              >
                Browse GitHub
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <p>&copy; {new Date().getFullYear()} Gustafa Bayu</p>
        <p>Application developer</p>
        <a href="#home">Back to top</a>
      </footer>
    </div>
  );
}
