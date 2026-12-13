import type { Metadata } from "next";
import Image from "next/image";
import { site } from "@/lib/site";
import { ContactSection } from "@/components/ContactSection";
import { FaqSection } from "@/components/FaqSection";
import { Footer } from "@/components/Footer";
import { HeroCurtainReveal } from "@/components/HeroCurtainReveal";
import { InteractiveGlobe } from "@/components/InteractiveGlobe";
import { MobileBottomBar } from "@/components/MobileBottomBar";
import { Navbar } from "@/components/Navbar";
import { OurTeamSection } from "@/components/OurTeamSection";
import { OurWorksSection } from "@/components/OurWorksSection";
import { ServicesSection } from "@/components/ServicesSection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { WhatWeMakeSection } from "@/components/WhatWeMakeSection";

const CLIENT_ROW_ONE = [
  { id: "cadence", name: "CADENCE", style: "tracked-blue" },
  { id: "kalaa", name: "Kalaa", style: "badge-indigo" },
  { id: "daring", name: "Daring.", style: "bold-green" },
  { id: "flowcode", name: "FLOWCODE", style: "square-black" },
  { id: "nila", name: "NilaHealth", style: "split-cyan" },
  { id: "earned", name: "Earned", style: "serif-dark" },
  { id: "zoya", name: "ZOYA STUDIO", style: "pill-violet" },
] as const;

const CLIENT_ROW_TWO = [
  { id: "levels", name: "L E V E L S", style: "wide-slate" },
  { id: "mnml", name: "m n m l", style: "mono-light" },
  { id: "modernlife", name: "Modern life", style: "italic-mix" },
  { id: "sustain", name: "SUSTAIN CO", style: "leaf-dark" },
  { id: "jump", name: "jump", style: "neon-lime" },
  { id: "springboard", name: "Springboard", style: "dot-amber" },
  { id: "coastal", name: "CoastalMedia", style: "mint-mark" },
] as const;

const POPULAR_TOOLS = [
  { name: "Meta Ads", logo: "logos/meta-icon" },
  { name: "Google Ads", logo: "logos/google-ads" },
  { name: "Gmail", logo: "logos/google-gmail" },
  { name: "Instagram", logo: "logos/instagram-icon" },
  { name: "ChatGPT", logo: "simple-icons/openai" },
  { name: "Claude", logo: "simple-icons/claude", color: "D97757" },
  { name: "Figma", logo: "logos/figma" },
  { name: "Antigravity", logo: "https://svgl.app/library/antigravity.svg" },
  { name: "SEO Tools", logo: "lucide/search-check", color: "123A61" },
  { name: "Google Search Console", logo: "logos/google-search-console" },
  { name: "Google Analytics", logo: "logos/google-analytics" },
  { name: "CapCut", logo: "arcticons/capcut" },
  { name: "Adobe Premiere Pro", logo: "logos/adobe-premiere" },
  { name: "After Effects", logo: "logos/adobe-after-effects" },
  { name: "Photoshop", logo: "logos/adobe-photoshop" },
];

const MORE_TOOLS = [
  { name: "Canva", logo: "https://cdn.jsdelivr.net/npm/simple-icons@11.15.0/icons/canva.svg" },
  { name: "Google Drive", logo: "logos/google-drive" },
  { name: "Google Sheets", logo: "https://svgl.app/library/google-sheets.svg" },
  { name: "ElevenLabs", logo: "simple-icons/elevenlabs" },
  { name: "Shopify", logo: "logos/shopify" },
  { name: "Next.js", logo: "logos/nextjs-icon" },
  { name: "React", logo: "logos/react" },
  { name: "GitHub", logo: "logos/github-icon" },
  { name: "Vercel", logo: "logos/vercel-icon" },
  { name: "Cloudflare", logo: "logos/cloudflare-icon" },
];

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: site.name,
    locale: "en_IN",
    title: site.title,
    description: site.description,
    images: [
      {
        url: "/haberry-social.jpg",
        width: 1200,
        height: 630,
        alt: "Haberry Studio — Best Digital Marketing Agency in Kasaragod",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
    images: [
      {
        url: "/haberry-social.jpg",
        alt: "Haberry Studio — Best Digital Marketing Agency in Kasaragod",
      },
    ],
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["Organization", "ProfessionalService"],
      "@id": `${site.url}/#organization`,
      name: site.name,
      url: `${site.url}/`,
      description: site.description,
      image: `${site.url}/haberry-social.jpg`,
      logo: `${site.url}/icon.png`,
      email: site.email,
      telephone: site.phone,
      areaServed: ["Kasaragod", "Kerala", "India"],
      address: {
        "@type": "PostalAddress",
        addressLocality: "Kasaragod",
        addressRegion: "Kerala",
        addressCountry: "IN",
      },
    },
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      url: `${site.url}/`,
      name: site.name,
      description: site.description,
      inLanguage: "en-IN",
      publisher: { "@id": `${site.url}/#organization` },
    },
  ],
};

