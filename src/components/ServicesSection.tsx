"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

interface ServiceDeckItem {
  id: string;
  title: string;
  subtitle: string;
  bg: string;
  image: string;
}

const SERVICES: ServiceDeckItem[] = [
  {
    id: "ecommerce",
    title: "E-Commerce",
    subtitle: "Sales & D2C Growth",
    bg: "#d89433",
    image: "/service-ecommerce-3d.png",
  },
  {
    id: "marketing",
    title: "Digital Marketing",
    subtitle: "SEO, Ads & Growth",
    bg: "#e37a74",
    image: "/service-marketing-3d.png",
  },
  {
    id: "software",
    title: "Software Dev",
    subtitle: "Websites, Mobile Apps (iOS & Android), ERP, SaaS & CRM",
    bg: "#189bad",
    image: "/service-software-3d.png",
  },
  {
    id: "branding",
    title: "Branding",
    subtitle: "Identity & Visuals",
    bg: "#5bd75d",
    image: "/service-branding-3d.png",
  },
  {
    id: "content",
    title: "Content Creation",
    subtitle: "Reels & Production",
    bg: "#1b3fa0",
    image: "/service-content-3d.png",
  },
];

export function ServicesSection() {
  const [activeIndex, setActiveIndex] = useState(2);
  const viewportRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport || viewport.scrollWidth <= viewport.clientWidth) return;
    const card = viewport.querySelector<HTMLElement>(".srv-card.is-active");
    if (!card) return;
    viewport.scrollLeft = card.offsetLeft + (card.offsetWidth - viewport.clientWidth) / 2;
  }, [activeIndex]);

  return (
    <div className="services-band">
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

      <div className="services-showcase-inner">
        <h2 id="services-showcase-title" className="srv-headline">
          Our Services
          <br />
          <span className="srv-headline-sub">
            <span className="srv-swash">B</span>uilt to Scale Your World
          </span>
        </h2>

        <p className="srv-subtitle">
          From custom websites, ERP, SaaS, and CRM systems to branding,
          digital marketing, content creation, and e-commerce sales growth.
        </p>

        {/* Original 5-card Fanned Horizontal Arc */}
        <div className="srv-deck-viewport" ref={viewportRef}>
          <div className="srv-deck" role="list">
            {SERVICES.map((service, index) => {
              const isActive = activeIndex === index;

              return (
                <div
                  key={service.id}
                  role="listitem"
                  onClick={() => setActiveIndex(index)}
                  className={`srv-card srv-card-${index} ${
                    isActive ? "is-active" : ""
                  }`}
                >
                  <div
                    className="srv-card-surface"
                    style={{ backgroundColor: service.bg }}
                  >
                    <div className="srv-card-head">
                      <div>
                        <h3>{service.title}</h3>
                        <span>{service.subtitle}</span>
                      </div>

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
                    </div>

                    <div className="srv-card-art">
                      <Image
                        src={service.image}
                        alt=""
                        fill
                        sizes="(max-width: 960px) 228px, 275px"
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
      </section>
    </div>
  );
}
