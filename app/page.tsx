import { WorkSection } from "../src/components/work-section";
import { projects } from "../src/data/projects";
import { site } from "../src/data/site";

export default function Home() {
  return (
    <div className="swiss-site">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>

      <header className="site-header">
        <div className="shell header-inner">
          <a className="brand" href="#home" aria-label={`${site.name}, home`}>
            <span className="brand-name">{site.name}</span>
            <span className="brand-role">{site.role}</span>
          </a>
          <nav className="site-nav" aria-label="Primary navigation">
            <a href="#work">Work</a>
            <a href="#building">Approach</a>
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
              <p className="eyebrow">Open for freelance projects</p>
              <h1 id="hero-title">
                Backend systems your product can grow on
                <span className="accent-dot">.</span>
              </h1>
              <p className="hero-intro">
                I am {site.name}. For more than 10 years I have built the
                server side of web products: APIs, data models, integrations,
                and the applications that sit on top of them. If your product
                needs a backend you can keep extending, that is the work I take
                on.
              </p>
              <div className="hero-actions">
                <a
                  className="btn-primary"
                  href={site.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Start a conversation
                </a>
                <a className="btn-link" href="#work">
                  Read the code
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
                  <dd>{site.tenure}</dd>
                </div>
                <div>
                  <dt>Focus</dt>
                  <dd>Backend systems, APIs, web applications</dd>
                </div>
                <div>
                  <dt>Stack</dt>
                  <dd>Laravel, Go, Java, Spring</dd>
                </div>
                <div>
                  <dt>Availability</dt>
                  <dd>Freelance and contract work</dd>
                </div>
                <div>
                  <dt>Contact</dt>
                  <dd>
                    <a
                      href={site.linkedin}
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

        <WorkSection projects={projects} />

        <section id="building" className="practice" aria-labelledby="practice-title">
          <div className="shell practice-grid">
            <div className="practice-head">
              <p className="eyebrow">Approach</p>
              <h2 id="practice-title">Start small. Ship something real.</h2>
            </div>
            <div className="practice-body">
              <p className="practice-lead">
                Big scopes hide uncertain ideas. I take one piece that can be
                built and used, deliver it, and let the result decide the next
                step. You see working software early instead of a long
                specification that may or may not survive contact with users.
              </p>
              <div className="practice-focus">
                <h3>What I take on</h3>
                <ul>
                  <li>New API or service</li>
                  <li>Existing system extension</li>
                  <li>Integrations and background jobs</li>
                  <li>Web application delivery</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="about" aria-labelledby="about-title">
          <div className="shell about-grid">
            <div className="about-head">
              <p className="eyebrow">About</p>
              <h2 id="about-title">Ten years in, still close to the code.</h2>
              <dl className="about-facts">
                <div>
                  <dt>Name</dt>
                  <dd>{site.name}</dd>
                </div>
                <div>
                  <dt>Role</dt>
                  <dd>{site.role}</dd>
                </div>
                <div>
                  <dt>Focus</dt>
                  <dd>Backend systems and APIs</dd>
                </div>
              </dl>
            </div>
            <div className="about-copy">
              <p>
                Most of my work lives on the server: the data model, the API,
                the authentication, the background jobs, and the integration
                points that everything else depends on. When that layer is
                clear, the rest of a product is easier to build and cheaper to
                change.
              </p>
              <p>
                I care about the parts that are easy to postpone: predictable
                errors, sensible names, tests where they pay for themselves,
                and code the next developer can read without a walkthrough.
              </p>
              <p>
                Ten years of professional work has taught me two things. Real
                constraints beat perfect plans, and the fastest route is
                usually the simplest one that holds. I would rather tell you
                what will not work now than sell you a rewrite later.
              </p>
              <p className="signoff">
                {site.name}
                <span>Application developer</span>
              </p>
            </div>
          </div>
        </section>

        <section id="contact" className="contact" aria-labelledby="contact-title">
          <div className="shell contact-grid">
            <div className="contact-head">
              <p className="eyebrow light">Contact</p>
              <h2 id="contact-title">Tell me what you are building.</h2>
            </div>
            <div className="contact-body">
              <p className="contact-lead">
                Send the problem, the stack you are on, and your rough timeline.
                I will tell you whether I can help and what I would do first.
              </p>
              <div className="contact-actions">
                <a
                  className="btn-paper"
                  href={site.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Message me on LinkedIn
                </a>
                <a
                  className="btn-ghost-light"
                  href={site.github}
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
          <p>&copy; {new Date().getFullYear()} {site.name}</p>
          <p>{site.role}</p>
          <a href="#home">Back to top</a>
        </div>
      </footer>
    </div>
  );
}
