/* oxlint-disable next/no-html-link-for-pages -- Native links preserve document navigation in the GitHub Pages export; Vinext beta Link fails on static cross-page navigation. */
import { MobileNavigation } from '@/components/mobile-navigation';

export function SiteHeader() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className="site-header">
        <a className="identity" href="/" aria-label="Ahmed Magdy Asker home">
          AM<span> / ASKER</span>
          <i aria-hidden="true">✳</i>
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          {['Work', 'Experience', 'About', 'Contact'].map((label, index) => (
            <a key={label} href={`/#${label.toLowerCase()}`}>
              <span>0{index + 1}</span>
              {label}
            </a>
          ))}
        </nav>
        <MobileNavigation />
      </header>
    </>
  );
}
export function SiteFooter() {
  return (
    <footer id="contact" className="contact section-shell">
      <div className="section-kicker">
        <span>04 / CONTACT</span>
        <span>CAIRO, EGYPT · LET’S CONNECT</span>
      </div>
      <div className="contact-title">
        <h2>
          LET’S BUILD
          <br />
          <span>SOMETHING</span> GOOD.
        </h2>
        <a
          className="contact-arrow"
          href="mailto:ahmedmagdyasker@gmail.com"
          aria-label="Email Ahmed Magdy Asker"
        >
          ↗
        </a>
      </div>
      <a className="email" href="mailto:ahmedmagdyasker@gmail.com">
        ahmedmagdyasker@gmail.com
      </a>
      <div className="contact-grid">
        <p>
          Web. APIs. Mobile.
          <br />
          One connected product experience.
        </p>
        <div>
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
          <a href="/Ahmed_Magdy_Asker_CV.pdf" download>
            Download CV ↓
          </a>
        </div>
        <div>
          <a href="tel:+201022737604">EG / +20 102 273 7604</a>
          <a href="tel:+966565919468">SA / +966 56 591 9468</a>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© 2026 AHMED MAGDY ASKER</p>
        <p>SENIOR SOFTWARE ENGINEER, FULL STACK</p>
        <a href="#main">BACK TO TOP ↑</a>
      </div>
    </footer>
  );
}
