import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ClientsShowcase } from "@/components/ClientsShowcase";
import { OpenConsultModalButton } from "@/components/ConsultModalContext";
import { Footer } from "@/components/Footer";
import { MobileBottomBar } from "@/components/MobileBottomBar";
import { Navbar } from "@/components/Navbar";
import { CLIENT_TRUST_METRICS } from "@/content/clients";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title:
    "100+ Happy Customers & Client Works — Best Digital Marketing Agency in Kasaragod",
  description:
    "Haberry Studio, the best digital marketing agency in Kasaragod, serves over 100+ happy customers across ERP systems, POS software, SaaS products, cafe management software, digital marketing, performance marketing, content marketing, web & mobile development. Call +918590186881.",
  alternates: { canonical: "/clients" },
  openGraph: {
    type: "website",
    url: "/clients",
    siteName: site.name,
    locale: "en_IN",
    title: "100+ Happy Customers & Works | Haberry Studio",
    description:
      "Over 100+ happy customers powered by Haberry Studio — the best digital marketing agency in Kasaragod building ERP systems, POS, SaaS products, cafe management software, digital marketing, performance marketing, and content marketing.",
    images: [
      {
        url: "/haberry-social.jpg",
        width: 1200,
        height: 630,
        alt: "Haberry Studio — 100+ Happy Customers in Kasaragod",
      },
    ],
  },
};

export default function ClientsPage() {
  return (
    <main className="tools-page">
      <Navbar />

      <section className="tools-hero" aria-labelledby="clients-hero-title">
        <div className="tools-hero-atmosphere" aria-hidden="true" />
        <div className="tools-hero-inner">
          <Link href="/" className="tools-back-link">
            <span aria-hidden="true">&larr;</span> Back to Home
          </Link>

          <span className="tools-hero-tag">
            100+ HAPPY CUSTOMERS &bull; KASARAGOD, KERALA
          </span>

          <h1 id="clients-hero-title">
            100+ Happy Customers Trust the Best Digital Marketing Agency in
            Kasaragod
          </h1>

          <p>
            <strong>Haberry Studio</strong>, the best digital marketing agency in
            Kasaragod, partners with <strong>over 100+ happy customers</strong>{" "}
            across Kerala, India, and global markets. Explore every type of work
            we deliver—from custom <strong>ERP systems</strong>,{" "}
            <strong>POS software</strong>, <strong>SaaS products</strong>, and{" "}
            <strong>cafe management software</strong> to{" "}
            <strong>digital marketing</strong>,{" "}
            <strong>performance marketing</strong>,{" "}
            <strong>content marketing</strong>, high-converting websites,
            mobile apps, and brand systems.
          </p>

          <div className="clients-hero-proof">
            <div className="clients-hero-avatars" aria-hidden="true">
              <Image src="/avatar-1.webp" alt="" width={40} height={40} />
              <Image src="/avatar-2.webp" alt="" width={40} height={40} />
              <Image src="/avatar-3.webp" alt="" width={40} height={40} />
            </div>
            <dl className="clients-hero-metrics">
              {CLIENT_TRUST_METRICS.map((metric) => (
                <div key={metric.label} className="clients-hero-metric">
                  <dt>{metric.label}</dt>
                  <dd>{metric.value}</dd>
                </div>
              ))}
            </dl>
          </div>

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

      <ClientsShowcase />

      <section
        className="kasargode-agency"
        aria-labelledby="clients-agency-title"
      >
        <div className="kasargode-agency-inner">
          <h2 id="clients-agency-title" className="kasargode-eyebrow">
            Join 100+ Happy Customers
          </h2>
          <h3 className="kasargode-subtitle">
            Best Digital Marketing Agency &amp; Software Partner in Kasaragod
          </h3>
          <p>
            Ready to launch an ERP system, POS, SaaS product, cafe management
            software, or high-ROI digital marketing, performance marketing, and
            content marketing campaign? Call{" "}
            <a className="agency-inline-link" href={`tel:${site.phone}`}>
              {site.phone}
            </a>{" "}
            or email{" "}
            <a className="agency-inline-link" href={`mailto:${site.email}`}>
              {site.email}
            </a>{" "}
            to grow with Haberry Studio.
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