function ToolLogo({ name, logo, color }: { name: string; logo: string; color?: string }) {
  const source = logo.startsWith("https://")
    ? logo
    : `https://api.iconify.design/${logo}.svg?color=%23${color ?? "111827"}`;

  return (
    <li title={name}>
      <Image src={source} alt={name} width={28} height={28} unoptimized />
    </li>
  );
}

export default function Home() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
      />
      <Navbar />
      <HeroCurtainReveal
        hero={
          <div className="studio-hero" id="home">
            <svg width="0" height="0" className="hero-clip-defs" aria-hidden="true">
              <defs>
                <clipPath id="heroBezelClip" clipPathUnits="objectBoundingBox">
                  <path d="M 0 0 H 1 V 0.814 H 0.755 Q 0.730 0.814 0.716 0.848 L 0.664 0.975 Q 0.654 1 0.638 1 H 0.362 Q 0.346 1 0.336 0.975 L 0.284 0.848 Q 0.270 0.814 0.245 0.814 H 0 Z" />
                </clipPath>
                <clipPath id="heroBezelClipMobile" clipPathUnits="objectBoundingBox">
                  <path d="M 0 0 H 1 V 0.915 H 0.855 Q 0.830 0.915 0.816 0.934 L 0.774 0.986 Q 0.764 1 0.748 1 H 0.252 Q 0.236 1 0.226 0.986 L 0.184 0.934 Q 0.170 0.915 0.145 0.915 H 0 Z" />
                </clipPath>
              </defs>
            </svg>
            <div className="hero-bezel-shadow-wrap" aria-hidden="true">
              <div className="hero-bezel-bg" />
            </div>

      <section className="hero-stage" aria-labelledby="hero-title">
        <div className="hero-atmosphere" aria-hidden="true" />
        <div className="hero-wordmark" aria-hidden="true">
          HABERRY
        </div>

        <div className="hero-centerpiece">
          <Image
            src="/hero-coffee-cat.webp"
            alt="Gray cat wearing sunglasses and holding a takeaway coffee cup"
            fill
            preload
            sizes="(max-width: 310px) 164px, (max-width: 540px) 53vw, (max-width: 768px) 286px, (max-width: 1024px) 56vw, 560px"
          />
        </div>

        {/* Stepped glowing connector circuit & central pulse node */}
        <div className="hero-circuit" aria-hidden="true">
          <svg
            viewBox="0 0 1200 640"
            preserveAspectRatio="none"
            className="hero-circuit-svg"
          >
            <path
              d="M 248 418 H 580 Q 600 418 600 418 H 736 Q 752 418 752 402 V 230 Q 752 214 768 214 H 1040"
              fill="none"
              stroke="rgba(255,255,255,0.62)"
              strokeWidth="1.25"
              vectorEffect="non-scaling-stroke"
            />
            <path
              d="M 108 508 H 430"
              fill="none"
              stroke="rgba(255,255,255,0.34)"
              strokeWidth="1.25"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
          <span className="hero-circuit-node" />
          <span className="hero-circuit-dash" />
        </div>

        {/* Floating social-proof pill */}
        <div className="hero-proof-pill" aria-label="Client trust metric">
          <div className="proof-avatars" aria-hidden="true">
            <span className="avatar av-1">
              <Image
                src="/avatar-1.webp"
                alt=""
                width={140}
                height={140}
                sizes="32px"
              />
            </span>
            <span className="avatar av-2">
              <Image
                src="/avatar-2.webp"
                alt=""
                width={140}
                height={140}
                sizes="32px"
              />
            </span>
            <span className="avatar av-3">
              <Image
                src="/avatar-3.webp"
                alt=""
                width={140}
                height={140}
                sizes="32px"
              />
            </span>
          </div>
          <div className="proof-copy">
            <strong>100+</strong>
            <span>Clients</span>
          </div>
        </div>

        {/* Left glass card with 3D Earth globe */}
        <aside className="hero-studio-card" id="studio" aria-label="About Haberry">
          <div className="studio-orb-wrap" aria-hidden="true">
            <picture>
              <source
                media="(min-width: 769px) and (prefers-reduced-motion: no-preference)"
                srcSet="/hero-globe-rotation.webp"
              />
              <Image
                src="/hero-globe.webp"
                alt=""
                width={180}
                height={180}
                className="studio-orb-img"
              />
            </picture>
          </div>
          <p className="studio-card-title">
            <strong>Design &amp; Build</strong>{" "}
            <span>Digital Products</span>{" "}
            <span>From Kerala, For</span>{" "}
            <strong>Global Brands</strong>
          </p>
        </aside>

        {/* Right stacked service cards */}
        <aside className="hero-services" aria-label="Services">
          <div className="service-deck">
            <div className="service-card service-card-top">
              <span className="sc-title">Brand &amp; Design</span>
              <span className="sc-brand">
                <Image
                  src="/logos/haberry-wordmark-light.webp"
                  alt="haberry"
                  width={640}
                  height={238}
                  className="sc-brand-logo"
                />
              </span>
            </div>

            <div className="service-card service-card-mid">
              <span className="sc-title">Web &amp; Software</span>
              <span className="sc-brand">
                <Image
                  src="/logos/haberry-wordmark.webp"
                  alt="haberry"
                  width={640}
                  height={238}
                  className="sc-brand-logo"
                />
              </span>
            </div>

            <div className="service-card service-card-front">
              <div className="sc-front-top">
                <span className="sc-title">Digital Marketing</span>
                <span className="sc-brand">
                  <Image
                    src="/logos/haberry-wordmark-light.webp"
                    alt="haberry"
                    width={640}
                    height={238}
                    className="sc-brand-logo sc-brand-logo-lg"
                  />
                </span>
              </div>
              <div className="sc-front-code">
                BRAND &nbsp;&bull;&nbsp; WEB &nbsp;&bull;&nbsp; GROWTH
              </div>
              <div className="sc-front-bottom">
                <span className="sc-front-meta">Full-Stack Creative</span>
                <span className="sc-front-badge">STUDIO</span>
              </div>
            </div>
          </div>
        </aside>

        {/* Center lower CTA & bold white headline */}
        <div className="hero-copy">
          <a className="hero-cta-pill" href="#services">
            Explore services <span aria-hidden="true">&rarr;</span>
          </a>
          <h1 id="hero-title">Grow beyond ordinary</h1>
        </div>

        {/* Bottom angled white cutout wings */}
        <div className="hero-footer">
          <svg
            className="hero-footer-cutout"
            viewBox="0 0 1440 164"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d="
                M 0 0
                H 356
                Q 392 0 412 30
                L 480 128
                Q 496 150 524 150
                H 916
                Q 944 150 960 128
                L 1028 30
                Q 1048 0 1084 0
                H 1440
                V 164
                H 0
                Z
              "
              fill="#ffffff"
            />
          </svg>
          <svg
            className="hero-footer-cutout-mobile"
            viewBox="0 0 1000 85"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d="
                M 0 0
                H 145
                Q 170 0 184 19
                L 226 71
                Q 236 85 252 85
                H 748
                Q 764 85 774 71
                L 816 19
                Q 830 0 855 0
                H 1000
                V 85
                H 0
                Z
              "
              fill="#ffffff"
            />
          </svg>

          <div className="hero-footer-panel hero-footer-left">
            <span className="footer-tag">OUR SERVICES</span>
            <div className="footer-left-copy">
              <p>
                Haberry empowers brands with design, software, and growth under one
                roof.
              </p>
              <a href="#services">
                OUR SERVICES <span aria-hidden="true">&#8599;</span>
              </a>
            </div>
          </div>

          <div className="hero-footer-panel hero-footer-right">
            <span className="footer-tag">CLIENT IMPACT</span>
            <div className="footer-stat-row">
              <strong className="footer-stat">100+</strong>
              <span className="footer-stat-copy">
                Products Shipped
                <br />
                With Haberry
              </span>
            </div>
            <a href="mailto:haberrydigital@gmail.com">
              START A PROJECT <span aria-hidden="true">&#8599;</span>
            </a>
          </div>
        </div>
      </section>
      </div>
        }
        below={
          <>
      <section className="supported-section" aria-labelledby="popular-tools-title">
        <div className="supported-inner">
          <div className="supported-toolkit" data-reveal="rise">
            <h2 id="popular-tools-title" className="supported-heading">Popular Tools We Use</h2>
            <ul className="supported-tools">
              {POPULAR_TOOLS.map((tool) => <ToolLogo key={tool.name} {...tool} />)}
            </ul>
            <details className="supported-more">
              <summary className="supported-view-more">
                <span className="supported-more-closed">View more</span>
                <span className="supported-more-open">View less</span>
              </summary>
              <ul className="supported-tools" aria-label="More tools">
                {MORE_TOOLS.map((tool) => <ToolLogo key={tool.name} {...tool} />)}
              </ul>
            </details>
          </div>

          <div className="supported-results" data-reveal="next">
            <dl className="supported-metrics">
              <div className="supported-metric">
                <dt>Clients</dt>
                <dd>100+</dd>
              </div>
              <div className="supported-metric">
                <dt>Impressions</dt>
                <dd>50M</dd>
              </div>
              <div className="supported-metric">
                <dt>Projects</dt>
                <dd>250+</dd>
              </div>
            </dl>
            <div className="supported-customers">
              <div className="supported-avatars" aria-hidden="true">
                <span className="s-avatar s-av-1">
                  <Image src="/avatar-1.webp" alt="" width={140} height={140} />
                </span>
                <span className="s-avatar s-av-2">
                  <Image src="/avatar-2.webp" alt="" width={140} height={140} />
                </span>
                <span className="s-avatar s-av-3">
                  <Image src="/avatar-3.webp" alt="" width={140} height={140} />
                </span>
              </div>
              <div className="supported-customers-copy">
                <h3>Hundreds of Happy Customers</h3>
                <a className="supported-view-more" href="#testimonials" aria-label="View more customer testimonials">
                  View more <span aria-hidden="true">&rarr;</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="global-reach" aria-labelledby="global-reach-title">
        <svg
          className="global-reach-slope"
          viewBox="0 0 1440 540"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="
              M 148 0
              H 1292
              Q 1326 0 1334 32
              L 1440 540
              H 0
              L 106 32
              Q 114 0 148 0
              Z
            "
            fill="#10314b"
          />
        </svg>
        <div className="global-reach-panel" data-reveal="rise">
          <svg
            className="global-reach-cutout"
            viewBox="0 0 280 130"
            aria-hidden="true"
          >
            <path fill="white" d="M0 0H280C265 0 263 9 260 24C246 84 203 126 140 126S34 84 20 24C17 9 15 0 0 0Z" />
          </svg>
          <InteractiveGlobe />
          <h2 id="global-reach-title">Grow beyond<br />borders with Haberry</h2>
          <p>Reach new customers with a distinctive brand, an online store, and campaigns built for your next market.</p>
          <a href="mailto:haberrydigital@gmail.com">Start a project <span aria-hidden="true">&rarr;</span></a>
        </div>
      </section>

      <section
        className="kasargode-agency"
        id="about-us"
        aria-labelledby="kasargode-agency-title"
      >
        <div className="kasargode-agency-inner" data-reveal="rise">
          <p className="kasargode-eyebrow">About Us</p>
          <h2 id="kasargode-agency-title" className="kasargode-subtitle">
            Best Digital Marketing Agency in Kasaragod, Kerala
          </h2>
          <p>
            Haberry Studio is the best digital marketing agency in Kasaragod
            helping brands grow through
            {" "}<a className="agency-inline-link" href="#service-marketing">SEO and paid campaigns</a>,
            social media, and content production. From our Kasaragod studio,
            we also build brand identities, websites, and custom software for
            startups and established businesses&mdash;reach us at
            {" "}<a className="agency-inline-link" href={`tel:${site.phone}`}>{site.phone}</a>. Explore
            {" "}<a className="agency-inline-link" href="#works">our design work</a> or see
            {" "}<a className="agency-inline-link" href="#process">how we run a project</a>.
          </p>
          <a className="agency-cta" href="mailto:haberrydigital@gmail.com">
            <span className="agency-cta-pill">Get a Free Strategy Call</span>
            <span className="agency-cta-arrow" aria-hidden="true">
              &#8599;
            </span>
          </a>
        </div>
      </section>
          </>
        }
      />

      <WhatWeMakeSection />

      <OurWorksSection />
      <ServicesSection />

      <section
        className="process-section"
        id="process"
        aria-labelledby="process-title"
      >
        <div className="process-card-shell">
          <h2 id="process-title" className="process-heading" data-reveal="rise">
            OUR PROCESS
          </h2>

          <div className="process-grid">
            <article className="process-step process-step-amber" data-reveal="rise">
              <div className="process-step-top">
                <h3>Discover</h3>
                <p>
                  We begin by learning about your goals, audience, and vision to
                  build a foundation for the project.
                </p>
              </div>
              <span className="process-num" aria-hidden="true">
                01
              </span>
            </article>

            <article className="process-step process-step-gray" data-reveal="next">
              <div className="process-step-top">
                <h3>Design</h3>
                <p>
                  We create clean, user-focused designs that reflect your brand
                  and deliver a seamless experience.
                </p>
              </div>
              <span className="process-num" aria-hidden="true">
                02
              </span>
            </article>

            <article className="process-step process-step-black" data-reveal="middle">
              <div className="process-step-top">
                <h3>Build</h3>
                <p>
                  The approved design is developed into a fast, responsive, and
                  fully functional digital product.
                </p>
              </div>
              <span className="process-num" aria-hidden="true">
                03
              </span>
            </article>

            <article className="process-step process-step-gray" data-reveal="last">
              <div className="process-step-top">
                <h3>Launch</h3>
                <p>
                  After testing and refinement, we deploy the project and ensure
                  everything performs smoothly.
                </p>
              </div>
              <span className="process-num" aria-hidden="true">
                04
              </span>
            </article>
          </div>
        </div>
      </section>

      <section
        className="clients-section"
        id="clients"
        aria-labelledby="clients-title"
      >
        <div className="clients-header" data-reveal="rise">
          <h2 id="clients-title" className="clients-title">
            Our Clients
          </h2>
          <p className="clients-subtitle">
            Trusted by high-growth brands across industries
          </p>
        </div>

        <div className="clients-marquee" data-reveal="next" aria-label="Client logos">
          {/* Row 1: Flows left */}
          <div className="clients-marquee-row">
            <div className="clients-track clients-track-left">
              {[0, 1].map((dup) => (
                <ul
                  key={dup}
                  className="clients-list"
                  aria-hidden={dup === 1}
                >
                  {CLIENT_ROW_ONE.map((client) => (
                    <li key={`${dup}-${client.id}`} className="client-card">
                      <span className={`client-logo cl-${client.style}`}>
                        {client.id === "cadence" && (
                          <span className="cl-mark-arc" aria-hidden="true" />
                        )}
                        {client.id === "flowcode" && (
                          <span className="cl-mark-sq" aria-hidden="true" />
                        )}
                        {client.id === "kalaa" && (
                          <span className="cl-mark-dot" aria-hidden="true" />
                        )}
                        <span>{client.name}</span>
                      </span>
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </div>

          {/* Row 2: Flows right */}
          <div className="clients-marquee-row">
            <div className="clients-track clients-track-right">
              {[0, 1].map((dup) => (
                <ul
                  key={dup}
                  className="clients-list"
                  aria-hidden={dup === 1}
                >
                  {CLIENT_ROW_TWO.map((client) => (
                    <li key={`${dup}-${client.id}`} className="client-card">
                      <span className={`client-logo cl-${client.style}`}>
                        {client.id === "springboard" && (
                          <span className="cl-mark-orange" aria-hidden="true" />
                        )}
                        {client.id === "coastal" && (
                          <span className="cl-mark-mint" aria-hidden="true" />
                        )}
                        <span>{client.name}</span>
                      </span>
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </div>
        </div>

        <div className="clients-cta-wrap" data-reveal="last">
          <a href="#works" className="clients-cta">
            <span>See our clients</span>
            <span className="clients-cta-box" aria-hidden="true">
              &rarr;
            </span>
          </a>
        </div>
      </section>

      <TestimonialsSection />
      <OurTeamSection />
      <FaqSection />
      <ContactSection />
      <Footer />
      <MobileBottomBar />
    </main>
  );
}
