import type { Metadata } from "next";
import Link from "next/link";
import { OpenConsultModalButton } from "@/components/ConsultModalContext";
import { Footer } from "@/components/Footer";
import { MobileBottomBar } from "@/components/MobileBottomBar";
import { Navbar } from "@/components/Navbar";
import { ServicesDirectory } from "@/components/ServicesDirectory";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Our Services — Best Digital Marketing Agency in Kasaragod",
  description:
    "Explore all services offered by Haberry Studio, the best digital marketing agency in Kasaragod: Digital Marketing, Performance Marketing, SEO, Content Creation, E-Commerce Growth, Websites, Mobile Apps, ERP Systems, POS, SaaS Products, Branding & UI/UX. Call +918590186881.",
  alternates: { canonical: "/services" },
  openGraph: {
    type: "website",
    url: "/services",
    siteName: site.name,
    locale: "en_IN",
    title: "Our Services | Haberry Studio — Best Digital Marketing Agency in Kasaragod",
    description:
      "Read how Haberry Studio, the best digital marketing agency in Kasaragod, delivers digital marketing, SEO, content creation, custom websites, ERP, POS, SaaS, mobile apps, and branding.",
    images: [
      {
        url: "/haberry-social.jpg",
        width: 1200,
        height: 630,
        alt: "Haberry Studio — Best Digital Marketing Agency in Kasaragod Services",
      },
    ],
  },
};

export default function ServicesPage() {
  return (
    <main className="tools-page">
      <Navbar />

      <section className="tools-hero" aria-labelledby="services-hero-title">
        <div className="tools-hero-atmosphere" aria-hidden="true" />
        <div className="tools-hero-inner">
          <Link href="/" className="tools-back-link">
            <span aria-hidden="true">&larr;</span> Back to Home
          </Link>

          <span className="tools-hero-tag">
            OUR SERVICES &bull; BEST DIGITAL MARKETING AGENCY IN KASARAGOD
          </span>

          <h1 id="services-hero-title">
            All Services by Haberry Studio — Best Digital Marketing Agency in
            Kasaragod
          </h1>

          <p>
            <strong>Haberry Studio</strong> is the best digital marketing agency
            in Kasaragod, built for founders and brands who want strategy,
            creative production, software engineering, and measurable growth under
            one roof. Explore every service below to read plainly how our
            Kasaragod team plans, builds, and scales results for your business.
          </p>

          <div className="tools-hero-actions">
            <a href={`tel:${site.phone}`} className="tools-hero-primary">
              Call {site.phone} <span aria-hidden="true">&#8599;</span>
            </a>
            <OpenConsultModalButton
              variant="project"
              className="tools-hero-secondary"
            >
              Start a Project <span aria-hidden="true">&#8599;</span>
            </OpenConsultModalButton>
          </div>
        </div>
      </section>

      <ServicesDirectory />

      <section
        className="kasargode-agency"
        aria-labelledby="services-agency-title"
      >
        <div className="kasargode-agency-inner">
          <h2 id="services-agency-title" className="kasargode-eyebrow">
            Haberry Studio &bull; Kasaragod, Kerala
          </h2>
          <h3 className="kasargode-subtitle">
            Work With the Best Digital Marketing Agency in Kasaragod
          </h3>
          <p>
            Looking for one reliable team to handle your digital marketing,
            performance ads, SEO, content creation, website, mobile app, ERP,
            POS, or SaaS product? Haberry Studio is the best digital marketing
            agency in Kasaragod—call{" "}
            <a className="agency-inline-link" href={`tel:${site.phone}`}>
              {site.phone}
            </a>{" "}
            or email{" "}
            <a className="agency-inline-link" href={`mailto:${site.email}`}>
              {site.email}
            </a>{" "}
            today.
          </p>
          <OpenConsultModalButton className="agency-cta" variant="strategy">
            <span className="agency-cta-pill">Get a Free Strategy Call</span>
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
