"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  ALL_CLIENT_COMPANIES,
  CLIENT_INDUSTRIES,
  CLIENT_WORK_TYPES,
  HAPPY_CUSTOMERS,
  WORK_TYPE_CATEGORIES,
  type ClientWorkCategory,
  type WorkIconKey,
} from "@/content/clients";

const CATEGORY_LABEL: Record<ClientWorkCategory, string> = {
  "software-products": "Software, ERP & SaaS",
  "digital-marketing": "Digital & Performance",
  "content-branding": "Content & Branding",
  "web-ecommerce": "Web & E-Commerce",
};

const WORK_ICON_PATHS: Record<WorkIconKey, string> = {
  erp: "M4 6h16M4 12h16M4 18h10M17 15l3 3-3 3",
  pos: "M4 5h16a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Zm3 15h10M9 16v4m6-4v4",
  saas: "M7 18a4 4 0 0 1-.4-7.98A5.5 5.5 0 0 1 17.4 8.6 3.8 3.8 0 0 1 18 16H7Zm4-7v6m-2.5-2.5L11 17l2.5-2.5",
  cafe: "M4 8h11v5a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4V8Zm11 1h2a2.5 2.5 0 0 1 0 5h-2M6 20h9M8 4v2m4-2v2",
  marketing: "M4 11v2a1 1 0 0 0 1 1h2l6 4V6l-6 4H5a1 1 0 0 0-1 1Zm12-3a4 4 0 0 1 0 8",
  performance: "M4 17l5-5 4 3 7-8m0 0h-4.5m4.5 0v4.5",
  content: "M5 4h10l4 4v12H5V4Zm9 0v4h4M8 12h8M8 16h6",
  seo: "M10.5 17a6.5 6.5 0 1 0 0-13 6.5 6.5 0 0 0 0 13Zm9.5 3-4.3-4.3",
  web: "M3.5 6h17v12h-17V6Zm0 3.5h17M8 13l2 1.8L8 16.5m4.5 0h3.5",
  ecommerce: "M5 7h14l-1.3 8.5a1 1 0 0 1-1 .85H7.3a1 1 0 0 1-1-.85L5 7Zm3-2a3 3 0 0 1 6 0M9 20a1 1 0 1 0 0 .01M15 20a1 1 0 1 0 0 .01",
  mobile: "M7 3.5h10a1.5 1.5 0 0 1 1.5 1.5v14a1.5 1.5 0 0 1-1.5 1.5H7A1.5 1.5 0 0 1 5.5 19V5A1.5 1.5 0 0 1 7 3.5Zm4 14h2",
  crm: "M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm-5 8a5 5 0 0 1 10 0m3-10v6m-3-3h6",
  video: "M4 6.5h11a1.5 1.5 0 0 1 1.5 1.5v8a1.5 1.5 0 0 1-1.5 1.5H4A1.5 1.5 0 0 1 2.5 16V8A1.5 1.5 0 0 1 4 6.5Zm12.5 3.5 5-2.5v9l-5-2.5",
  branding: "M12 3.5 19.5 8v8L12 20.5 4.5 16V8L12 3.5Zm0 5.5a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z",
  uiux: "M4 4h7v7H4V4Zm9 0h7v7h-7V4ZM4 13h7v7H4v-7Zm9 3.5h7m-3.5-3.5v7",
  retail: "M4 9l1.5-4h13L20 9v2a2 2 0 0 1-4 0 2 2 0 0 1-4 0 2 2 0 0 1-4 0 2 2 0 0 1-4 0V9Zm2 4v7h12v-7",
};

function WorkTypeIcon({ icon }: { icon: WorkIconKey }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={WORK_ICON_PATHS[icon]} />
    </svg>
  );
}

