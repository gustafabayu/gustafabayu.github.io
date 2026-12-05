import { ProjectIndex } from "../src/components/project-index";
import { projects } from "../src/data/projects";

export default function Home() {
  return (
    <div className="catalog-site">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>

      <header className="cabinet-header">
        <div className="cabinet-inner">
          <a className="brand" href="#home" aria-label="Gustafa Bayu, home">
            <span className="brand-plate" aria-hidden="true">
              GB
            </span>
            <span className="brand-copy">
              <span className="brand-name">Gustafa Bayu</span>
              <span className="brand-role">Application developer</span>
            </span>
          </a>
          <nav className="drawer-nav" aria-label="Primary navigation">
            <a href="#work">Work</a>
            <a href="#building">Practice</a>
            <a href="#about">About</a>
          </nav>
          <a className="header-action" href="#contact">
            Let&apos;s talk
          </a>
        </div>
      </header>

      <main id="main-content">
        <section id="home" className="hero" aria-labelledby="opening-title">
          <div className="hero-desk">
            <div className="card-stack" aria-hidden="true">
              <span className="stack-card" />
              <span className="stack-card" />
            </div>

            <article className="hero-card">
              <span className="card-tab" aria-hidden="true">
                Author card
              </span>
              <div className="card-topline">
                <span className="call-number">GB 001</span>
                <span className="card-subject">Application development</span>
              </div>
              <h1 id="opening-title">
                Built in <em>layers.</em>
                <br />
                Made to <em>work.</em>
              </h1>
              <p className="hero-intro">
                Application developer focused on backend systems, APIs, and web
                applications, with more than 10 years of professional experience.
              </p>
              <dl className="card-fields">
                <div>
                  <dt>Author</dt>
                  <dd>Gustafa Bayu</dd>
                </div>
                <div>
                  <dt>Subject</dt>
                  <dd>Backend systems, APIs, and web applications</dd>
                </div>
                <div>
                  <dt>Experience</dt>
                  <dd>More than 10 years of professional application development</dd>
                </div>
              </dl>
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
                  Browse the work
                </a>
              </div>
              <span className="card-hole" aria-hidden="true" />
            </article>
          </div>
        </section>

        <section id="work" className="work-section" aria-labelledby="work-title">
          <div className="section-head">
            <div className="section-heading">
              <span className="drawer-label">Drawer 02</span>
              <h2 id="work-title">Selected work</h2>
            </div>
            <p className="section-note">{projects.length} catalog cards</p>
          </div>
          <ProjectIndex projects={projects} />
        </section>

        <section id="building" className="practice-section" aria-labelledby="practice-title">
          <div className="practice-desk">
            <article className="note-card">
              <span className="note-tab" aria-hidden="true">
                Reference
              </span>
              <h2 id="practice-title">Building beyond client work.</h2>
              <p className="practice-lead">
                I find real problems, validate an idea, ship a small first
                version, and learn from the people who use it.
              </p>
              <div className="practice-focus">
                <p className="field-label">Currently exploring</p>
                <ul>
                  <li>Developer tools</li>
                  <li>Workflow automation</li>
                </ul>
              </div>
            </article>
          </div>
        </section>

        <section id="about" className="about-section" aria-labelledby="about-title">
          <article className="authority-card">
            <span className="card-tab" aria-hidden="true">
              About
            </span>
            <div className="card-topline">
              <span className="call-number">GB 002</span>
              <span className="card-subject">Author record</span>
            </div>
            <div className="authority-grid">
              <div className="authority-head">
                <h2 id="about-title">Engineer. Product-minded.</h2>
                <dl className="authority-fields">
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
              <div className="authority-note">
                <p className="field-label">Note</p>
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
            <span className="card-hole" aria-hidden="true" />
          </article>
        </section>

        <section id="contact" className="contact-section" aria-labelledby="contact-title">
          <div className="request-slip">
            <span className="slip-band">Request slip</span>
            <div className="slip-body">
              <h2 id="contact-title">Have a problem worth solving?</h2>
              <p>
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
