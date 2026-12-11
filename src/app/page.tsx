import Image from "next/image";
import { InteractiveGlobe } from "@/components/InteractiveGlobe";
import { Navbar } from "@/components/Navbar";

function BrandMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M19.8 5.2c-1.7-1.7-4.5-2-6.7-.8-.9.5-1.7 1.3-2.2 2.2-.3.5-.8.8-1.4.8-.9 0-1.9-.2-2.7-.7-.4-.2-.9.1-.8.5.3 1.4 1.1 2.7 2.2 3.5l.5.4c-1.3 1.7-2 3.9-2.2 6.3-.1.6.4 1.1 1 1.1h2.4c.5 0 .9-.3 1-.8.4-1.7 1.3-3.1 2.6-4.1.4-.3.9-.2 1.2.1.6.7 1 1.7 1 2.8v2c0 .6.4 1 1 1h1.5c.6 0 1-.4 1-1v-4.2c0-2.6 1-5.1 2.7-7.1.3-.4.3-.9-.1-1.3l-1.8-1.7ZM14.6 8.6a1.1 1.1 0 1 1 0-2.2 1.1 1.1 0 0 1 0 2.2Z" />
    </svg>
  );
}

export default function Home() {
  return (
    <main>
      <div className="studio-hero" id="home">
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
        <aside className="hero-services" id="services" aria-label="Services">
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
        <div className="hero-footer" id="works">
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

          <div className="hero-footer-panel hero-footer-right" id="contact">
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

      <section className="studio-intro" aria-labelledby="studio-intro-title">
        <div className="studio-intro-copy">
          <h2 id="studio-intro-title">Build your brand<br />with Haberry</h2>
          <p>From your first logo to your online store, our Kerala studio brings design, development, and digital marketing together.</p>
          <a href="mailto:hello@haberrystudio.com">Start a project <span aria-hidden="true">↗</span></a>
        </div>
        <div className="studio-intro-art" aria-hidden="true">
          <Image src="/studio-designer.webp" alt="" width={643} height={850} sizes="(max-width: 640px) 55vw, 320px" />
          <div className="intro-label intro-brand"><BrandMark className="intro-brand-icon" /><span>Haberry Studio</span></div>
          <div className="intro-label intro-design"><span className="intro-symbol">✦</span>Brand design</div>
          <div className="intro-label intro-web"><span className="intro-symbol">&lt;/&gt;</span>Web development</div>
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
    </main>
  );
}
