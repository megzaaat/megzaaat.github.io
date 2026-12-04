import { SiteHeader, SiteFooter } from '@/components/portfolio-chrome';
import { ProjectVisual } from '@/components/project-visual';
import { projects, roles, skills } from '@/lib/portfolio';

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="main" tabIndex={-1}>
        <section className="hero section-shell" aria-labelledby="hero-title">
          <div className="hero-meta">
            <p>
              <span className="status-dot" />
              AHMED MAGDY ASKER
            </p>
            <p>SOFTWARE ENGINEERING / 2026</p>
          </div>
          <div className="hero-stage">
            <div className="hero-type">
              <p className="eyebrow">SENIOR SOFTWARE ENGINEER</p>
              <h1
                id="hero-title"
                aria-label="Ahmed Magdy Asker — Senior Software Engineer, Full Stack"
              >
                <span>FULL</span>
                <br />
                STACK<span className="title-period">.</span>
              </h1>
              <p className="hero-description">
                From the first interaction
                <br />
                to the system behind it.
              </p>
            </div>
            <figure className="hero-portrait">
              <div className="portrait-cross top" aria-hidden="true">
                +
              </div>
              <img
                src="/figma/imgAhmedMagdyPortrait.png"
                width="552"
                height="664"
                alt="Ahmed Magdy Asker"
                fetchPriority="high"
              />
              <figcaption>AHMED MAGDY ASKER / CAIRO, EG</figcaption>
              <div className="portrait-cross bottom" aria-hidden="true">
                +
              </div>
            </figure>
            <aside className="hero-aside">
              <div className="experience-stat">
                <strong>
                  7<span>+</span>
                </strong>
                <p>
                  YEARS OF SOFTWARE
                  <br />
                  DEVELOPMENT EXPERIENCE
                </p>
              </div>
              <dl>
                <div>
                  <dt>WEB</dt>
                  <dd>React / Next.js</dd>
                </div>
                <div>
                  <dt>APIs</dt>
                  <dd>Node.js / Python</dd>
                </div>
                <div>
                  <dt>MOBILE</dt>
                  <dd>Native / Cross-platform</dd>
                </div>
                <div>
                  <dt>FOCUS</dt>
                  <dd>Product / Leadership</dd>
                </div>
              </dl>
              <a className="inline-link" href="#about">
                MORE ABOUT ME <span>↗</span>
              </a>
            </aside>
          </div>
          <div className="hero-bottom">
            <p>
              I build web experiences, APIs, and native and cross-platform
              mobile apps, with engineering leadership across fintech, real
              estate, and healthcare.
            </p>
            <div className="hero-actions">
              <a className="button primary" href="#work">
                EXPLORE MY WORK <span>↘</span>
              </a>
              <a className="button" href="/Ahmed_Magdy_Asker_CV.pdf" download>
                DOWNLOAD CV <span>↓</span>
              </a>
              <a className="hero-contact" href="#contact">
                CONTACT ME ↗
              </a>
            </div>
          </div>
        </section>
        <div className="discipline-strip" aria-hidden="true">
          <span>WEB EXPERIENCES</span>
          <i>✳</i>
          <span>CONNECTED SYSTEMS</span>
          <i>✳</i>
          <span>MOBILE PRODUCTS</span>
          <i>✳</i>
          <span>ENGINEERING LEADERSHIP</span>
        </div>
        <section id="work" className="work section-shell">
          <div className="section-kicker">
            <span>01 / SELECTED WORK</span>
            <span>FOUR PRODUCTS. REAL RESPONSIBILITY.</span>
          </div>
          <div className="section-heading">
            <h2>
              ENGINEERING
              <br />
              <span>IN THE REAL WORLD.</span>
            </h2>
            <p>
              Different industries.
              <br />
              The same attention to what matters.
            </p>
          </div>
          <nav className="work-index" aria-label="Project index">
            {projects.map((p, i) => (
              <a key={p.slug} href={`#${p.slug}`}>
                <span>0{i + 1}</span>
                {p.name}
                <span>↘</span>
              </a>
            ))}
          </nav>
          <div className="projects">
            {projects.map((project, index) => (
              <article id={project.slug} className="project" key={project.slug}>
                <a
                  href={`/work/${project.slug}.html`}
                  className="project-stage"
                  aria-label={`Read ${project.name} case study`}
                >
                  <ProjectVisual project={project} />
                  <span className="stage-cta">
                    VIEW CASE STUDY <span>↗</span>
                  </span>
                </a>
                <div className="project-caption">
                  <div className="project-name">
                    <p className="eyebrow">{project.category}</p>
                    <h3>
                      <a href={`/work/${project.slug}.html`}>{project.name}</a>
                    </h3>
                  </div>
                  <div>
                    <p>{project.product}</p>
                    <ul className="tags">
                      {project.tags.map((tag) => (
                        <li key={tag}>{tag}</li>
                      ))}
                    </ul>
                  </div>
                  <a
                    className="round-link"
                    href={`/work/${project.slug}.html`}
                    aria-label={`Read ${project.name} case study`}
                  >
                    ↗
                  </a>
                </div>
                <div className="project-contribution">
                  <span>
                    0{index + 1} /{' '}
                    {project.theme === 'fashion'
                      ? 'PROJECT FOCUS'
                      : 'MY CONTRIBUTION'}
                  </span>
                  <p>{project.contribution}</p>
                </div>
              </article>
            ))}
          </div>
        </section>
        <section id="experience" className="experience section-shell">
          <div className="section-kicker">
            <span>02 / EXPERIENCE</span>
            <span>2018 — 2026</span>
          </div>
          <div className="section-heading">
            <h2>
              FROM BUILDING.
              <br />
              <span>TO LEADING.</span>
            </h2>
            <p>
              Hands-on engineering.
              <br />
              Shared decisions. Production delivery.
            </p>
          </div>
          <div className="timeline">
            {roles.map((r, i) => (
              <article className="job" key={r.company}>
                <span className="job-number">0{i + 1}</span>
                <div className="job-meta">
                  <p>{r.date}</p>
                  <p>{r.detail}</p>
                </div>
                <div className="job-title">
                  <h3>{r.company}</h3>
                  <p>{r.title}</p>
                </div>
                <p className="job-description">{r.text}</p>
              </article>
            ))}
          </div>
        </section>
        <section id="about" className="about section-shell">
          <div className="section-kicker">
            <span>03 / ABOUT & TOOLKIT</span>
            <span>THE PEOPLE SIDE OF THE STACK.</span>
          </div>
          <div className="about-heading">
            <h2>
              CONNECTED THINKING.
              <br />
              <span>ACROSS THE STACK.</span>
            </h2>
            <p>
              I’m Ahmed Magdy Asker, a senior software engineer based in Cairo.
              I connect interfaces, APIs, and the systems behind them — with 7+
              years of experience and a background in team leadership.
            </p>
          </div>
          <div className="skills">
            {skills.map(([name, items], index) => (
              <article key={name}>
                <p className="eyebrow">0{index + 1}</p>
                <h3>{name}</h3>
                <p>{items}</p>
              </article>
            ))}
          </div>
          <div className="education">
            <div>
              <p className="eyebrow">EDUCATION</p>
              <h3>
                Bachelor’s Degree in Computer Science and Information Systems
              </h3>
              <p>Suez Canal University</p>
            </div>
            <div>
              <p className="eyebrow">LANGUAGES</p>
              <p>
                Arabic <span>Native</span>
              </p>
              <p>
                English <span>Proficient</span>
              </p>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
