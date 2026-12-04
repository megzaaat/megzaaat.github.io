import { MobileNavigation } from '@/components/mobile-navigation';

const projects = [
  {
    name: 'Fashion Frame AI',
    category: '01 / AI & PERSONAL STYLE',
    icon: 'FashionFrameAi',
    theme: 'fashion',
    headline: 'A little intelligence. A lot more possibility.',
    product:
      'A personal styling app with a digital wardrobe, an AI stylist, virtual try-on, and outfit planning for upcoming days and occasions.',
    contribution:
      'Selected project: AI-powered personal styling experiences, bringing wardrobe organization and personalized outfit discovery together.',
    href: 'https://app.fashionframe.ai/',
    tags: ['Conversational AI', 'Digital wardrobe', 'Virtual try-on'],
  },
  {
    name: 'Dahab Zaman Egypt',
    category: '02 / FINTECH',
    icon: 'DahabZaman',
    theme: 'gold',
    headline: 'From live markets to confident trades.',
    product:
      'A gold trading platform spanning a customer website, operations dashboard, and iOS and Android app.',
    contribution:
      'Delivered the end-to-end platform and built live prices, Market Watch, charts, portfolio views, and buy/sell flows. Integrated Valify eKYC, push notifications, and foreground/background data synchronization.',
    href: 'https://dahabzaman.eg/',
    tags: ['Web & dashboard', 'React Native', 'Valify eKYC'],
  },
  {
    name: 'Skyloov Property Portal',
    category: '03 / REAL ESTATE',
    icon: 'Skyloov',
    theme: 'property',
    headline: 'A better way to find a place to belong.',
    product:
      'A real estate marketplace with conversational property discovery and interactive 360° tours.',
    contribution:
      'Led engineering delivery, architecture reviews, and sprint coordination. Automated listing ingestion and indexing from XML and other formats; integrated Sylvia AI search, live chat and tracking, 360° tours, and acquisition and product analytics.',
    href: 'https://www.skyloov.com/',
    tags: ['Engineering leadership', 'AI ingestion', 'Real-time systems'],
    screen: 'skyloov/screen-2.webp',
  },
  {
    name: 'Ryalto',
    category: '04 / HEALTHCARE',
    icon: 'Ryalto',
    theme: 'health',
    headline: 'Connecting the people who care for others.',
    product:
      'Communication and shift discovery and booking for healthcare professionals.',
    contribution:
      'Built direct and group messaging, WebRTC voice and video calling, and shift discovery and booking. Integrated Firebase push notifications for alerts and scheduling updates.',
    href: 'https://www.ryaltogroup.com/',
    tags: ['WebRTC', 'Messaging', 'Firebase'],
    screen: 'ryalto/screen-3.png',
  },
];
const roles = [
  {
    company: 'Dahab Zaman Egypt',
    title: 'Senior Software Engineer',
    date: '04/2026 – 10/2026',
    detail: 'Contract · Egypt',
    text: 'Delivered a customer website, operations dashboard, and iOS and Android gold trading app. Built real-time trading features, Valify identity verification, push notifications, and reliable data synchronization.',
  },
  {
    company: 'Skyloov Property Portal',
    title: 'Senior Software Engineer',
    date: '08/2023 – 04/2026',
    detail: 'UAE',
    text: 'Led engineering delivery, architecture decisions, code reviews, and sprint coordination. Automated property data ingestion; integrated Sylvia AI, real-time chat and tracking, 360° tours, AppsFlyer, Cloudflare Zaraz, and Smartlook.',
  },
  {
    company: 'Ryalto',
    title: 'Senior Software Engineer',
    date: '08/2021 – 07/2023',
    detail: 'UK',
    text: 'Built direct and group messaging, WebRTC voice and video calls, and shift discovery and booking for healthcare teams, with Firebase push notifications for alerts and scheduling updates.',
  },
  {
    company: 'Green Code',
    title: 'Software Engineer',
    date: '01/2019 – 07/2021',
    detail: 'KSA',
    text: 'Developed tourism and education systems across websites, dashboards, and mobile apps. Integrated chat, payment gateways, SMS authentication, Firebase, and third-party APIs.',
  },
  {
    company: 'Freelance',
    title: 'React Native Developer',
    date: '01/2018 – 01/2019',
    detail: 'Egypt',
    text: 'Delivered custom iOS and Android apps, from requirements and UI implementation through optimization and release.',
  },
];
const skills = [
  ['Languages', 'JavaScript, TypeScript, Python, Kotlin, Swift, Dart'],
  ['Web', 'React.js, Next.js, React Hooks, Redux, Zustand, TanStack Query'],
  [
    'Backend & APIs',
    'Node.js, Express.js, Django, FastAPI, REST APIs, GraphQL, Firebase',
  ],
  [
    'Mobile',
    'React Native, iOS (Swift/SwiftUI), Android (Kotlin/Compose), Flutter (Dart)',
  ],
  [
    'AI & Automation',
    'LLM API integration, prompt engineering, conversational AI, AI-powered search and personalized recommendations, automated data ingestion and indexing from XML feeds and other formats. Claude Code, Cursor, GitHub Copilot.',
  ],
  [
    'Engineering',
    'Clean Architecture, SOLID, MVVM, Docker, Kafka, Kubernetes, Elasticsearch, Git, CI/CD, unit testing, Agile/Scrum',
  ],
];
export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className="site-header wrap">
        <a
          className="identity"
          href="#main"
          aria-label="Ahmed Magdy Asker home"
        >
          ama<span>®</span>
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          {['Work', 'Experience', 'About', 'Contact'].map((label) => (
            <a key={label} href={`#${label.toLowerCase()}`}>
              {label}
            </a>
          ))}
        </nav>
        <MobileNavigation />
      </header>
      <main id="main">
        <section className="hero wrap" aria-labelledby="hero-title">
          <div className="hero-top">
            <p className="eyebrow">CAIRO, EGYPT / BUILDING ACROSS BOUNDARIES</p>
            <span className="edition">PORTFOLIO — 2026</span>
          </div>
          <h1 id="hero-title">
            Ahmed Magdy
            <br />
            <span>
              Asker<span className="name-dot">.</span>
            </span>
          </h1>
          <div className="hero-bottom">
            <div className="hero-copy">
              <p className="role">
                Senior Software Engineer <span>— Full Stack</span>
              </p>
              <p>
                I build web experiences, APIs, and native and cross-platform
                mobile apps. Bringing engineering leadership to products across
                fintech, real estate, and healthcare.
              </p>
              <div className="actions">
                <a className="button primary" href="#work">
                  View my work <span>↘</span>
                </a>
                <a
                  className="button"
                  href="./Ahmed_Magdy_Asker_CV.pdf"
                  download
                >
                  Download CV <span>↓</span>
                </a>
                <a className="text-link" href="#contact">
                  Contact me ↗
                </a>
              </div>
            </div>
            <figure className="portrait">
              <img
                src="./figma/imgAhmedMagdyPortrait.png"
                width="276"
                height="332"
                alt="Ahmed Magdy Asker"
                fetchPriority="high"
              />
              <figcaption>
                <strong>7+</strong>
                <span>
                  years of software
                  <br />
                  development experience
                </span>
              </figcaption>
            </figure>
          </div>
        </section>
        <div className="capabilities" aria-label="Areas of work">
          <span>WEB</span>
          <i>✳</i>
          <span>APIs</span>
          <i>✳</i>
          <span>MOBILE</span>
          <i>✳</i>
          <span>ENGINEERING LEADERSHIP</span>
        </div>
        <section id="work" className="work wrap">
          <div className="section-heading">
            <p className="eyebrow">01 / SELECTED WORK</p>
            <h2>
              Complex products.
              <br />
              <em>Thoughtful engineering.</em>
            </h2>
            <p>
              Four products. Different domains.
              <br />A shared focus on useful software.
            </p>
          </div>
          <div className="projects">
            {projects.map((project) => (
              <article
                className={`project ${project.theme}`}
                key={project.name}
              >
                <div
                  className="project-art"
                  aria-label={`${project.name} project artwork`}
                >
                  <img
                    className="project-icon"
                    src={`./figma/img${project.icon}OfficialAppIcon.png`}
                    width="84"
                    height="84"
                    alt={`${project.name} icon`}
                    loading="lazy"
                  />
                  {project.screen ? (
                    <img
                      className="project-screen"
                      src={`./apps/${project.screen}`}
                      alt={`${project.name} product preview`}
                      loading="lazy"
                      width="220"
                      height="460"
                    />
                  ) : (
                    <>
                      <span className="art-title" aria-hidden="true">
                        {project.theme === 'fashion' ? (
                          <>
                            Everyday.
                            <br />
                            Reimagined.
                          </>
                        ) : (
                          <>
                            Market.
                            <br />
                            Watch.
                            <br />
                            Trade.
                          </>
                        )}
                      </span>
                      <span className="art-foot">
                        {project.theme === 'fashion'
                          ? 'YOUR WARDROBE, WITH POSSIBILITY.'
                          : 'GOLD TRADING / WEB + MOBILE'}
                      </span>
                    </>
                  )}
                </div>
                <div className="project-copy">
                  <p className="eyebrow">{project.category}</p>
                  <h3>{project.name}</h3>
                  <p className="project-headline">{project.headline}</p>
                  <p>{project.product}</p>
                  <div className="contribution">
                    <h4>
                      {project.theme === 'fashion'
                        ? 'PROJECT FOCUS'
                        : 'MY CONTRIBUTION'}
                    </h4>
                    <p>{project.contribution}</p>
                  </div>
                  <ul className="tags">
                    {project.tags.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                  <a
                    className="project-link"
                    href={project.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Explore {project.name} <span>↗</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>
        <section id="experience" className="experience">
          <div className="wrap">
            <div className="section-heading">
              <p className="eyebrow">02 / EXPERIENCE</p>
              <h2>
                Built over time.
                <br />
                <em>Delivered together.</em>
              </h2>
            </div>
            <div className="timeline">
              {roles.map((role, index) => (
                <article className="job" key={role.company}>
                  <div className="job-date">
                    <span className="job-number">0{index + 1}</span>
                    <p>
                      {role.date}
                      <br />
                      <span>{role.detail}</span>
                    </p>
                  </div>
                  <div>
                    <h3>{role.title}</h3>
                    <p className="company">{role.company}</p>
                    <p>{role.text}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section id="about" className="about wrap">
          <div className="section-heading">
            <p className="eyebrow">03 / ABOUT & TOOLKIT</p>
            <h2>
              Across the stack.
              <br />
              <em>Close to the product.</em>
            </h2>
          </div>
          <p className="about-intro">
            I connect the interface, the API, and the system behind it — with a
            background in team leadership and production delivery.
          </p>
          <div className="skills">
            {skills.map(([name, items]) => (
              <div key={name}>
                <h3>{name}</h3>
                <p>{items}</p>
              </div>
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
                Arabic — Native
                <br />
                English — Proficient
              </p>
            </div>
          </div>
        </section>
      </main>
      <footer id="contact" className="contact">
        <div className="wrap">
          <p className="eyebrow">04 / LET’S CONNECT</p>
          <h2>
            Good software starts
            <br />
            with a <em>conversation.</em>
          </h2>
          <a className="email" href="mailto:ahmedmagdyasker@gmail.com">
            ahmedmagdyasker@gmail.com <span>↗</span>
          </a>
          <div className="contact-links">
            <a
              href="https://linkedin.com/in/megzaaat"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn ↗
            </a>
            <a
              href="https://github.com/megzaaat"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub ↗
            </a>
            <a href="./Ahmed_Magdy_Asker_CV.pdf" download>
              Download CV ↓
            </a>
          </div>
          <div className="phone-links">
            <a href="tel:+201022737604">Egypt · +20 102 273 7604</a>
            <a href="tel:+966565919468">Saudi Arabia · +966 56 591 9468</a>
          </div>
          <div className="footer-bottom">
            <p>© 2026 Ahmed Magdy Asker</p>
            <p>Senior Software Engineer — Full Stack</p>
            <a href="#main">Back to top ↑</a>
          </div>
        </div>
      </footer>
    </>
  );
}
