import type { Metadata } from "next";
import Link from "next/link";
import {
  OpenConsultModalButton,
  OpenRiaChatButton,
} from "@/components/ConsultModalContext";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { SocialLinks } from "@/components/SocialLinks";
import { StudioMapSection } from "@/components/StudioMapSection";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us — Best Digital Marketing Agency in Kasaragod",
  description:
    "Contact Haberry Studio, the best digital marketing agency and software studio in Kasaragod, Kerala. Call or WhatsApp +918590186881, email haberrydigital@gmail.com, or visit our Kasaragod office.",
  alternates: { canonical: "/contact" },
  openGraph: {
    type: "website",
    url: "/contact",
    siteName: site.name,
    locale: "en_IN",
    title: "Contact Haberry Studio | Best Digital Marketing Agency in Kasaragod",
    description:
      "Reach Haberry Studio in Kasaragod via WhatsApp, phone (+918590186881), or email (haberrydigital@gmail.com) for digital marketing, SEO, websites, ERP, POS, SaaS, and branding.",
    images: [
      {
        url: "/haberry-social.jpg",
        width: 1200,
        height: 630,
        alt: "Contact Haberry Studio — Kasaragod, Kerala",
      },
    ],
  },
};

export default function ContactPage() {
  return (
    <main className="tools-page">
      <Navbar />

      <section className="tools-hero" aria-labelledby="contact-hero-title">
        <div className="tools-hero-atmosphere" aria-hidden="true" />
        <div className="tools-hero-inner">
          <Link href="/" className="tools-back-link">
            <span aria-hidden="true">&larr;</span> Back to Home
          </Link>

          <span className="tools-hero-tag">
            CONTACT US &bull; KASARAGOD, KERALA, INDIA
          </span>

          <h1 id="contact-hero-title">
            Connect With Haberry Studio &mdash; Best Digital Marketing Agency in
            Kasaragod
          </h1>

          <p>
            Ready to grow your brand, run high-ROI ads, or build a custom
            website, mobile app, ERP, POS, or SaaS product? Reach our Kasaragod
            team directly by WhatsApp, phone, email, or visit our studio in
            Kerala.
          </p>

          <div className="tools-hero-actions">
            <a
              href={site.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="tools-hero-primary"
            >
              Chat on WhatsApp <span aria-hidden="true">&#8599;</span>
            </a>
            <a href={`tel:${site.phone}`} className="tools-hero-secondary">
              Call {site.phone} <span aria-hidden="true">&#8599;</span>
            </a>
            <OpenConsultModalButton
              variant="strategy"
              className="tools-hero-secondary"
            >
              Free Strategy Call <span aria-hidden="true">&#8599;</span>
            </OpenConsultModalButton>
          </div>
        </div>
      </section>

      <section
        className="tools-directory"
        aria-labelledby="contact-channels-title"
      >
        <div className="tools-directory-inner">
          <div className="tools-directory-head">
            <h2 id="contact-channels-title">
              Direct Contact Channels, Socials &amp; Studio Details
            </h2>
            <p>
              Choose your preferred way to talk to Haberry Studio—instant
              WhatsApp messaging, direct phone call, email, live chat with Ria,
              or visiting our office in Kasaragod.
            </p>
          </div>

          <ul className="tools-card-grid">
            <li className="tools-detail-card">
              <div className="tools-card-top">
                <span className="tools-card-icon clients-work-icon">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M12 3.2a8.8 8.8 0 0 0-7.6 13.1L3.2 21l4.9-1.2A8.8 8.8 0 1 0 12 3.2Z" />
                    <path d="M9.2 9.1c.3-.6.8-.6 1.2-.1l.8 1.2c.2.4.1.7-.1 1.1l-.4.5c.5 1 1.4 1.8 2.4 2.3l.5-.4c.4-.2.7-.3 1.1-.1l1.2.8c.5.4.5.9-.1 1.2-.8.5-1.9.6-3 .1a8.2 8.2 0 0 1-3.9-3.9c-.5-1.1-.4-2.2.3-2.7Z" />
                  </svg>
                </span>
                <span className="tools-card-badge">Fastest Reply</span>
              </div>
              <div className="tools-card-body">
                <h3>WhatsApp</h3>
                <span className="tools-card-purpose">{site.phone}</span>
                <p>
                  Message our team directly on WhatsApp for quick quotes, ad
                  campaigns, web/software demos, and ongoing project support.
                </p>
                <a
                  href={site.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-channel-cta"
                >
                  Open WhatsApp <span aria-hidden="true">&#8599;</span>
                </a>
              </div>
            </li>

            <li className="tools-detail-card">
              <div className="tools-card-top">
                <span className="tools-card-icon clients-work-icon">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M6.2 4h3l1.4 3.6-1.7 1.3a11 11 0 0 0 6 6l1.3-1.7 3.6 1.4v3A2 2 0 0 1 17.7 19.6 13.6 13.6 0 0 1 4.4 6.3 2 2 0 0 1 6.2 4Z" />
                  </svg>
                </span>
                <span className="tools-card-badge">Direct Line</span>
              </div>
              <div className="tools-card-body">
                <h3>Phone</h3>
                <span className="tools-card-purpose">{site.phone}</span>
                <p>
                  Speak directly with our Kasaragod digital marketing and
                  engineering leads. {site.hours}.
                </p>
                <a href={`tel:${site.phone}`} className="contact-channel-cta">
                  Call {site.phone} <span aria-hidden="true">&#8599;</span>
                </a>
              </div>
            </li>

            <li className="tools-detail-card">
              <div className="tools-card-top">
                <span className="tools-card-icon clients-work-icon">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <rect x="3.5" y="5.5" width="17" height="13" rx="2.2" />
                    <path d="m4.5 7 7.5 5.8L19.5 7" />
                  </svg>
                </span>
                <span className="tools-card-badge">Proposals &amp; Briefs</span>
              </div>
              <div className="tools-card-body">
                <h3>Email</h3>
                <span className="tools-card-purpose">{site.email}</span>
                <p>
                  Send project briefs, RFP documents, partnership requests, or
                  brand materials straight to our studio inbox.
                </p>
                <a
                  href={`mailto:${site.email}`}
                  className="contact-channel-cta"
                >
                  Email Studio <span aria-hidden="true">&#8599;</span>
                </a>
              </div>
            </li>

            <li className="tools-detail-card">
              <div className="tools-card-top">
                <span className="tools-card-icon clients-work-icon">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M12 20.5s6.2-5.5 6.2-10.3a6.2 6.2 0 1 0-12.4 0c0 4.8 6.2 10.3 6.2 10.3Z" />
                    <circle cx="12" cy="10.2" r="2.2" />
                  </svg>
                </span>
                <span className="tools-card-badge">Office Location</span>
              </div>
              <div className="tools-card-body">
                <h3>Kasaragod Studio</h3>
                <span className="tools-card-purpose">{site.address.full}</span>
                <p>
                  Meet our team in person in Kasaragod, Kerala, or connect
                  remotely from India, UAE, Saudi, Qatar, US, Europe &amp; Asia.
                </p>
                <a
                  href={site.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-channel-cta"
                >
                  Get Directions <span aria-hidden="true">&#8599;</span>
                </a>
              </div>
            </li>

            <li className="tools-detail-card">
              <div className="tools-card-top">
                <span className="tools-card-icon clients-work-icon">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M20 11.5a7.5 7.5 0 0 1-11.2 6.5L4 19.3l1.3-4.5A7.5 7.5 0 1 1 20 11.5Z" />
                    <path d="M9.5 11.5h.01M12 11.5h.01M14.5 11.5h.01" />
                  </svg>
                </span>
                <span className="tools-card-badge">Instant Assistant</span>
              </div>
              <div className="tools-card-body">
                <h3>Ask Ria (Live Chat)</h3>
                <span className="tools-card-purpose">
                  Quick Answers &bull; Demo Booking
                </span>
                <p>
                  Chat right here with Ria for instant pricing timelines,
                  service scope guidance, and free demo scheduling.
                </p>
                <OpenRiaChatButton className="contact-channel-cta">
                  Open Ria Chat <span aria-hidden="true">&#8599;</span>
                </OpenRiaChatButton>
              </div>
            </li>

            <li className="tools-detail-card">
              <div className="tools-card-top">
                <span className="tools-card-icon clients-work-icon">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <rect x="4" y="5" width="16" height="15" rx="2.2" />
                    <path d="M8 3.5v3M16 3.5v3M4 10h16M9 14.5h6" />
                  </svg>
                </span>
                <span className="tools-card-badge">Callback Request</span>
              </div>
              <div className="tools-card-body">
                <h3>Request Callback</h3>
                <span className="tools-card-purpose">
                  Project &amp; Strategy Call
                </span>
                <p>
                  Drop your phone number and our senior strategist will call you
                  back to map your marketing or software roadmap.
                </p>
                <OpenConsultModalButton
                  variant="strategy"
                  className="contact-channel-cta"
                >
                  Request a Call Back <span aria-hidden="true">&#8599;</span>
                </OpenConsultModalButton>
              </div>
            </li>
          </ul>

          <div className="contact-page-socials-wrap">
            <h3>Follow &amp; Connect Everywhere</h3>
            <SocialLinks variant="page" showLabels />
          </div>
        </div>
      </section>

      <div className="contact-page-form-wrap">
        <ContactSection />
      </div>

      <StudioMapSection />

      <Footer />
    </main>
  );
}
