import Image from "next/image";
import { ContactSection } from "@/components/ContactSection";
import { FaqSection } from "@/components/FaqSection";
import { Footer } from "@/components/Footer";
import { HeroCurtainReveal } from "@/components/HeroCurtainReveal";
import { InteractiveGlobe } from "@/components/InteractiveGlobe";
import { Navbar } from "@/components/Navbar";
import { OurWorksSection } from "@/components/OurWorksSection";
import { ServicesSection } from "@/components/ServicesSection";
import { TestimonialsSection } from "@/components/TestimonialsSection";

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

      <section className="kasargode-agency" aria-labelledby="kasargode-agency-title">
        <div className="kasargode-agency-inner">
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

      <section className="creative-mines" aria-labelledby="creative-mines-title">
        <div className="creative-mines-inner">
          {/* Decorative confetti dots */}
          <span className="cm-dot cm-dot-1" aria-hidden="true" />
          <span className="cm-dot cm-dot-2" aria-hidden="true" />
          <span className="cm-dot cm-dot-3" aria-hidden="true" />
          <span className="cm-dot cm-dot-4" aria-hidden="true" />
          <span className="cm-dot cm-dot-5" aria-hidden="true" />
          <span className="cm-dot cm-dot-6" aria-hidden="true" />

          {/* Main 4-row pill & metaball collage */}
          <div className="cm-collage">
            <h2 id="creative-mines-title" className="sr-only">
              Creative Minds Make This
            </h2>

            <svg
              className="cm-collage-svg"
              viewBox="0 0 760 430"
              fill="none"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="cmBlueBody" x1="80" y1="40" x2="660" y2="340" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#0929f6" />
                  <stop offset="100%" stopColor="#051fe3" />
                </linearGradient>
                <radialGradient id="cmPinkLeft" cx="28%" cy="55%" r="55%">
                  <stop offset="0%" stopColor="#ff9b8b" />
                  <stop offset="48%" stopColor="#d870a8" stopOpacity="0.55" />
                  <stop offset="100%" stopColor="#0929f6" stopOpacity="0" />
                </radialGradient>
                <linearGradient id="cmRightCap" x1="520" y1="20" x2="682" y2="112" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#7c56e8" />
                  <stop offset="55%" stopColor="#f38b7d" />
                  <stop offset="100%" stopColor="#f6b29f" />
                </linearGradient>
                <linearGradient id="cmOrbGrad" x1="376" y1="138" x2="412" y2="176" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#a78bfa" />
                  <stop offset="100%" stopColor="#3b36e8" />
                </linearGradient>
                <filter id="cmShadow" x="-10%" y="-10%" width="120%" height="125%">
                  <feDropShadow dx="0" dy="10" stdDeviation="10" floodColor="#0b1d52" floodOpacity="0.14" />
                </filter>
              </defs>

              {/* Top-right coral/purple pill tail behind pickaxe */}
              <rect x="504" y="18" width="176" height="94" rx="47" fill="url(#cmRightCap)" />

              {/* Unified cobalt blue structural backing */}
              <g filter="url(#cmShadow)">
                <rect x="230" y="18" width="290" height="94" rx="47" fill="url(#cmBlueBody)" />
                <rect x="74" y="112" width="380" height="90" rx="45" fill="url(#cmBlueBody)" />
                <rect x="74" y="112" width="230" height="90" rx="45" fill="url(#cmPinkLeft)" />
                <rect x="164" y="202" width="248" height="92" rx="46" fill="url(#cmBlueBody)" />
                <rect x="304" y="306" width="258" height="92" rx="46" fill="url(#cmBlueBody)" />
              </g>

              {/* White peanut metaball connector in Row 2 */}
              <path
                d="M 334 114 C 356 114 366 130 392 130 C 414 130 434 128 434 157 C 434 186 414 184 392 184 C 366 184 356 200 334 200 C 312 200 306 182 306 157 C 306 132 312 114 334 114 Z"
                fill="#ffffff"
              />
              <circle cx="394" cy="157" r="19" fill="url(#cmOrbGrad)" />

              {/* Dashed curved arrow from Make This dot into Row 4 */}
              <path
                d="M 632 248 H 668 Q 694 248 694 274 V 326 Q 694 352 668 352 H 512"
                stroke="#3748ea"
                strokeWidth="1.4"
                strokeDasharray="3.5 3.5"
                strokeLinecap="round"
              />
              <circle cx="628" cy="248" r="7.5" fill="#fbbf24" />
              <circle cx="628" cy="248" r="3.5" fill="#1e293b" />
            </svg>

            {/* Row 1: Creative white pill + Pickaxe badge */}
            <div className="cm-pill cm-pill-creative" aria-hidden="true">
              Creative
            </div>

            <div className="cm-badge cm-badge-pickaxe" aria-hidden="true">
              <svg viewBox="0 0 64 64" fill="none">
                <circle cx="32" cy="32" r="30" fill="#ffffff" />
                <path d="M12 46c4-9 11-16 19-16 7 0 11 5 16 11 3 4 4 7 4 9H12Z" fill="#f59e0b" />
                <path d="M22 48c3-7 8-12 14-12 4 0 8 4 11 12H22Z" fill="#d97706" />
                <path d="M26 24l18 18" stroke="#475569" strokeWidth="4" strokeLinecap="round" />
                <path d="M20 31c2-9 9-15 19-17l2 4c-7 3-12 8-15 15l-6-2Z" fill="#94a3b8" />
                <circle cx="24" cy="18" r="2" fill="#fbbf24" />
                <circle cx="31" cy="14" r="1.5" fill="#f59e0b" />
              </svg>
            </div>

            {/* Row 2: Minds text + Green Problem/Solution speech bubble */}
            <div className="cm-minds-text" aria-hidden="true">
              Minds
            </div>

            <div className="cm-speech-bubble" aria-hidden="true">
              <div className="cm-speech-pill">
                <span className="cm-speech-dots">
                  <i className="cm-sd-red" />
                  <i className="cm-sd-green" />
                </span>
                <span className="cm-speech-labels">
                  <strong>
                    <span className="cm-bang">!</span> Problem
                  </strong>
                  <span>Solution</span>
                </span>
              </div>
            </div>

            {/* Row 3: Purple wheel badge + Make this white pill */}
            <div className="cm-badge cm-badge-wheel" aria-hidden="true">
              <svg viewBox="0 0 48 48" fill="none">
                <circle cx="24" cy="24" r="10" stroke="#ffffff" strokeWidth="2.4" />
                <circle cx="24" cy="24" r="3" fill="#ffffff" />
                <path
                  d="M24 9v30M9 24h30M13.4 13.4l21.2 21.2M34.6 13.4 13.4 34.6"
                  stroke="#ffffff"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
              </svg>
            </div>

            <div className="cm-pill cm-pill-makethis" aria-hidden="true">
              Make this
            </div>

            {/* Row 4: Bottom trio badges */}
            <div className="cm-trio-avatar" aria-hidden="true">
              <Image src="/avatar-3.webp" alt="" width={140} height={140} />
            </div>

            <div className="cm-trio-green" aria-hidden="true">
              <svg viewBox="0 0 48 48" fill="none">
                <circle cx="24" cy="24" r="12" stroke="#ffffff" strokeWidth="1.8" />
                <circle cx="15" cy="17" r="3.2" fill="#ffffff" />
              </svg>
            </div>

            <div className="cm-trio-arrow" aria-hidden="true">
              <svg viewBox="0 0 48 48" fill="none">
                <path
                  d="M30 14c-4.5 5.5-9.5 8.5-15 10 5.5 1.5 10.5 4.5 15 10"
                  stroke="#2838eb"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>

          {/* Monochrome client / partner strip */}
          <ul className="cm-partners" aria-label="Platforms and partners">
            <li>
              <span className="cm-partner-icon">
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M18.5 7.2 16 6l-1.4 3.2L12 6l-2.6 3.2L8 6 5.5 7.2 4 17h16l-1.5-9.8Z" />
                </svg>
              </span>
              Shopify
            </li>
            <li className="cm-partner-serif">coursera</li>
            <li className="cm-partner-stack">
              <span>SKILL</span>
              <span>SHARE.</span>
            </li>
            <li>
              <span className="cm-partner-u">u</span> Udemy
            </li>
          </ul>

          {/* Bottom 3-column metrics + rotary badge + CTA */}
          <div className="cm-bottom-grid">
            <div className="cm-stats-col">
              <div className="cm-stat-item">
                <div className="cm-stat-num">
                  <strong>2x</strong>
                  <span>Less Time</span>
                </div>
                <p>Spent on Development-Ready Design</p>
              </div>

              <div className="cm-stat-item">
                <div className="cm-stat-num">
                  <strong>30%</strong>
                  <span>Cut by</span>
                </div>
                <p>Time on new Design Delivery</p>
              </div>
            </div>

            <div className="cm-rotary-col" aria-hidden="true">
              <svg viewBox="0 0 140 140" className="cm-rotary-svg">
                <defs>
                  <path
                    id="cmCirclePath"
                    d="M 70, 70 m -50, 0 a 50,50 0 1,1 100,0 a 50,50 0 1,1 -100,0"
                  />
                </defs>
                <text className="cm-rotary-text">
                  <textPath href="#cmCirclePath" startOffset="0%">
                    Web &amp; Graphic work as and when you need it &bull;
                  </textPath>
                </text>
                <path
                  d="M 38 70 H 98"
                  stroke="#334155"
                  strokeWidth="1.2"
                  strokeDasharray="2.5 3"
                />
                <path
                  d="M 88 61c3.5 4.2 7 7 11 9-4 2-7.5 4.8-11 9"
                  fill="none"
                  stroke="#334155"
                  strokeWidth="1.3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            <div className="cm-cta-col">
              <div className="cm-art-pill" aria-hidden="true">
                <svg viewBox="0 0 120 220" preserveAspectRatio="none">
                  <defs>
                    <linearGradient id="cmArtBg" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#141418" />
                      <stop offset="50%" stopColor="#e86a17" />
                      <stop offset="100%" stopColor="#1a181e" />
                    </linearGradient>
                  </defs>
                  <rect width="120" height="220" fill="url(#cmArtBg)" />
                  <polygon points="0,0 85,48 25,112 0,88" fill="#fb923c" opacity="0.88" />
                  <polygon points="120,0 85,48 120,96" fill="#0f172a" opacity="0.92" />
                  <polygon points="25,112 120,96 76,162" fill="#f97316" opacity="0.9" />
                  <polygon points="0,88 76,162 18,220 0,220" fill="#1e293b" opacity="0.9" />
                  <polygon points="76,162 120,140 120,220 38,220" fill="#ea580c" opacity="0.85" />
                  <path d="M0 40 L120 115 M25 0 L95 220 M120 20 L0 175" stroke="#090d16" strokeWidth="3.5" opacity="0.7" />
                </svg>
              </div>

              <div className="cm-cta-copy">
                <p>
                  We Help Brands &amp; Businesses Overcome Product Design
                  Challenges. Every Single Day.
                </p>
                <a className="cm-talk-btn" href="mailto:hello@haberrystudio.com">
                  Let&rsquo;s Talk
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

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
      <FaqSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
