import { ProjectIndex } from "../src/components/project-index";
import { projects } from "../src/data/projects";

export default function Home() {
  return (
    <div className="folio-site">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>

      <div className="folio">
        <header className="masthead">
          <div className="masthead-inner">
            <a className="wordmark" href="#home" aria-label="Gustafa Bayu, home">
              Gustafa Bayu
              <span>Application developer</span>
            </a>
            <nav className="site-nav" aria-label="Primary navigation">
              <a href="#work">Work</a>
              <a href="#building">Practice</a>
              <a href="#about">About</a>
            </nav>
            <a className="masthead-action" href="#contact">
              Discuss a project
              <svg aria-hidden="true" viewBox="0 0 20 20">
                <path d="M4 10h11M10 4l6 6-6 6" />
              </svg>
            </a>
          </div>
        </header>

        <main id="main-content">
          {/* Spread 1: Opening + Work */}
          <section
            id="home"
            className="spread spread-opening"
            aria-labelledby="opening-title"
          >
            <div className="page page-verso">
              <p className="folio-line">
                <span>Application developer</span>
                <span>Folio 01</span>
              </p>
              <h1 id="opening-title">
                Work that keeps <em>unfolding.</em>
              </h1>
              <p className="opening-lead">
                Application developer focused on backend systems, APIs, and web
                applications, with more than 10 years of professional
                experience.
              </p>
              <div className="opening-actions">
                <a
                  className="primary-action"
                  href="https://linkedin.com/in/gustafabayu"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Start a project conversation
                  <svg aria-hidden="true" viewBox="0 0 20 20">
                    <path d="M4 10h11M10 4l6 6-6 6" />
                  </svg>
                </a>
                <a className="text-action" href="#work">
                  Browse the work
                </a>
              </div>
              <dl className="opening-facts">
                <div>
                  <dt>Experience</dt>
                  <dd>More than 10 years of professional application development</dd>
                </div>
                <div>
                  <dt>Focus</dt>
                  <dd>Backend systems, APIs, and web applications</dd>
                </div>
              </dl>
              <nav className="folio-contents" aria-label="Folio contents">
                <p>Contents</p>
                <ol>
                  <li>
                    <a href="#work">
                      Project leaves <span>01</span>
                    </a>
                  </li>
                  <li>
                    <a href="#building">
                      Practice <span>02</span>
                    </a>
                  </li>
                  <li>
                    <a href="#about">
                      About <span>02</span>
                    </a>
                  </li>
                  <li>
                    <a href="#contact">
                      Contact <span>03</span>
                    </a>
                  </li>
                </ol>
              </nav>
            </div>

            <section
              id="work"
              className="page page-recto"
              aria-labelledby="work-title"
            >
              <p className="folio-line">
                <span>Selected work</span>
                <span>{projects.length} leaves</span>
              </p>
              <div className="page-heading">
                <h2 id="work-title">Project leaves</h2>
                <p>Choose a leaf to unfold its scope and stack.</p>
              </div>
              <ProjectIndex projects={projects} />
            </section>
          </section>

          {/* Spread 2: Practice + About */}
          <section className="spread spread-practice">
            <section
              id="building"
              className="page page-verso"
              aria-labelledby="practice-title"
            >
              <p className="folio-line">
                <span>Practice</span>
                <span>Folio 02</span>
              </p>
              <h2 id="practice-title">Building beyond client work.</h2>
              <p className="section-lead">
                I find real problems, validate an idea, ship a small first
                version, and learn from the people who use it.
              </p>
              <div className="exploring">
                <p>Currently exploring</p>
                <ul>
                  <li>Developer tools</li>
                  <li>Workflow automation</li>
                </ul>
              </div>
            </section>

            <section
              id="about"
              className="page page-recto"
              aria-labelledby="about-title"
            >
              <p className="folio-line">
                <span>About</span>
                <span>Folio 02</span>
              </p>
              <h2 id="about-title">Engineer. Product-minded.</h2>
              <div className="about-copy">
                <p>
                  I focus on backend systems and APIs: the parts of software
                  that need to be reliable, maintainable, and ready to evolve.
                </p>
                <p>
                  Good engineering starts with understanding the problem. I ask
                  questions, suggest simpler paths, and communicate clearly
                  about what is feasible.
                </p>
                <p>
                  Client work teaches execution and reliability. Product work
                  teaches ownership and decision-making. Both shape how I build.
                </p>
              </div>
              <p className="about-signoff">
                Gustafa Bayu
                <span>Application developer</span>
              </p>
            </section>
          </section>

          {/* Spread 3: Contact (closing) */}
          <section
            id="contact"
            className="closing"
            aria-labelledby="contact-title"
          >
            <p className="folio-line">
              <span>Contact</span>
              <span>Folio 03</span>
            </p>
            <div className="closing-copy">
              <h2 id="contact-title">Have a problem worth solving?</h2>
              <p>
                Share a backend challenge, integration, MVP, or web application
                with me.
              </p>
              <div className="closing-actions">
                <a
                  className="primary-action"
                  href="https://linkedin.com/in/gustafabayu"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Start a conversation
                  <svg aria-hidden="true" viewBox="0 0 20 20">
                    <path d="M4 10h11M10 4l6 6-6 6" />
                  </svg>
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
            <div className="closing-stamp" aria-hidden="true">
              GB
              <span>Applications</span>
            </div>
          </section>
        </main>

        <footer className="colophon">
          <p>&copy; {new Date().getFullYear()} Gustafa Bayu</p>
          <p>Application developer</p>
          <a href="#home">Back to top</a>
        </footer>
      </div>
    </div>
  );
}