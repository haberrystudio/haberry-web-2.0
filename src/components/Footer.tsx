import Image from "next/image";

const FOOTER_DOODLES = [
  {
    name: "spark",
    path: "M20 4q0 15-15 16 15 0 15 15 1-15 15-15Q20 19 20 4Z M34 4v8m-4-4h8",
  },
  {
    name: "loop",
    path: "M4 29c13 1 27-9 19-17S9 23 27 26l9-2m-7-4 7 4-5 6",
  },
  {
    name: "waves",
    path: "M4 15q4-7 8 0t8 0 8 0 8 0M4 25q4-7 8 0t8 0 8 0 8 0",
  },
  {
    name: "orbit",
    path: "M27 20c0 6-4 11-10 11S7 26 7 20 11 9 17 9s10 5 10 11ZM4 30c-5-4 25-24 32-20 7 5-24 25-32 20Z",
  },
  {
    name: "star",
    path: "m19 4 5 11 12 2-9 8 2 12-10-6-11 5 3-11-8-9 12-1Z",
  },
  {
    name: "rays",
    path: "m10 24-6-8m15 3-2-13m11 13 6-10m-3 19 6-1",
  },
] as const;

export function Footer() {
  return (
    <footer className="site-footer">
      <Image
        src="/footer-sky.webp"
        alt=""
        fill
        sizes="100vw"
        className="footer-sky"
      />

      <div className="footer-doodles" aria-hidden="true">
        {FOOTER_DOODLES.map(({ name, path }) => (
          <svg
            key={name}
            className={`footer-doodle footer-doodle-${name}`}
            viewBox="0 0 40 40"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d={path} />
          </svg>
        ))}
        <span className="footer-dot footer-dot-1" />
        <span className="footer-dot footer-dot-2" />
        <span className="footer-dot footer-dot-3" />
        <span className="footer-dot footer-dot-4" />
      </div>

      <div className="footer-top-strip">
        <div className="footer-socials" aria-label="Haberry Studio social and contact links">
          <a
            href="https://wa.me/918590186881"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-social-btn"
            aria-label="WhatsApp"
          >
            <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M10 2.8a7 7 0 0 0-6.1 10.4L3 17l3.9-.9A7 7 0 1 0 10 2.8Z" />
              <path d="M7.8 7.5c.3-.5.7-.5 1-.1l.6 1c.2.3.1.6-.1.9l-.3.4c.4.8 1.1 1.4 1.9 1.8l.4-.3c.3-.2.6-.3.9-.1l1 .6c.4.3.4.7-.1 1-.6.4-1.5.5-2.4.1a6.6 6.6 0 0 1-3.1-3.1c-.4-.9-.3-1.8.2-2.2Z" />
            </svg>
          </a>

          <a
            href="https://instagram.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-social-btn"
            aria-label="Instagram"
          >
            <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6">
              <rect x="3.5" y="3.5" width="13" height="13" rx="3.8" />
              <circle cx="10" cy="10" r="3.1" />
              <circle cx="13.8" cy="6.2" r="0.8" fill="currentColor" stroke="none" />
            </svg>
          </a>

          <a
            href="https://facebook.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-social-btn"
            aria-label="Facebook"
          >
            <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M11.6 17.5v-6.6h2.2l.4-2.6h-2.6V6.7c0-.7.2-1.3 1.3-1.3h1.4V3.1c-.3 0-1.1-.1-2.1-.1-2.1 0-3.4 1.2-3.4 3.5v1.8H6.5v2.6h2.3v6.6h2.8Z" />
            </svg>
          </a>

          <a
            href="mailto:haberrydigital@gmail.com"
            className="footer-social-btn"
            aria-label="Email Haberry Studio"
          >
            <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2.8" y="4.5" width="14.4" height="11" rx="2" />
              <path d="m3.5 5.5 6.5 5 6.5-5" />
            </svg>
          </a>

          <a
            href="tel:+918590186881"
            className="footer-social-btn"
            aria-label="Call Haberry Studio"
          >
            <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5.2 3.4h2.5l1.2 3-1.4 1.1a9.2 9.2 0 0 0 5 5l1.1-1.4 3 1.2v2.5a1.6 1.6 0 0 1-1.7 1.6A11.4 11.4 0 0 1 3.6 5.1a1.6 1.6 0 0 1 1.6-1.7Z" />
            </svg>
          </a>
        </div>
      </div>

      <a className="footer-wordmark" href="#home" aria-label="Haberry Studio home">
        Haberry Studio<span aria-hidden="true">✦</span>
      </a>
      <Image
        src="/footer-foreground.png"
        alt=""
        fill
        sizes="100vw"
        className="footer-foreground"
      />
      <div className="footer-dark-layer" aria-hidden="true" />
    </footer>
  );
}
