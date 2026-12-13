"use client";

import Link from "next/link";
import { useState } from "react";
import { OpenConsultModalButton } from "@/components/ConsultModalContext";
import {
  SERVICE_CATALOG,
  SERVICE_CATEGORIES,
  type ServiceCategoryId,
} from "@/content/services";

export function ServicesDirectory() {
  const [activeCategory, setActiveCategory] = useState<
    "all" | ServiceCategoryId
  >("all");

  const visibleServices =
    activeCategory === "all"
      ? SERVICE_CATALOG
      : SERVICE_CATALOG.filter((item) => item.category === activeCategory);

  return (
    <section
      className="tools-directory"
      aria-labelledby="services-directory-title"
    >
      <div className="tools-directory-inner">
        <div className="tools-directory-head">
          <h2 id="services-directory-title">
            Complete Service Guide: How Haberry Studio Delivers Growth
          </h2>
          <p>
            Every service offered by <strong>Haberry Studio</strong>, the best
            digital marketing agency in Kasaragod—written in clear detail so you
            know exactly how our strategists, designers, creators, and software
            engineers work for your business.
          </p>
        </div>

        <div
          className="tools-filter-row"
          role="tablist"
          aria-label="Filter services by discipline"
        >
          {SERVICE_CATEGORIES.map((category) => {
            const isActive = activeCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`tools-filter-pill${isActive ? " is-active" : ""}`}
                onClick={() => setActiveCategory(category.id)}
              >
                {category.label}
              </button>
            );
          })}
        </div>

        <ol className="services-editorial-list">
          {visibleServices.map((service) => (
            <li
              key={service.slug}
              id={service.slug}
              className="service-editorial-card"
            >
              <div className="service-editorial-top">
                <div className="service-editorial-meta">
                  <span className="service-editorial-num">{service.number}</span>
                  <span className="tools-card-badge">
                    {service.categoryLabel}
                  </span>
                </div>
                <Link
                  href={`/services/${service.slug}`}
                  className="service-editorial-page-link"
                >
                  Open full service page <span aria-hidden="true">&rarr;</span>
                </Link>
              </div>

              <div className="service-editorial-header">
                <h3>{service.title}</h3>
                <p className="service-editorial-tagline">{service.tagline}</p>
              </div>

              <div className="service-editorial-grid">
                <div className="service-editorial-prose">
                  <h4>How Haberry Studio Provides {service.shortTitle}</h4>
                  {service.howWeProvide.map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                  <p className="service-editorial-promise">
                    {service.kasaragodStatement}
                  </p>
                </div>

                <div className="service-editorial-deliverables">
                  <h4>What Is Included</h4>
                  <ul>
                    {service.deliverables.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  <div className="service-editorial-actions">
                    <OpenConsultModalButton
                      variant="project"
                      className="service-editorial-cta"
                    >
                      Start {service.shortTitle} <span aria-hidden="true">&#8599;</span>
                    </OpenConsultModalButton>
                    <Link
                      href={`/services/${service.slug}`}
                      className="service-editorial-more"
                    >
                      View workflow &amp; scope &rarr;
                    </Link>
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
