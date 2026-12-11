"use client";

import Image from "next/image";
import { useMemo, useState } from "react";

type WorkCategory = "All" | "Branding" | "Web & App" | "Marketing";

interface Deliverable {
  title: string;
  badgeColor: string;
  badgeText: string;
}

interface WorkItem {
  id: string;
  title: string;
  description: string;
  category: Exclude<WorkCategory, "All">;
  progress: string;
  metric: string;
  metricValue: number;
  theme: "yellow" | "blue" | "pink";
  image: string;
  deliverables: Deliverable[];
}

const WORKS: WorkItem[] = [
  {
    id: "kalaa",
    title: "Kalaa Roasters",
    description:
      "Specialty coffee brand identity, tactile packaging system, and custom D2C storefront",
    category: "Branding",
    progress: "3 of 3 shipped",
    metric: "+240%",
    metricValue: 240,
    theme: "yellow",
    image: "/work-kalaa.webp",
    deliverables: [
      { title: "Brand Identity", badgeColor: "#111827", badgeText: "B" },
      { title: "Packaging", badgeColor: "#0284c7", badgeText: "P" },
      { title: "Shopify Store", badgeColor: "#ea580c", badgeText: "S" },
    ],
  },
  {
    id: "nila",
    title: "Nila Health",
    description:
      "Patient-first digital care app, Next.js web platform, and acquisition engine",
    category: "Web & App",
    progress: "4 of 4 shipped",
    metric: "120K+",
    metricValue: 320,
    theme: "blue",
    image: "/work-nila.webp",
    deliverables: [
      { title: "UI/UX System", badgeColor: "#111827", badgeText: "U" },
      { title: "Next.js Web", badgeColor: "#2563eb", badgeText: "N" },
      { title: "Growth Ads", badgeColor: "#0f172a", badgeText: "G" },
    ],
  },
  {
    id: "zoya",
    title: "Zoya Studio",
    description:
      "Launch campaign direction, interactive lookbook site, and high-ROAS social reels",
    category: "Marketing",
    progress: "3 of 3 shipped",
    metric: "4.2x",
    metricValue: 420,
    theme: "pink",
    image: "/work-zoya.webp",
    deliverables: [
      { title: "Visual System", badgeColor: "#111827", badgeText: "V" },
      { title: "Launch Site", badgeColor: "#7e22ce", badgeText: "L" },
      { title: "Social Reels", badgeColor: "#db2777", badgeText: "R" },
    ],
  },
];

const CATEGORIES: WorkCategory[] = ["All", "Branding", "Web & App", "Marketing"];

