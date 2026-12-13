import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";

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

const FOOTER_PAGES = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Clients", href: "/clients" },
  { label: "Testimonials", href: "/testimonials" },
  { label: "Tools", href: "/tools" },
  { label: "Contact", href: "/contact" },
] as const;

const FOOTER_WORKS = [
  { label: "Digital Marketing", href: "/services/digital-marketing" },
  { label: "Performance Ads", href: "/services/performance-marketing" },
  { label: "Content Creation", href: "/services/content-creation" },
  { label: "Web Design", href: "/services/website-development" },
  { label: "ERP, POS & SaaS", href: "/services/software-erp-saas" },
  { label: "Branding", href: "/services/branding-visual-identity" },
  { label: "E-Commerce", href: "/services/ecommerce-growth" },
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
      <Image
        src="/footer-foreground.webp"
        alt=""
        fill
        sizes="100vw"
        className="footer-foreground"
      />
      <div className="footer-dark-layer" aria-hidden="true" />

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

      <div className="footer-content">
        <div className="footer-brand-col">
          <Link
            className="footer-wordmark"
            data-reveal="rise"
            href="/"
            aria-label="Haberry Studio home"
          >
            haberry
            <br />
            studio<span>&#10022;</span>
          </Link>
        </div>

        <div className="footer-right-col" data-reveal="next">
          <div className="footer-columns">
            <div className="footer-col">
              <h3>PAGES</h3>
              <ul>
                {FOOTER_PAGES.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href}>{item.label}</Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="footer-col">
              <h3>OUR WORKS</h3>
              <ul>
                {FOOTER_WORKS.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href}>{item.label}</Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="footer-col">
              <h3>OFFICE ADDRESS</h3>
              <address className="footer-address">
                Haberry Studio
                <br />
                Kasaragod, Kerala,
                <br />
                India &ndash; 671121
              </address>

              <div className="footer-contact-links">
                <a href={`tel:${site.phone}`} className="footer-phone-link">
                  <svg
                    viewBox="0 0 20 20"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M5.2 3.4h2.5l1.2 3-1.4 1.1a9.2 9.2 0 0 0 5 5l1.1-1.4 3 1.2v2.5a1.6 1.6 0 0 1-1.7 1.6A11.4 11.4 0 0 1 3.6 5.1a1.6 1.6 0 0 1 1.6-1.7Z" />
                  </svg>
                  <span>{site.phone}</span>
                </a>
                <a href={`mailto:${site.email}`} className="footer-email-link">
                  {site.email}
                </a>
              </div>
            </div>
          </div>

          <div
            className="footer-bottom-socials"
            aria-label="Haberry Studio social and contact links"
          >
            <a
              href="https://wa.me/918590186881"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-circle-btn"
              aria-label="WhatsApp"
            >
              <svg
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M10 2.8a7 7 0 0 0-6.1 10.4L3 17l3.9-.9A7 7 0 1 0 10 2.8Z" />
                <path d="M7.8 7.5c.3-.5.7-.5 1-.1l.6 1c.2.3.1.6-.1.9l-.3.4c.4.8 1.1 1.4 1.9 1.8l.4-.3c.3-.2.6-.3.9-.1l1 .6c.4.3.4.7-.1 1-.6.4-1.5.5-2.4.1a6.6 6.6 0 0 1-3.1-3.1c-.4-.9-.3-1.8.2-2.2Z" />
              </svg>
            </a>

            <a
              href={`mailto:${site.email}`}
              className="footer-circle-btn"
              aria-label="Email Haberry Studio"
            >
              <svg
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="2.8" y="4.5" width="14.4" height="11" rx="2" />
                <path d="m3.5 5.5 6.5 5 6.5-5" />
              </svg>
            </a>

            <a
              href={`tel:${site.phone}`}
              className="footer-circle-btn"
              aria-label="Call Haberry Studio"
            >
              <svg
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M5.2 3.4h2.5l1.2 3-1.4 1.1a9.2 9.2 0 0 0 5 5l1.1-1.4 3 1.2v2.5a1.6 1.6 0 0 1-1.7 1.6A11.4 11.4 0 0 1 3.6 5.1a1.6 1.6 0 0 1 1.6-1.7Z" />
              </svg>
            </a>

            <Link
              href="/#about-us"
              className="footer-circle-btn"
              aria-label="Haberry Studio Kasaragod office"
            >
              <svg
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M10 17.2s5.2-4.6 5.2-8.7a5.2 5.2 0 1 0-10.4 0c0 4.1 5.2 8.7 5.2 8.7Z" />
                <circle cx="10" cy="8.5" r="1.8" />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
