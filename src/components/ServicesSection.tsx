"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

import { SERVICES } from "@/content/services";

export function ServicesSection() {
  const [activeIndex, setActiveIndex] = useState(2);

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
        <h2 id="services-showcase-title" className="srv-headline" data-reveal="rise">
          Our Services
          <br />
          <span className="srv-headline-sub">
            <span className="srv-swash">B</span>uilt to Scale Your World
          </span>
        </h2>

        <p className="srv-subtitle" data-reveal="next">
          From custom websites, ERP, SaaS, and CRM systems to branding,
          digital marketing, content creation, and e-commerce sales growth.
        </p>

        <div className="srv-all-wrap" data-reveal="next">
          <Link href="/services" className="srv-all-link">
            <span>View all services &amp; how we deliver</span>
            <span aria-hidden="true">&rarr;</span>
          </Link>
        </div>

        {/* Original 5-card Fanned Horizontal Arc */}
        <div className="srv-deck-viewport" data-reveal="middle">
          <div className="srv-deck" role="list">
            {SERVICES.map((service, index) => {
              const isActive = activeIndex === index;

              return (
                <div
                  key={service.id}
                  id={`service-${service.id}`}
                  tabIndex={-1}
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

                      <Link
                        href={`/services/${service.slug}`}
                        className="srv-get-started"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <span>Get Started</span>
                        <span className="srv-gs-arrow" aria-hidden="true">
                          &#8599;
                        </span>
                      </Link>
                    </div>

                    <div className="srv-card-art">
                      <Image
                        src={service.image}
                        alt=""
                        fill
                        sizes="(max-width: 960px) 22vw, 275px"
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
