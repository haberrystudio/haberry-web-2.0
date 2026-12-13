import Image from "next/image";
import Link from "next/link";
import { SocialLinks } from "@/components/SocialLinks";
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

      <Link
        className="footer-wordmark"
        data-reveal="rise"
        href="/"
        aria-label="Haberry Studio home"
      >
        Haberry Studio
      </Link>

      <div className="footer-meta-panel" data-reveal="next">
        <div className="footer-meta-columns">
          <div className="footer-meta-col">
            <h3>PAGES</h3>
            <ul>
              {FOOTER_PAGES.map((item) => (
                <li key={item.href}>
                  <Link href={item.href}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-meta-col">
            <h3>OUR WORKS</h3>
            <ul>
              {FOOTER_WORKS.map((item) => (
                <li key={item.href}>
                  <Link href={item.href}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-meta-col">
            <h3>OFFICE ADDRESS</h3>
            <address className="footer-meta-address">
              Haberry Studio
              <br />
              Kasaragod, Kerala,
              <br />
              India &ndash; 671121
            </address>
            <div className="footer-meta-contact">
              <a href={`tel:${site.phone}`}>{site.phone}</a>
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </div>
          </div>
        </div>

        <div className="footer-center-bottom">
          <SocialLinks variant="footer" />

          <p className="footer-copyright">
            &copy; 2026 Haberry Studio. All rights reserved.
          </p>
        </div>
      </div>

      <Image
        src="/footer-foreground.webp"
        alt=""
        fill
        sizes="100vw"
        className="footer-foreground"
      />
      <div className="footer-dark-layer" aria-hidden="true" />
    </footer>
  );
}
