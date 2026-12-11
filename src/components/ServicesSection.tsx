"use client";

import Image from "next/image";
import { useState } from "react";

interface ServiceDeckItem {
  id: string;
  title: string;
  subtitle: string;
  bg: string;
  image: string;
  tilt: string;
}

const SERVICES: ServiceDeckItem[] = [
  {
    id: "content",
    title: "Social & Reels",
    subtitle: "Haberry Motion",
    bg: "#7660ab",
    image: "/service-card-1.webp",
    tilt: "-10deg",
  },
  {
    id: "uiux",
    title: "UI/UX Design",
    subtitle: "Product Systems",
    bg: "#e37a74",
    image: "/service-card-2.webp",
    tilt: "-5deg",
  },
  {
    id: "brand",
    title: "Brand Identity",
    subtitle: "Haberry Studio",
    bg: "#189bad",
    image: "/service-card-3.webp",
    tilt: "0deg",
  },
  {
    id: "software",
    title: "Web & Software",
    subtitle: "Next.js Builds",
    bg: "#5bd75d",
    image: "/service-card-4.webp",
    tilt: "5deg",
  },
  {
    id: "growth",
    title: "Digital Growth",
    subtitle: "SEO & Campaigns",
    bg: "#1b3fa0",
    image: "/service-card-5.webp",
    tilt: "10deg",
  },
];

export function ServicesSection() {
  const [activeIndex, setActiveIndex] = useState(2);

  return (
    <section
      className="services-showcase"
      id="services"
      aria-labelledby="services-showcase-title"
    >
      {/* Subtle starfield & radial backdrop */}
      <div className="srv-stars" aria-hidden="true">
        <span className="srv-star s1" />
        <span className="srv-star s2" />
        <span className="srv-star s3" />
        <span className="srv-star s4" />
      </div>

      {/* Floating multiplayer cursor badges */}
      <div className="srv-cursor srv-cursor-left" aria-hidden="true">
        <svg viewBox="0 0 18 18" fill="currentColor" className="srv-cursor-arrow">
          <path d="M15.5 2.5 2.5 7.8l5.3 2.1 2.1 5.3 5.6-12.7Z" />
        </svg>
        <span className="srv-cursor-pill">Arjun</span>
      </div>

      <div className="srv-cursor srv-cursor-right" aria-hidden="true">
        <svg viewBox="0 0 18 18" fill="currentColor" className="srv-cursor-arrow">
          <path d="M2.5 2.5 15.5 7.8l-5.3 2.1-2.1 5.3L2.5 2.5Z" />
        </svg>
        <span className="srv-cursor-pill">Meera</span>
      </div>

      <div className="services-showcase-inner">
        <p className="srv-eyebrow">
          <span className="srv-eyebrow-badge" aria-hidden="true">
            &#9643;
          </span>
          Our Services &mdash; Craft Your Brand
        </p>

        <h2 id="services-showcase-title" className="srv-headline">
          Build Your Identity
          <br />
          <span className="srv-headline-sub">
            <span className="srv-swash">C</span>onnect Your World
          </span>
        </h2>

        <p className="srv-subtitle">
          Bring your business into a bold digital space where design meets code
          &mdash; express your brand with custom identities, websites, and
          campaigns built to stand out.
        </p>

        {/* Fanned 5-card 3D service deck */}
        <div className="srv-deck" role="list">
          {SERVICES.map((service, index) => {
            const isActive = activeIndex === index;
            const offset = index - 2;
            const zIndex = isActive ? 10 : 5 - Math.abs(offset);

            return (
              <div
                key={service.id}
                role="listitem"
                onClick={() => setActiveIndex(index)}
                className={`srv-card srv-card-${index} ${
                  isActive ? "is-active" : ""
                }`}
                style={{
                  backgroundColor: service.bg,
                  zIndex,
                  ["--tilt" as string]: service.tilt,
                }}
              >
                {/* Floating 3D megaphone accessory on card 1 */}
                {index === 0 && (
                  <div className="srv-float-megaphone" aria-hidden="true">
                    <svg viewBox="0 0 96 80" fill="none">
                      <circle cx="76" cy="24" r="14" fill="#d9f99d" />
                      <path d="M68 24h16" stroke="#84cc16" strokeWidth="2.5" strokeLinecap="round" />
                      <circle cx="56" cy="14" r="7" fill="#e2e8f0" />
                      <path d="M18 42 54 24v32L18 48v-6Z" fill="#cbd5e1" />
                      <ellipse cx="54" cy="40" rx="8" ry="16" fill="#334155" />
                      <path d="M14 40h10v10H14a4 4 0 0 1-4-4v-2a4 4 0 0 1 4-4Z" fill="#475569" />
                      <rect x="20" y="48" width="7" height="16" rx="3" transform="rotate(-12 20 48)" fill="#1e293b" />
                    </svg>
                  </div>
                )}

                {/* Floating 3D browser accessory on card 4 */}
                {index === 3 && (
                  <div className="srv-float-browser" aria-hidden="true">
                    <svg viewBox="0 0 92 84" fill="none">
                      <circle cx="14" cy="30" r="6" fill="#bef264" />
                      <rect x="20" y="14" width="58" height="46" rx="10" fill="#6366f1" />
                      <rect x="26" y="24" width="46" height="30" rx="6" fill="#eef2ff" />
                      <circle cx="30" cy="19" r="2" fill="#f87171" />
                      <circle cx="36" cy="19" r="2" fill="#fbbf24" />
                      <circle cx="42" cy="19" r="2" fill="#4ade80" />
                      <path d="m62 44 16 8-7 2-2 7-7-17Z" fill="#4f46e5" stroke="#ffffff" strokeWidth="1.5" strokeLinejoin="round" />
                    </svg>
                  </div>
                )}

                <div className="srv-card-head">
                  <div>
                    <h3>{service.title}</h3>
                    <span>{service.subtitle}</span>
                  </div>

                  {isActive && (
                    <a
                      href="mailto:hello@haberrystudio.com"
                      className="srv-get-started"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <span>Get Started</span>
                      <span className="srv-gs-arrow" aria-hidden="true">
                        &#8599;
                      </span>
                    </a>
                  )}
                </div>

                <div className="srv-card-art">
                  <Image
                    src={service.image}
                    alt={`${service.title} — ${service.subtitle}`}
                    fill
                    sizes="(max-width: 768px) 68vw, 24vw"
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
