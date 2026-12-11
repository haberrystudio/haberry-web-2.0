import Image from "next/image";
import { ContactSection } from "@/components/ContactSection";
import { FaqSection } from "@/components/FaqSection";
import { Footer } from "@/components/Footer";
import { HeroCurtainReveal } from "@/components/HeroCurtainReveal";
import { InteractiveGlobe } from "@/components/InteractiveGlobe";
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

export default function Home() {
  return (
    <main>
      <HeroCurtainReveal
        hero={
          <div className="studio-hero" id="home">
            <svg width="0" height="0" className="hero-clip-defs" aria-hidden="true">
              <defs>
                <clipPath id="heroBezelClip" clipPathUnits="objectBoundingBox">
                  <path d="M 0 0 H 1 V 0.814 H 0.755 Q 0.730 0.814 0.716 0.848 L 0.664 0.975 Q 0.654 1 0.638 1 H 0.362 Q 0.346 1 0.336 0.975 L 0.284 0.848 Q 0.270 0.814 0.245 0.814 H 0 Z" />
                </clipPath>
              </defs>
            </svg>
            <div className="hero-bezel-shadow-wrap" aria-hidden="true">
              <div className="hero-bezel-bg" />
            </div>
      <Navbar />

      <section className="hero-stage" aria-labelledby="hero-title">
        <div className="hero-atmosphere" aria-hidden="true" />
        <div className="hero-wordmark" aria-hidden="true">
          HABERRY
        </div>

        <div className="hero-bird" aria-hidden="true">
          <Image
            src="/haberry-macaw.webp"
            alt=""
            fill
            preload
            sizes="(max-width: 768px) 84vw, 44vw"
          />
          <div className="hero-bird-mist" />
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
                preload
              />
            </span>
            <span className="avatar av-2">
              <Image
                src="/avatar-2.webp"
                alt=""
                width={140}
                height={140}
                preload
              />
            </span>
            <span className="avatar av-3">
              <Image
                src="/avatar-3.webp"
                alt=""
                width={140}
                height={140}
                preload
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
                media="(prefers-reduced-motion: no-preference)"
                srcSet="/hero-globe-rotation.webp"
              />
              <Image
                src="/hero-globe.webp"
                alt=""
                width={180}
                height={180}
                loading="eager"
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
                  src="/logos/haberry_wordmark_transparent.png"
                  alt="haberry"
                  width={2056}
                  height={765}
                  className="sc-brand-logo"
                />
              </span>
            </div>

            <div className="service-card service-card-mid">
              <span className="sc-title">Web &amp; Software</span>
              <span className="sc-brand">
                <Image
                  src="/logos/Bold Black Haberry Wordmark-Photoroom.png"
                  alt="haberry"
                  width={2057}
                  height={765}
                  className="sc-brand-logo"
                />
              </span>
            </div>

            <div className="service-card service-card-front">
              <div className="sc-front-top">
                <span className="sc-title">Digital Marketing</span>
                <span className="sc-brand">
                  <Image
                    src="/logos/haberry_wordmark_transparent.png"
                    alt="haberry"
                    width={2056}
                    height={765}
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
          <h1 id="hero-title">
            Built to
            <br />
            stand out.
          </h1>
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

          <div className="hero-footer-panel hero-footer-left">
            <div className="footer-badges" aria-hidden="true">
              <span className="footer-badge badge-dark">H</span>
              <span className="footer-badge badge-blue">&#10022;</span>
            </div>
            <p>
              Haberry empowers brands with design, software, and growth under one
              roof.
            </p>
            <a href="#services">OUR SERVICES</a>
          </div>

          <div className="hero-footer-panel hero-footer-right">
            <span className="footer-tag">CLIENT IMPACT</span>
            <div className="footer-stat-row">
              <strong className="footer-stat">50+</strong>
              <span className="footer-stat-copy">
                Products Shipped
                <br />
                With Haberry
              </span>
            </div>
            <a href="mailto:hello@haberrystudio.com">
              START A PROJECT <span aria-hidden="true">&rarr;</span>
            </a>
          </div>
        </div>
      </section>
      </div>
        }
        below={
          <>
      <section className="supported-section" aria-labelledby="supported-by-title">
        <div className="supported-inner">
          <div className="supported-top-row">
            <h2 id="supported-by-title" className="supported-heading">
              Supported By :
            </h2>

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
          </div>

          <div className="supported-bottom-row">
            <ul className="supported-tools" aria-label="Supported creative and AI tools">
              <li>
                <span className="tool-tile tool-openai" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 3a4.5 4.5 0 0 1 3.9 2.25l3.1 5.37a4.5 4.5 0 0 1-1.65 6.15l-3.1 1.79a4.5 4.5 0 0 1-4.5 0l-3.1-1.79a4.5 4.5 0 0 1-1.65-6.15L8.1 5.25A4.5 4.5 0 0 1 12 3Z" />
                    <circle cx="12" cy="12" r="2.75" />
                    <path d="M12 3v6.25M19.8 7.5l-5.4 3.12M19.8 16.5l-5.4-3.12M12 21v-6.25M4.2 16.5l5.4-3.12M4.2 7.5l5.4 3.12" />
                  </svg>
                </span>
                <span>OpenAI</span>
              </li>

              <li>
                <span className="tool-tile tool-figma" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none">
                    <path d="M8.5 3.5H12v4.75H8.5a2.375 2.375 0 1 1 0-4.75Z" fill="#f24e1e" />
                    <path d="M12 3.5h3.5a2.375 2.375 0 1 1 0 4.75H12V3.5Z" fill="#ff7262" />
                    <path d="M8.5 8.25H12V13H8.5a2.375 2.375 0 1 1 0-4.75Z" fill="#a259ff" />
                    <circle cx="14.375" cy="10.625" r="2.375" fill="#1abcfe" />
                    <path d="M8.5 13H12v2.375a2.375 2.375 0 1 1-4.75 0A2.375 2.375 0 0 1 8.5 13Z" fill="#0acf83" />
                  </svg>
                </span>
                <span>Figma</span>
              </li>

              <li>
                <span className="tool-tile tool-ai" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="4.5" y="4.5" width="15" height="15" rx="3.2" />
                    <path d="m12 7.8.95 2.25L15.2 11l-2.25.95L12 14.2l-.95-2.25L8.8 11l2.25-.95L12 7.8Z" fill="currentColor" stroke="none" />
                    <circle cx="16.2" cy="16.2" r="0.9" fill="currentColor" stroke="none" />
                  </svg>
                </span>
                <span>Studio AI</span>
              </li>

              <li>
                <span className="tool-tile tool-adobe" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M14.1 4H20v16L14.1 4ZM9.9 4H4v16L9.9 4ZM12 9.9 15.6 20h-2.5l-1.1-3.1H9.4L12 9.9Z" />
                  </svg>
                </span>
                <span>Adobe</span>
              </li>
            </ul>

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
                <h3>
                  Hundreds Of Happy
                  <br />
                  Customers
                </h3>
                <p>Design &amp; AI tools to help brands create</p>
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
        <div className="global-reach-panel">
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
          <a href="mailto:hello@haberrystudio.com">Start a project <span aria-hidden="true">&rarr;</span></a>
        </div>
      </section>
          </>
        }
      />

      <section
        className="kasargode-agency"
        id="about-us"
        aria-labelledby="kasargode-agency-title"
      >
        <div className="kasargode-agency-inner">
          <span className="kasargode-eyebrow">About Us</span>
          <h2 id="kasargode-agency-title">
            Best Digital Marketing Agency in Kasargode, Kerala
          </h2>
          <p>
            Haberry Studio is the best digital marketing agency in Kasargode for
            brands that want measurable growth, not just good-looking posts.
            From our Kasargode studio, we run SEO, social media marketing,
            performance campaigns, and content production, backed by branding,
            web development, and custom software under one roof. Known as a
            creative digital studio in Kasargode, we work with local startups
            and global brands alike, building strategies around your goals and
            reporting on what actually moves the needle.
          </p>
          <a className="agency-cta" href="mailto:hello@haberrystudio.com">
            <span className="agency-cta-pill">Get a Free Strategy Call</span>
            <span className="agency-cta-arrow" aria-hidden="true">
              &#8599;
            </span>
          </a>
        </div>
      </section>

      <WhatWeMakeSection />

      <OurWorksSection />
      <ServicesSection />

      <section
        className="process-section"
        id="process"
        aria-labelledby="process-title"
      >
        <div className="process-card-shell">
          <h2 id="process-title" className="process-heading">
            OUR PROCESS
          </h2>

          <div className="process-grid">
            <article className="process-step process-step-amber">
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

            <article className="process-step process-step-gray">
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

            <article className="process-step process-step-black">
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

            <article className="process-step process-step-gray">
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
        <div className="clients-header">
          <span className="clients-pill">our clients</span>
          <h2 id="clients-title">
            Trusted by high-growth
            <br />
            brands across industries
          </h2>
        </div>

        <div className="clients-marquee" aria-label="Client logos">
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

        <div className="clients-cta-wrap">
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
    </main>
  );
}
