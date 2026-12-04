/* oxlint-disable next/no-html-link-for-pages -- Native links preserve document navigation in the GitHub Pages export; Vinext beta Link fails on static cross-page navigation. */
import type { Metadata } from 'next';
import { projects, type Project } from '@/lib/portfolio';
import { SiteHeader, SiteFooter } from '@/components/portfolio-chrome';
import { ProjectVisual } from '@/components/project-visual';

export function projectMetadata(project: Project): Metadata {
  const title = `${project.name} — Ahmed Magdy Asker`;
  const url = `/work/${project.slug}.html`;
  return {
    title,
    description: project.product,
    alternates: { canonical: url },
    openGraph: {
      title,
      description: project.product,
      url,
      images: [{ url: '/og-full-stack.png', width: 1200, height: 630 }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description: project.product,
      images: ['/og-full-stack.png'],
    },
  };
}
export function CaseStudy({ project }: { project: Project }) {
  const index = projects.findIndex((p) => p.slug === project.slug);
  const next = projects[(index + 1) % projects.length];
  return (
    <>
      <SiteHeader />
      <main id="main" tabIndex={-1} className="case-study">
        <section className="case-hero section-shell">
          <a className="back-link" href="/#work">
            ← BACK TO SELECTED WORK
          </a>
          <div className="section-kicker">
            <span>CASE STUDY / 0{index + 1}</span>
            <span>{project.category.split(' / ')[1]}</span>
          </div>
          <h1>{project.name}</h1>
          <p className="case-intro">{project.headline}</p>
          <ProjectVisual project={project} priority />
          <div className="case-facts">
            <div>
              <span>PRODUCT</span>
              <p>{project.category.split(' / ')[1]}</p>
            </div>
            <div>
              <span>ROLE</span>
              <p>
                {project.theme === 'fashion'
                  ? 'Selected CV project'
                  : 'Senior Software Engineer'}
              </p>
            </div>
            <div>
              <span>FOCUS</span>
              <p>{project.tags.join(' / ')}</p>
            </div>
            <a href={project.href} target="_blank" rel="noopener noreferrer">
              VISIT PRODUCT <span>↗</span>
            </a>
          </div>
        </section>
        <section className="case-body section-shell">
          <nav aria-label="Case study sections">
            <a href="#overview">01 / THE PRODUCT</a>
            <a href="#contributions">
              02 /{' '}
              {project.theme === 'fashion'
                ? 'PROJECT FOCUS'
                : 'MY CONTRIBUTIONS'}
            </a>
            {project.gallery && <a href="#gallery">03 / PRODUCT SCREENS</a>}
          </nav>
          <div>
            <article id="overview">
              <p className="eyebrow">01 / THE PRODUCT</p>
              <h2>{project.headline}</h2>
              <p>{project.product}</p>
            </article>
            <article id="contributions">
              <p className="eyebrow">
                02 /{' '}
                {project.theme === 'fashion'
                  ? 'PROJECT FOCUS'
                  : 'MY CONTRIBUTIONS'}
              </p>
              <h2>
                {project.theme === 'fashion'
                  ? 'Personal styling, powered by AI.'
                  : 'What I brought to the product.'}
              </h2>
              <p>{project.contribution}</p>
              {project.theme === 'fashion' && (
                <p>
                  The app helps users make more of the clothes they already own:
                  organize clothing, chat with an AI stylist for personalized
                  ideas, preview looks, and plan outfits for days and occasions.
                </p>
              )}
              <ul className="case-features">
                {project.tags.map((tag) => (
                  <li key={tag}>
                    <span>↗</span>
                    {tag}
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </section>
        {project.gallery && (
          <section
            id="gallery"
            className={`case-gallery section-shell ${project.theme}`}
          >
            <div className="section-kicker">
              <span>03 / PRODUCT SCREENS</span>
              <span>{project.name.toUpperCase()}</span>
            </div>
            <div>
              {project.gallery.map((s, i) => (
                <figure key={s}>
                  <img
                    src={`/apps/${s}`}
                    alt={`${project.name} existing product screenshot ${i + 1}`}
                    width="300"
                    height="650"
                    loading="lazy"
                  />
                  <figcaption>
                    0{i + 1} / {project.name}
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>
        )}
        <a
          className="next-project section-shell"
          href={`/work/${next.slug}.html`}
        >
          <span className="eyebrow">
            NEXT PROJECT / 0{((index + 1) % projects.length) + 1}
          </span>
          <h2>
            {next.name}
            <span>↗</span>
          </h2>
        </a>
      </main>
      <SiteFooter />
    </>
  );
}
