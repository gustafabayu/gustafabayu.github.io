import type { CSSProperties } from "react";
import { ProjectWall } from "../src/components/project-index";
import { projects } from "../src/data/projects";

export default function Home() {
  return (
    <div className="wall-site">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>

      <header className="board-bar">
        <div className="bar-inner">
          <a className="masthead" href="#home" aria-label="Gustafa Bayu, home">
            <span className="masthead-mark" aria-hidden="true">
              GB
            </span>
            <span className="masthead-text">
              <span className="masthead-name">Gustafa Bayu</span>
              <span className="masthead-role">Application developer</span>
            </span>
          </a>
          <nav className="board-nav" aria-label="Primary navigation">
            <a href="#work">Notices</a>
            <a href="#building">Practice</a>
            <a href="#about">About</a>
          </nav>
          <a className="bar-cta" href="#contact">
            Start a conversation
          </a>
        </div>
      </header>

      <main id="main-content">
        <section id="home" className="hero" aria-labelledby="hero-title">
          <div className="hero-grid">
            <div
              className="sheet-slot hero-main"
              style={{ "--tilt": "-1.1deg" } as CSSProperties}
            >
              <article className="sheet hero-sheet">
                <span className="pin" aria-hidden="true" />
                <p className="stamp">Notice</p>
                <p className="kicker">
                  Application developer / Backend systems / APIs
                </p>
                <h1 id="hero-title">
                  <span>10+ years</span>
                  <span>
                    <em className="red-word">building</em> software.
                  </span>
                </h1>
                <p className="hero-intro">
                  Application developer focused on backend systems, APIs, and web
                  applications, with more than 10 years of professional
                  experience.
                </p>
                <div className="hero-actions">
                  <a
                    className="btn-red"
                    href="https://linkedin.com/in/gustafabayu"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Start a conversation
                  </a>
                  <a className="btn-ghost" href="#work">
                    Read the notices
                  </a>
                </div>
                <p className="filed">
                  Filed under backend systems / APIs / web applications
                </p>
              </article>
            </div>

            <div
              className="sheet-slot hero-side"
              style={{ "--tilt": "1.4deg" } as CSSProperties}
            >
              <aside className="sheet sheet-muted focus-sheet" aria-labelledby="focus-title">
                <span className="pin" aria-hidden="true" />
                <h2 id="focus-title" className="focus-title">
                  Focus
                </h2>
                <ul className="focus-list">
                  <li>Backend systems</li>
                  <li>APIs</li>
                  <li>Web applications</li>
                </ul>
                <p className="focus-note">
                  {projects.length} public project notices are pinned below.
                </p>
              </aside>
            </div>
          </div>
        </section>

        <section id="work" className="wall-section" aria-labelledby="work-title">
          <div className="wall-head">
            <p className="kicker">Work</p>
            <div className="wall-title-row">
              <h2 id="work-title">The notices</h2>
              <p className="wall-count">
                {projects.length} pinned / public repositories
              </p>
            </div>
            <p className="wall-lead">
              Read a notice for the role, the stack, and the confirmed outcome.
              Every notice links to its repository.
            </p>
          </div>
          <ProjectWall projects={projects} />
        </section>

        <section id="building" className="memo-section" aria-labelledby="practice-title">
          <div
            className="sheet-slot memo-slot"
            style={{ "--tilt": "-1.6deg" } as CSSProperties}
          >
            <article className="sheet memo-sheet">
              <span className="pin" aria-hidden="true" />
              <p className="stamp">Practice</p>
              <p className="kicker">Ongoing work</p>
              <h2 id="practice-title">Building beyond client work.</h2>
              <p className="memo-lead">
                I find real problems, validate an idea, ship a small first
                version, and learn from the people who use it.
              </p>
              <div className="memo-focus">
                <h3>Currently exploring</h3>
                <ul>
                  <li>Developer tools</li>
                  <li>Workflow automation</li>
                </ul>
              </div>
            </article>
          </div>
        </section>

        <section id="about" className="about-section" aria-labelledby="about-title">
          <div
            className="sheet-slot about-slot"
            style={{ "--tilt": "1deg" } as CSSProperties}
          >
            <article className="sheet about-sheet">
              <span className="pin" aria-hidden="true" />
              <p className="stamp">Identification</p>
              <p className="kicker">About</p>
              <div className="about-grid">
                <div>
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
                    teaches ownership and decision-making. Both shape how I
                    build.
                  </p>
                  <p className="signoff">
                    Gustafa Bayu
                    <span>Application developer</span>
                  </p>
                </div>
              </div>
            </article>
          </div>
        </section>

        <section id="contact" className="contact-section" aria-labelledby="contact-title">
          <div
            className="sheet-slot contact-slot"
            style={{ "--tilt": "-0.9deg" } as CSSProperties}
          >
            <article className="sheet sheet-red contact-sheet">
              <span className="pin" aria-hidden="true" />
              <p className="stamp">Request</p>
              <p className="kicker">Contact</p>
              <h2 id="contact-title">Have a problem worth solving?</h2>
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
                  className="btn-ghost"
                  href="https://github.com/gustafabayu"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Browse GitHub
                </a>
              </div>
            </article>
          </div>
        </section>
      </main>

      <footer className="board-footer">
        <p>&copy; {new Date().getFullYear()} Gustafa Bayu</p>
        <p>Application developer</p>
        <a href="#home">Back to top</a>
      </footer>
    </div>
  );
}
