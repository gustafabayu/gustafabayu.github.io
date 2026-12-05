import { ProjectIndex } from "../src/components/project-index";
import { projects } from "../src/data/projects";

export default function Home() {
  return (
    <div className="swiss-site">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>

      <header className="site-header">
        <div className="shell header-inner">
          <a className="brand" href="#home" aria-label="Gustafa Bayu, home">
            <span className="brand-name">Gustafa Bayu</span>
            <span className="brand-role">Application developer</span>
          </a>
          <nav className="site-nav" aria-label="Primary navigation">
            <a href="#work">Work</a>
            <a href="#building">Practice</a>
            <a href="#about">About</a>
            <a className="nav-contact" href="#contact">
              Contact
            </a>
          </nav>
        </div>
      </header>

      <main id="main-content">
        <section id="home" className="hero" aria-labelledby="hero-title">
          <div className="shell hero-grid">
            <div className="hero-copy">
              <p className="eyebrow">Application development</p>
              <h1 id="hero-title">
                Backend systems, APIs, and web applications
                <span className="accent-dot">.</span>
              </h1>
              <p className="hero-intro">
                I am an application developer focused on backend systems, APIs,
                and web applications, with more than 10 years of professional
                experience.
              </p>
              <div className="hero-actions">
                <a
                  className="btn-primary"
                  href="https://linkedin.com/in/gustafabayu"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Start a conversation
                </a>
                <a className="btn-link" href="#work">
                  View the work
                </a>
              </div>
            </div>

            <aside className="hero-facts" aria-labelledby="facts-title">
              <h2 id="facts-title" className="facts-title">
                At a glance
              </h2>
              <dl className="facts">
                <div>
                  <dt>Experience</dt>
                  <dd>More than 10 years</dd>
                </div>
                <div>
                  <dt>Focus</dt>
                  <dd>Backend systems, APIs, web applications</dd>
                </div>
                <div>
                  <dt>Repositories</dt>
                  <dd>{projects.length} public projects</dd>
                </div>
                <div>
                  <dt>Contact</dt>
                  <dd>
                    <a
                      href="https://linkedin.com/in/gustafabayu"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      LinkedIn
                    </a>
                  </dd>
                </div>
              </dl>
            </aside>
          </div>
        </section>

        <section id="work" className="work" aria-labelledby="work-title">
          <div className="shell">
            <div className="section-head">
              <p className="eyebrow">Selected work</p>
              <h2 id="work-title">Public repositories, indexed.</h2>
              <p className="section-count">
                {String(projects.length).padStart(2, "0")} projects
              </p>
            </div>
            <ProjectIndex projects={projects} />
          </div>
        </section>

        <section id="building" className="practice" aria-labelledby="practice-title">
          <div className="shell practice-grid">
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

        <section id="about" className="about" aria-labelledby="about-title">
          <div className="shell about-grid">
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
              <p className="signoff">
                Gustafa Bayu
                <span>Application developer</span>
              </p>
            </div>
          </div>
        </section>

        <section id="contact" className="contact" aria-labelledby="contact-title">
          <div className="shell contact-grid">
            <div className="contact-head">
              <p className="eyebrow light">Contact</p>
              <h2 id="contact-title">Have a problem worth solving?</h2>
            </div>
            <div className="contact-body">
              <p className="contact-lead">
                Share a backend challenge, integration, MVP, or web application
                with me.
              </p>
              <div className="contact-actions">
                <a
                  className="btn-paper"
                  href="https://linkedin.com/in/gustafabayu"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Start a conversation
                </a>
                <a
                  className="btn-ghost-light"
                  href="https://github.com/gustafabayu"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Browse GitHub
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="shell footer-inner">
          <p>&copy; {new Date().getFullYear()} Gustafa Bayu</p>
          <p>Application developer</p>
          <a href="#home">Back to top</a>
        </div>
      </footer>
    </div>
  );
}
