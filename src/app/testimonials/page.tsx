import type { Metadata } from "next";
import Link from "next/link";
import { OpenConsultModalButton } from "@/components/ConsultModalContext";
import { Footer } from "@/components/Footer";
import { MobileBottomBar } from "@/components/MobileBottomBar";
import { Navbar } from "@/components/Navbar";
import { TestimonialsDirectory } from "@/components/TestimonialsDirectory";
import { CUSTOMER_REVIEWS } from "@/content/testimonials";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title:
    "105+ Happy Customer Feedbacks — Best Digital Marketing Agency & Software Developers",
  description:
    "Read 105+ verified customer feedbacks for Haberry Studio, the best digital marketing agency and custom software developers in Kasaragod, Kerala—serving India, UAE, Saudi Arabia, Qatar, USA, UK, Europe, Japan, China, Russia, and Singapore. Call +918590186881.",
  alternates: { canonical: "/testimonials" },
  openGraph: {
    type: "website",
    url: "/testimonials",
    siteName: site.name,
    locale: "en_IN",
    title: "Our Happy Customer Feedbacks | Haberry Studio",
    description:
      "105+ client reviews across Kerala, India, UAE, Saudi Arabia, Qatar, USA, UK, Europe, Japan, China & Russia praising Haberry Studio as the best digital marketing agency and software developers.",
    images: [
      {
        url: "/haberry-social.jpg",
        width: 1200,
        height: 630,
        alt: "Haberry Studio — 105+ Happy Customer Feedbacks Worldwide",
      },
    ],
  },
};

export default function TestimonialsPage() {
  return (
    <main className="tools-page">
      <Navbar />

      <section
        className="tools-hero"
        aria-labelledby="testimonials-hero-title"
      >
        <div className="tools-hero-atmosphere" aria-hidden="true" />
        <div className="tools-hero-inner">
          <div className="service-breadcrumbs">
            <Link href="/" className="tools-back-link">
              <span aria-hidden="true">&larr;</span> Back to Home
            </Link>
            <Link href="/clients" className="tools-back-link">
              All Clients &amp; Works
            </Link>
          </div>

          <span className="tools-hero-tag">
            {CUSTOMER_REVIEWS.length}+ HAPPY CUSTOMER FEEDBACKS &bull; KERALA TO
            GLOBAL TECH HUBS
          </span>

          <h1 id="testimonials-hero-title">
            Our Happy Customer Feedbacks Worldwide
          </h1>

          <p>
            Businesses across <strong>Kasaragod</strong>,{" "}
            <strong>Kerala &amp; India</strong>, <strong>UAE</strong>,{" "}
            <strong>Saudi Arabia</strong>, <strong>Qatar</strong>,{" "}
            <strong>USA</strong>, <strong>UK</strong>, <strong>Europe</strong>,{" "}
            <strong>Japan</strong>, <strong>China</strong>,{" "}
            <strong>Russia</strong>, and <strong>Singapore</strong> trust{" "}
            <strong>Haberry Studio</strong> as their{" "}
            <strong>best digital marketing agency</strong> and dedicated{" "}
            <strong>software developers</strong>—delivering lasting business
            value across digital marketing, ERP systems, POS, SaaS products,
            cafe management software, websites, and branding.
          </p>

          <div className="tools-hero-actions">
            <a href={`tel:${site.phone}`} className="tools-hero-primary">
              Call {site.phone} <span aria-hidden="true">&#8599;</span>
            </a>
            <OpenConsultModalButton
              variant="strategy"
              className="tools-hero-secondary"
            >
              Get a Free Strategy Call <span aria-hidden="true">&#8599;</span>
            </OpenConsultModalButton>
          </div>
        </div>
      </section>

      <TestimonialsDirectory />

      <section
        className="kasargode-agency"
        aria-labelledby="testimonials-agency-title"
      >
        <div className="kasargode-agency-inner">
          <h2 id="testimonials-agency-title" className="kasargode-eyebrow">
            Rated 5.0 by 100+ Brands
          </h2>
          <h3 className="kasargode-subtitle">
            Best Digital Marketing Agency &amp; Software Developers in Kasaragod
          </h3>
          <p>
            Ready to experience real business value from the best digital
            marketing agency and software developers in Kasaragod? Call{" "}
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
