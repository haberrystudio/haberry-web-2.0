import type { Metadata } from "next";
import Link from "next/link";
import { OpenConsultModalButton } from "@/components/ConsultModalContext";
import { Footer } from "@/components/Footer";
import { MobileBottomBar } from "@/components/MobileBottomBar";
import { Navbar } from "@/components/Navbar";
import { ToolsShowcase } from "@/components/ToolsShowcase";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Tools We Use — Digital Marketing & Web Development in Kasaragod",
  description:
    "Explore the complete stack of 25 tools used by Haberry Studio — the best digital marketing agency, content creation & ads agency, web developers, software developers, and product designers in Kasaragod. Call +918590186881.",
  alternates: { canonical: "/tools" },
  openGraph: {
    type: "website",
    url: "/tools",
    siteName: site.name,
    locale: "en_IN",
    title: "Tools We Use | Haberry Studio",
    description:
      "Tools powering Haberry Studio — the best digital marketing agency and web developers in Kasaragod.",
    images: [
      {
        url: "/haberry-social.jpg",
        width: 1200,
        height: 630,
        alt: "Haberry Studio — Best Digital Marketing Agency & Web Developers in Kasaragod",
      },
    ],
  },
};

export default function ToolsPage() {
  return (
    <main className="tools-page">
      <Navbar />

      <section className="tools-hero" aria-labelledby="tools-hero-title">
        <div className="tools-hero-atmosphere" aria-hidden="true" />
        <div className="tools-hero-inner">
          <Link href="/" className="tools-back-link">
            <span aria-hidden="true">&larr;</span> Back to Home
          </Link>

          <span className="tools-hero-tag">OUR TECH &amp; MARKETING STACK</span>

          <h1 id="tools-hero-title">
            Tools Used by the Best Digital Marketing Agency &amp; Web Developers
            in Kasaragod
          </h1>

          <p>
            At <strong>Haberry Studio</strong>, our digital marketing
            strategists, content &amp; ads creators, product designers, and
            full-stack web &amp; software developers in Kasaragod rely on
            industry-leading tools to turn ideas into measurable growth.
          </p>

          <div className="tools-hero-actions">
            <a href={`tel:${site.phone}`} className="tools-hero-primary">
              Call {site.phone} <span aria-hidden="true">&#8599;</span>
            </a>
            <Link href="/#contact" className="tools-hero-secondary">
              Book a Free Demo <span aria-hidden="true">&#8599;</span>
            </Link>
          </div>
        </div>
      </section>

      <ToolsShowcase />

      <section
        className="kasargode-agency"
        aria-labelledby="tools-agency-title"
      >
        <div className="kasargode-agency-inner">
          <h2 id="tools-agency-title" className="kasargode-eyebrow">
            Work With Us
          </h2>
          <h3 className="kasargode-subtitle">
            Best Digital Marketing Agency &amp; Web Developers in Kasaragod
          </h3>
          <p>
            Need a high-converting Next.js website, scroll-stopping ad reels, or
            full-funnel SEO &amp; Meta Ads growth? Reach{" "}
            <a className="agency-inline-link" href={`tel:${site.phone}`}>
              {site.phone}
            </a>{" "}
            or email{" "}
            <a className="agency-inline-link" href={`mailto:${site.email}`}>
              {site.email}
            </a>{" "}
            to start your project with Haberry Studio.
          </p>
          <OpenConsultModalButton className="agency-cta" variant="project">
            <span className="agency-cta-pill">Start Your Project</span>
            <span className="agency-cta-arrow" aria-hidden="true">
              &#8599;
            </span>
          </OpenConsultModalButton>
        </div>
      </section>

      <Footer />
      <MobileBottomBar />
    </main>
  );
}
