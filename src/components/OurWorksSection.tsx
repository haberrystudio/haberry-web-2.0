"use client";

import Image from "next/image";
import { useState } from "react";
import { SERVICES } from "@/content/services";

interface WorkPreview {
  title: string;
  image: string;
}

interface WorkItem {
  id: string;
  title: string;
  theme: "yellow" | "blue" | "pink";
  artwork: string;
  previews: WorkPreview[];
}

const WORKS: WorkItem[] = [
  {
    id: "web-design",
    title: "Web Design",
    theme: "yellow",
    artwork: "/work-web-design.webp",
    previews: [
      { title: "Tropical resort website concept", image: "/work-preview-web-1.webp" },
      { title: "Wellness website concept", image: "/work-preview-web-2.webp" },
      { title: "Eye care website concept", image: "/work-preview-web-3.webp" },
    ],
  },
  {
    id: "branding",
    title: "Branding",
    theme: "blue",
    artwork: "/work-branding.webp",
    previews: [
      { title: "Coffee packaging concept", image: "/work-preview-brand-1.webp" },
      { title: "Terracotta brand stationery concept", image: "/work-preview-brand-2.webp" },
      { title: "Blue and silver identity concept", image: "/work-preview-brand-3.webp" },
    ],
  },
  {
    id: "creative-posters",
    title: "Creative Posters",
    theme: "pink",
    artwork: "/work-creative-posters.webp",
    previews: [
      { title: "Abstract campaign poster concept", image: "/work-preview-poster-1.webp" },
      { title: "Indian mythology poster concept", image: "/work-preview-poster-2.webp" },
      { title: "Recruitment poster concept", image: "/work-preview-poster-3.webp" },
    ],
  },
];

function WorkPreviewStack({ previews }: Pick<WorkItem, "previews">) {
  return (
    <div className="ow-stack">
      {previews.map((preview) => (
        <Image
          key={preview.image}
          src={preview.image}
          alt={preview.title}
          width={512}
          height={342}
          sizes="(max-width: 460px) 80vw, 360px"
          className="ow-preview"
        />
      ))}
    </div>
  );
}

export function OurWorksSection() {
  const [query, setQuery] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);
  const normalizedQuery = query.trim().toLowerCase();
  const visibleWorks = WORKS.filter((work) =>
    [work.title, ...work.previews.map(({ title }) => title)]
      .some((value) => value.toLowerCase().includes(normalizedQuery)),
  );

  return (
    <section
      className="our-works-wrap"
      id="works"
      aria-labelledby="our-works-title"
    >
      <div className="our-works-shell">
        {/* Top Header */}
        <div className="ow-header" data-reveal="rise">
          <div className="ow-title-block">
            <h2 id="our-works-title">Our Works</h2>
            <p>Selected projects in web design, branding, and creative posters</p>
          </div>

        </div>

        {/* Search */}
        <div className="ow-toolbar" data-reveal="next">
          <div
            className="ow-search"
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) setShowSuggestions(false);
            }}
            onKeyDown={(event) => {
              if (event.key === "Escape" && showSuggestions) {
                event.preventDefault();
                event.currentTarget.querySelector("input")?.focus();
                setShowSuggestions(false);
              }
            }}
          >
            <label className="ow-search-bar">
              <svg viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                <circle cx="8" cy="8" r="5.2" />
                <path d="m12 12 3.5 3.5" strokeLinecap="round" />
              </svg>
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onFocus={() => setShowSuggestions(true)}
                onClick={() => setShowSuggestions(true)}
                placeholder="Search works"
                aria-label="Search works"
              />
            </label>
            {showSuggestions && (
              <nav className="ow-service-suggestions" aria-label="Service suggestions">
                <ul>
                  {SERVICES.map((service) => (
                    <li key={service.id}>
                      <a href={`#service-${service.id}`} onClick={() => setShowSuggestions(false)}>
                        <strong>{service.title}</strong>
                        <span>{service.subtitle}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            )}
          </div>
        </div>

        {/* Project grid */}
        {visibleWorks.length === 0 ? (
          <div className="ow-empty">
            <p>No matching projects found.</p>
            <button
              type="button"
              onClick={() => setQuery("")}
            >
              Clear search
            </button>
          </div>
        ) : (
          <div className="ow-cards" data-reveal="middle">
            {visibleWorks.map((work) => (
              <article key={work.id} className={`ow-card ow-card-${work.theme}`}>
                <Image
                  src={work.artwork}
                  alt=""
                  width={480}
                  height={280}
                  sizes="176px"
                  className="ow-card-artwork"
                />
                {/* Colored Folder Pocket */}
                <div className="ow-pocket">
                  <div className="ow-pocket-notch" aria-hidden="true" />

                  <WorkPreviewStack previews={work.previews} />

                  <div className="ow-summary-card">
                    <h3>{work.title}</h3>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

      </div>
    </section>
  );
}
