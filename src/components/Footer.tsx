import Image from "next/image";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        {/* Top Aurora Banner Card */}
        <div className="footer-banner">
          <div className="footer-banner-glow" aria-hidden="true" />
          <div className="footer-banner-grain" aria-hidden="true" />

          <div className="footer-banner-content">
            <h2>
              We follow the ideas
              <br />
              shaping what comes next.
            </h2>
            <p>
              An independent creative studio in Kasargode building bold
              identities, digital experiences, and visual worlds.
            </p>

            <div className="footer-banner-actions">
              <a href="#works" className="footer-btn-peach">
                View our work
              </a>
              <a href="#contact" className="footer-btn-link">
                Start a project <span aria-hidden="true">&#8599;</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Directory Columns */}
        <div className="footer-directory">
          <div className="footer-brand-col">
            <a href="#home" aria-label="Haberry Studio home" className="footer-logo-link">
              <Image
                src="/logos/Bold Black Haberry Wordmark-Photoroom.png"
                alt="haberry"
                width={2057}
                height={765}
                className="footer-logo-img"
              />
            </a>
            <p>
              Ideas, identities, and digital experiences made to leave a mark.
            </p>
          </div>

          <div className="footer-nav-col">
            <h3>Studio</h3>
            <ul>
              <li><a href="#home">Home</a></li>
              <li><a href="#process">Approach</a></li>
              <li><a href="#clients">Clients</a></li>
              <li><a href="#testimonials">People</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>

          <div className="footer-nav-col">
            <h3>Work</h3>
            <ul>
              <li><a href="#works">Selected Work</a></li>
              <li><a href="#services">Brand Identity</a></li>
              <li><a href="#services">Digital</a></li>
              <li><a href="#services">Campaigns</a></li>
            </ul>
          </div>

          <div className="footer-nav-col">
            <h3>Connect</h3>
            <div className="footer-social-row" aria-label="Social links">
              <a href="https://x.com" target="_blank" rel="noopener noreferrer" aria-label="X">
                <svg viewBox="0 0 20 20" fill="currentColor">
                  <path d="M15.1 3h2.4l-5.2 6 6.1 8h-4.8l-3.8-4.9L5.5 17H3.1l5.6-6.4L2.8 3h4.9l3.4 4.5L15.1 3Zm-.8 12.6h1.3L6.9 4.3H5.5l8.8 11.3Z" />
                </svg>
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <svg viewBox="0 0 20 20" fill="currentColor">
                  <path d="M4.2 3a1.4 1.4 0 1 0 0 2.8A1.4 1.4 0 0 0 4.2 3ZM3 7h2.4v9.8H3V7Zm4.2 0h2.3v1.3h.1c.4-.8 1.4-1.6 2.9-1.6 3.1 0 3.7 2 3.7 4.7v5.4h-2.4v-4.8c0-1.1 0-2.6-1.6-2.6s-1.8 1.2-1.8 2.5v4.9H7.2V7Z" />
                </svg>
              </a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" aria-label="YouTube">
                <svg viewBox="0 0 20 20" fill="currentColor">
                  <path d="M17.8 6.2a2.2 2.2 0 0 0-1.5-1.6C15 4.2 10 4.2 10 4.2s-5 0-6.3.4a2.2 2.2 0 0 0-1.5 1.6C1.8 7.5 1.8 10 1.8 10s0 2.5.4 3.8a2.2 2.2 0 0 0 1.5 1.6c1.3.4 6.3.4 6.3.4s5 0 6.3-.4a2.2 2.2 0 0 0 1.5-1.6c.4-1.3.4-3.8.4-3.8s0-2.5-.4-3.8ZM8.4 12.4V7.6l4.2 2.4-4.2 2.4Z" />
                </svg>
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                <svg viewBox="0 0 20 20" fill="currentColor">
                  <path d="M11.3 17.2v-6.4h2.1l.3-2.5h-2.4V6.7c0-.7.2-1.2 1.2-1.2h1.3V3.2c-.2 0-1-.1-1.9-.1-1.9 0-3.2 1.2-3.2 3.3v1.9H6.6v2.5h2.1v6.4h2.6Z" />
                </svg>
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6">
                  <rect x="3.2" y="3.2" width="13.6" height="13.6" rx="3.8" />
                  <circle cx="10" cy="10" r="3.2" />
                  <circle cx="14" cy="6" r="0.8" fill="currentColor" stroke="none" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