export function ClientsShowcase() {
  const [activeCategory, setActiveCategory] = useState<
    "all" | ClientWorkCategory
  >("all");
  const [clientQuery, setClientQuery] = useState("");

  const visibleWorks =
    activeCategory === "all"
      ? CLIENT_WORK_TYPES
      : CLIENT_WORK_TYPES.filter((item) => item.category === activeCategory);

  const normalizedClientQuery = clientQuery.trim().toLowerCase();
  const visibleClients = normalizedClientQuery
    ? ALL_CLIENT_COMPANIES.filter(
        (c) =>
          c.name.toLowerCase().includes(normalizedClientQuery) ||
          c.location.toLowerCase().includes(normalizedClientQuery) ||
          c.work.toLowerCase().includes(normalizedClientQuery),
      )
    : ALL_CLIENT_COMPANIES;

  return (
    <>
      <section
        className="tools-directory"
        aria-labelledby="clients-works-title"
      >
        <div className="tools-directory-inner">
          <div className="tools-directory-head">
            <h2 id="clients-works-title">
              Every Type of Work We Deliver for 100+ Happy Customers
            </h2>
            <p>
              From custom ERP systems, POS billing software, SaaS products, and
              cafe management software to digital marketing, performance
              marketing, content marketing, websites, and mobile apps.
            </p>
          </div>

          <div
            className="tools-filter-row"
            role="tablist"
            aria-label="Filter client works by category"
          >
            {WORK_TYPE_CATEGORIES.map((category) => {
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

          <ul className="tools-card-grid">
            {visibleWorks.map((work) => (
              <li key={work.id} className="tools-detail-card">
                <div className="tools-card-top">
                  <span className="tools-card-icon clients-work-icon">
                    <WorkTypeIcon icon={work.icon} />
                  </span>
                  <span className="tools-card-badge">
                    {CATEGORY_LABEL[work.category]}
                  </span>
                </div>

                <div className="tools-card-body">
                  <h3>{work.name}</h3>
                  <span className="tools-card-purpose">{work.purpose}</span>
                  <p>{work.description}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        className="clients-happy-band"
        aria-labelledby="happy-customers-title"
      >
        <div className="clients-happy-inner">
          <div className="tools-directory-head">
            <h2 id="happy-customers-title">
              Over 100+ Happy Customers Across Kasaragod &amp; Beyond
            </h2>
            <p>
              Businesses trust Haberry Studio as the best digital marketing
              agency and software development partner in Kasaragod to launch
              faster, convert better, and grow sustainably.
            </p>
          </div>

          <ul className="clients-industry-pills" aria-label="Industries we serve">
            {CLIENT_INDUSTRIES.map((industry) => (
              <li key={industry}>{industry}</li>
            ))}
          </ul>

          <ul className="clients-stories-grid">
            {HAPPY_CUSTOMERS.map((story) => (
              <li key={story.id} className="clients-story-card">
                <div className="clients-story-head">
                  <Image
                    src={story.avatar}
                    alt={`${story.person}, ${story.role} at ${story.client}`}
                    width={52}
                    height={52}
                    className="clients-story-avatar"
                  />
                  <div>
                    <h3>{story.client}</h3>
                    <p className="clients-story-person">
                      {story.person} &bull; {story.role}
                    </p>
                  </div>
                </div>
                <span className="tools-card-badge clients-story-tag">
                  {story.workDelivered}
                </span>
                <p className="clients-story-quote">&ldquo;{story.summary}&rdquo;</p>
              </li>
            ))}
          </ul>

          <div className="clients-roster-block" id="all-clients">
            <div className="tools-directory-head">
              <h3>All Our Clients Worldwide ({ALL_CLIENT_COMPANIES.length} Listed Brands)</h3>
              <p>
                From Kasaragod, Kochi, Calicut, and across India to UAE, Saudi
                Arabia, Qatar, USA, UK, Europe, Japan, China, Russia, and
                Singapore.
              </p>
            </div>

            <div className="clients-search-wrap">
              <input
                type="search"
                value={clientQuery}
                onChange={(e) => setClientQuery(e.target.value)}
                placeholder="Search clients by brand, city, country, or work..."
                aria-label="Search all clients"
                className="clients-search-input"
              />
            </div>

            <ul className="clients-roster-grid">
              {visibleClients.map((client) => (
                <li key={`${client.name}-${client.location}`} className="clients-roster-item">
                  <strong>{client.name}</strong>
                  <span className="clients-roster-work">{client.work}</span>
                  <span className="clients-roster-loc">{client.location}</span>
                </li>
              ))}
            </ul>

            <div className="clients-feedback-link-wrap">
              <Link href="/testimonials" className="tools-hero-primary">
                Read 105+ Happy Customer Feedbacks <span aria-hidden="true">&rarr;</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