export function OurWorksSection() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<WorkCategory>("All");
  const [sortByImpact, setSortByImpact] = useState(false);
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  const visibleWorks = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = WORKS.filter((item) => {
      const matchesCat = category === "All" || item.category === category;
      const matchesQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.deliverables.some((d) => d.title.toLowerCase().includes(q));
      return matchesCat && matchesQuery;
    });

    if (sortByImpact) {
      return [...filtered].sort((a, b) => b.metricValue - a.metricValue);
    }
    return filtered;
  }, [query, category, sortByImpact]);

  const cycleCategory = () => {
    const idx = CATEGORIES.indexOf(category);
    setCategory(CATEGORIES[(idx + 1) % CATEGORIES.length]);
  };

  return (
    <section
      className="our-works-wrap"
      id="works"
      aria-labelledby="our-works-title"
    >
      <div className="our-works-shell">
        {/* Top Header */}
        <div className="ow-header">
          <div className="ow-brand">
            <span className="ow-brand-orb" aria-hidden="true" />
            <span>WorkSync</span>
          </div>

          <div className="ow-title-block">
            <h2 id="our-works-title">Our Works</h2>
            <p>Manage our brand launches and track creative impact</p>
          </div>

          <div className="ow-view-toggle" role="group" aria-label="Layout view">
            <button
              type="button"
              className={viewMode === "grid" ? "is-active" : ""}
              onClick={() => setViewMode("grid")}
              aria-label="Grid view"
              aria-pressed={viewMode === "grid"}
            >
              <svg viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.6">
                <rect x="2.5" y="2.5" width="5" height="5" rx="1.2" />
                <rect x="10.5" y="2.5" width="5" height="5" rx="1.2" />
                <rect x="2.5" y="10.5" width="5" height="5" rx="1.2" />
                <rect x="10.5" y="10.5" width="5" height="5" rx="1.2" />
              </svg>
            </button>
            <button
              type="button"
              className={viewMode === "list" ? "is-active" : ""}
              onClick={() => setViewMode("list")}
              aria-label="List view"
              aria-pressed={viewMode === "list"}
            >
              <svg viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
                <path d="M6 4.5h9M6 9h9M6 13.5h9" />
                <circle cx="3" cy="4.5" r="0.8" fill="currentColor" stroke="none" />
                <circle cx="3" cy="9" r="0.8" fill="currentColor" stroke="none" />
                <circle cx="3" cy="13.5" r="0.8" fill="currentColor" stroke="none" />
              </svg>
            </button>
          </div>
        </div>

        {/* Filter & Search Toolbar */}
        <div className="ow-toolbar">
          <button
            type="button"
            className="ow-filter-pill"
            onClick={cycleCategory}
            title="Cycle project category"
          >
            <span>{category === "All" ? "Active" : category}</span>
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
              <path d="m4.5 6.5 3.5 3.5 3.5-3.5" />
            </svg>
          </button>

          <label className="ow-search-bar">
            <svg viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
              <circle cx="8" cy="8" r="5.2" />
              <path d="m12 12 3.5 3.5" strokeLinecap="round" />
            </svg>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search works"
              aria-label="Search works"
            />
            <button
              type="button"
              className="ow-search-filter-btn"
              onClick={cycleCategory}
              aria-label="Filter category"
            >
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
                <path d="M2.5 4.5h11M4.5 8h7M6.5 11.5h3" />
              </svg>
            </button>
          </label>

          <button
            type="button"
            className="ow-filter-pill"
            onClick={() => setSortByImpact((prev) => !prev)}
          >
            <span>{sortByImpact ? "Impact" : "Sort By"}</span>
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
              <path d="m4.5 6.5 3.5 3.5 3.5-3.5" />
            </svg>
          </button>
        </div>

        {/* Cards Grid / List */}
        {visibleWorks.length === 0 ? (
          <div className="ow-empty">
            <p>No matching projects found.</p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setCategory("All");
              }}
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className={`ow-cards ${viewMode === "list" ? "is-list" : ""}`}>
            {visibleWorks.map((work) => (
              <article
                key={work.id}
                className={`ow-card ow-card-${work.theme}`}
              >
                {/* Pop-out studio props */}
                <div className="ow-props" aria-hidden="true">
                  <Image
                    src={work.image}
                    alt=""
                    width={420}
                    height={220}
                    className="ow-props-img"
                  />
                </div>

                {/* Colored Folder Pocket */}
                <div className="ow-pocket">
                  <div className="ow-pocket-notch" aria-hidden="true" />

                  <div className="ow-stack">
                    {work.deliverables.map((deliv, i) => (
                      <div
                        key={deliv.title}
                        className="ow-subcard"
                        style={{ zIndex: i + 1 }}
                      >
                        <span
                          className="ow-subcard-icon"
                          style={{ background: deliv.badgeColor }}
                          aria-hidden="true"
                        >
                          {deliv.badgeText}
                        </span>
                        <span className="ow-subcard-name">{deliv.title}</span>
                        <span className="ow-subcard-dots" aria-hidden="true">
                          &#8942;
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Front Summary Card */}
                  <div className="ow-summary-card">
                    <h3>{work.title}</h3>
                    <p>{work.description}</p>
                    <div className="ow-summary-meta">
                      <span>{work.progress}</span>
                      <strong>{work.metric}</strong>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Bottom Dark Notched Dock */}
        <div className="ow-dock">
          <svg
            className="ow-dock-curve"
            viewBox="0 0 1200 92"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d="
                M 0 18
                H 516
                C 548 18 552 0 600 0
                C 648 0 652 18 684 18
                H 1200
                V 92
                H 0
                Z
              "
              fill="#060709"
            />
          </svg>

          <div className="ow-dock-left">
            <button
              type="button"
              className="ow-dock-btn"
              onClick={() => setCategory("All")}
              aria-label="Show all works"
            >
              <svg viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 2.5a4.5 4.5 0 0 0-4.5 4.5v2.8L3.2 12v1h11.6v-1l-1.3-2.2V7A4.5 4.5 0 0 0 9 2.5Z" />
                <path d="M7.5 14.5a1.5 1.5 0 0 0 3 0" />
              </svg>
            </button>
            <button
              type="button"
              className="ow-dock-btn"
              onClick={() => setSortByImpact((p) => !p)}
              aria-label="Toggle sort by impact"
            >
              <svg viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.6">
                <circle cx="9" cy="9" r="2.4" />
                <path d="M9 2.4v1.5M9 14.1v1.5M2.4 9h1.5M14.1 9h1.5M4.3 4.3l1.1 1.1M12.6 12.6l1.1 1.1M13.7 4.3l-1.1 1.1M5.4 12.6l-1.1 1.1" strokeLinecap="round" />
              </svg>
            </button>
            <button
              type="button"
              className="ow-dock-btn"
              onClick={cycleCategory}
              aria-label="Switch category"
            >
              <svg viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round">
                <path d="M2.5 5.2A1.7 1.7 0 0 1 4.2 3.5h3l1.4 1.7h5.2a1.7 1.7 0 0 1 1.7 1.7v6.4a1.7 1.7 0 0 1-1.7 1.7H4.2a1.7 1.7 0 0 1-1.7-1.7V5.2Z" />
              </svg>
            </button>
            <button
              type="button"
              className="ow-dock-btn"
              onClick={() => setViewMode((m) => (m === "grid" ? "list" : "grid"))}
              aria-label="Toggle grid or list"
            >
              <svg viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
                <rect x="2.8" y="3.8" width="12.4" height="11" rx="2" />
                <path d="M6 2.3v2.4M12 2.3v2.4M2.8 7.5h12.4" />
              </svg>
            </button>
          </div>

          <a
            href="mailto:hello@haberrystudio.com"
            className="ow-dock-plus"
            aria-label="Start a project with Haberry"
            title="Start a project"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M12 5v14M5 12h14" />
            </svg>
          </a>

          <a
            href="mailto:hello@haberrystudio.com"
            className="ow-dock-right-pill"
            aria-label="Discuss a project"
          >
            <span className="ow-dock-badge">H</span>
            <span className="ow-dock-exit" aria-hidden="true">
              &rarr;
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
