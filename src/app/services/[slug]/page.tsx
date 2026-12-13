import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { OpenConsultModalButton } from "@/components/ConsultModalContext";
import { Footer } from "@/components/Footer";
import { MobileBottomBar } from "@/components/MobileBottomBar";
import { Navbar } from "@/components/Navbar";
import { SERVICE_CATALOG, getServiceBySlug } from "@/content/services";
import { site } from "@/lib/site";

export function generateStaticParams() {
  return SERVICE_CATALOG.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) {
    return { title: "Service Not Found" };
  }

  return {
    title: `${service.title} — Best Digital Marketing Agency in Kasaragod`,
    description: `${service.summary} Call Haberry Studio at ${site.phone}.`,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: {
      type: "website",
      url: `/services/${service.slug}`,
      siteName: site.name,
      locale: "en_IN",
      title: `${service.title} | Haberry Studio — Best Digital Marketing Agency in Kasaragod`,
      description: service.summary,
      images: [
        {
          url: "/haberry-social.jpg",
          width: 1200,
          height: 630,
          alt: `${service.title} — Haberry Studio, Best Digital Marketing Agency in Kasaragod`,
        },
      ],
    },
  };
}

function ServiceDetailFallback() {
  return (
    <>
      <section className="tools-hero" aria-hidden="true">
        <div className="tools-hero-atmosphere" />
        <div className="tools-hero-inner">
          <div className="service-breadcrumbs">
            <Link href="/services" className="tools-back-link">
              <span aria-hidden="true">&larr;</span> All Services
            </Link>
            <Link href="/" className="tools-back-link">
              Home
            </Link>
          </div>
          <span className="tools-hero-tag">
            HABERRY STUDIO &bull; BEST DIGITAL MARKETING AGENCY IN KASARAGOD
          </span>
          <h1>Loading Service Guide...</h1>
          <p>
            Haberry Studio, the best digital marketing agency in Kasaragod,
            builds strategy, creative, and software solutions tailored to your
            business.
          </p>
        </div>
      </section>
      <section className="service-detail-section" aria-hidden="true">
        <div className="service-detail-inner" />
      </section>
    </>
  );
}

async function ServiceDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) {
    notFound();
  }

  const otherServices = SERVICE_CATALOG.filter(
    (item) => item.slug !== service.slug,
  );

  return (
    <>
      <section className="tools-hero" aria-labelledby="service-detail-title">
        <div className="tools-hero-atmosphere" aria-hidden="true" />
        <div className="tools-hero-inner">
          <div className="service-breadcrumbs">
            <Link href="/services" className="tools-back-link">
              <span aria-hidden="true">&larr;</span> All Services
            </Link>
            <Link href="/" className="tools-back-link">
              Home
            </Link>
          </div>

          <span className="tools-hero-tag">
            SERVICE {service.number} &bull; {service.categoryLabel.toUpperCase()}{" "}
            &bull; BEST DIGITAL MARKETING AGENCY IN KASARAGOD
          </span>

          <h1 id="service-detail-title">
            {service.title} by Haberry Studio
          </h1>

          <p>{service.summary}</p>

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

      <section
        className="service-detail-section"
        aria-labelledby="how-we-provide-title"
      >
        <div className="service-detail-inner">
          <article className="service-detail-article">
            <div className="service-detail-block">
              <h2 id="how-we-provide-title">
                How Haberry Studio Provides {service.title}
              </h2>
              <p className="service-detail-lead">{service.tagline}</p>
              <div className="service-detail-copy">
                {service.howWeProvide.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </div>

            <div className="service-detail-block">
              <h2>Our Step-by-Step Delivery Process</h2>
              <ol className="service-process-grid">
                {service.process.map((item) => (
                  <li key={item.step} className="service-process-card">
                    <span className="service-process-num">{item.step}</span>
                    <h3>{item.title}</h3>
                    <p>{item.detail}</p>
                  </li>
                ))}
              </ol>
            </div>

            <div className="service-kasaragod-callout">
              <h3>Best Digital Marketing Agency in Kasaragod</h3>
              <p>{service.kasaragodStatement}</p>
            </div>
          </article>

          <aside className="service-detail-sidebar">
            <div className="service-sidebar-card">
              <h3>What We Deliver</h3>
              <ul className="service-sidebar-list">
                {service.deliverables.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <div className="service-sidebar-cta">
                <OpenConsultModalButton
                  variant="project"
                  className="tools-hero-primary"
                >
                  Start a Project <span aria-hidden="true">&#8599;</span>
                </OpenConsultModalButton>
                <a
                  href={`https://wa.me/918590186881`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tools-hero-secondary"
                >
                  Chat on WhatsApp <span aria-hidden="true">&#8599;</span>
                </a>
              </div>
            </div>

            <div className="service-sidebar-card">
              <h3>Explore Other Services</h3>
              <nav
                className="service-other-links"
                aria-label="Other Haberry Studio services"
              >
                {otherServices.map((other) => (
                  <Link
                    key={other.slug}
                    href={`/services/${other.slug}`}
                    className="service-other-link"
                  >
                    <span>
                      {other.number}. {other.title}
                    </span>
                    <span aria-hidden="true">&rarr;</span>
                  </Link>
                ))}
              </nav>
            </div>
          </aside>
        </div>
      </section>

      <section
        className="kasargode-agency"
        aria-labelledby="service-detail-agency-title"
      >
        <div className="kasargode-agency-inner">
          <h2 id="service-detail-agency-title" className="kasargode-eyebrow">
            Partner With Us
          </h2>
          <h3 className="kasargode-subtitle">
            Best Digital Marketing Agency in Kasaragod — Ready to Grow?
          </h3>
          <p>
            Ready to launch {service.shortTitle} with Haberry Studio, the best
            digital marketing agency in Kasaragod? Call{" "}
            <a className="agency-inline-link" href={`tel:${site.phone}`}>
              {site.phone}
            </a>{" "}
            or email{" "}
            <a className="agency-inline-link" href={`mailto:${site.email}`}>
              {site.email}
            </a>{" "}
            to schedule your free strategy call.
          </p>
          <OpenConsultModalButton className="agency-cta" variant="project">
            <span className="agency-cta-pill">Start Your Project</span>
            <span className="agency-cta-arrow" aria-hidden="true">
              &#8599;
            </span>
          </OpenConsultModalButton>
        </div>
      </section>
    </>
  );
}

export default function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <main className="tools-page">
      <Navbar />
      <Suspense fallback={<ServiceDetailFallback />}>
        <ServiceDetailContent params={params} />
      </Suspense>
      <Footer />
      <MobileBottomBar />
    </main>
  );
}
