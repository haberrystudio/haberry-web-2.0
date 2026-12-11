"use client";

import { useEffect, useRef, useState } from "react";

interface Deliverable {
  title: string;
  badgeColor: string;
  badgeText: string;
}

interface WorkItem {
  id: string;
  title: string;
  description: string;
  progress: string;
  metric: string;
  theme: "yellow" | "blue" | "pink";
  deliverables: Deliverable[];
}

const WORKS: WorkItem[] = [
  {
    id: "web-design",
    title: "Web Design",
    description: "Responsive websites for hospitality, wellness, and healthcare.",
    progress: "Websites",
    metric: "UI / UX",
    theme: "yellow",
    deliverables: [
      { title: "OHRA", badgeColor: "#111827", badgeText: "O" },
      { title: "Allen Wellness Care", badgeColor: "#2563eb", badgeText: "A" },
      { title: "Aarya Eye Care", badgeColor: "#7e22ce", badgeText: "A" },
    ],
  },
  {
    id: "branding",
    title: "Branding",
    description: "Visual identities and brand systems for digital and print.",
    progress: "Identity",
    metric: "Design",
    theme: "blue",
    deliverables: [
      { title: "Logo Design", badgeColor: "#111827", badgeText: "L" },
      { title: "Visual Identity", badgeColor: "#2563eb", badgeText: "V" },
      { title: "Brand Guidelines", badgeColor: "#7e22ce", badgeText: "B" },
    ],
  },
  {
    id: "creative-posters",
    title: "Creative Posters",
    description: "Campaign posters, social graphics, and video thumbnails.",
    progress: "Campaigns",
    metric: "Creative",
    theme: "pink",
    deliverables: [
      { title: "Haberry Campaigns", badgeColor: "#111827", badgeText: "H" },
      { title: "Mahabharatam Thumbnails", badgeColor: "#2563eb", badgeText: "M" },
      { title: "Recruitment Posters", badgeColor: "#7e22ce", badgeText: "R" },
    ],
  },
  {
    id: "custom-software",
    title: "Custom Software",
    description: "Dashboards, operational tools, and business automation.",
    progress: "Platforms",
    metric: "Software",
    theme: "yellow",
    deliverables: [
      { title: "Play Ledger", badgeColor: "#111827", badgeText: "P" },
      { title: "Admin Dashboards", badgeColor: "#2563eb", badgeText: "A" },
      { title: "Business Automation", badgeColor: "#7e22ce", badgeText: "B" },
    ],
  },
  {
    id: "production",
    title: "Production",
    description: "Story-led video and content for campaigns and social channels.",
    progress: "Video",
    metric: "Production",
    theme: "blue",
    deliverables: [
      { title: "Short-form Reels", badgeColor: "#111827", badgeText: "S" },
      { title: "Campaign Videos", badgeColor: "#2563eb", badgeText: "C" },
      { title: "Motion Graphics", badgeColor: "#7e22ce", badgeText: "M" },
    ],
  },
];

export function OurWorksSection() {
  const railRef = useRef<HTMLDivElement>(null);
  const pausedRef = useRef(false);
  const [query, setQuery] = useState("");
  const normalizedQuery = query.trim().toLowerCase();
  const visibleWorks = WORKS.filter((work) =>
    [work.title, work.description, ...work.deliverables.map(({ title }) => title)]
      .some((value) => value.toLowerCase().includes(normalizedQuery)),
  );

  useEffect(() => {
    const rail = railRef.current;
    if (!rail || normalizedQuery) return;

    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const track = rail.firstElementChild as HTMLElement;
    const cards = Array.from(track.children) as HTMLElement[];
    let frame = 0;
    const cycle = 4400;
    let elapsed = 0;
    let previousTime = 0;

    function animate(time: number) {
      if (!rail) return;
      const dt = Math.min(time - previousTime, 50);
      if (!pausedRef.current) {
        elapsed = (elapsed + dt) % (cycle * WORKS.length);
      }

      const index = 1 + Math.floor(elapsed / cycle);
      const travel = (elapsed % cycle) / cycle;
      const center = rail.clientWidth / 2;
      const current = cards[index];
      const next = cards[index + 1];
      const spacing = next.offsetLeft - current.offsetLeft;
      const offset = current.offsetLeft + current.offsetWidth / 2 - center + spacing * travel;
      track.style.transform = `translate3d(${-offset}px, 0, 0)`;

      const span = Math.max(spacing, 1);
      const maxDip = Math.min(144, Math.max(88, center * 0.28));
      cards.forEach((card) => {
        const cardCenter = card.offsetLeft + card.offsetWidth / 2;
        const signed = (cardCenter - offset - center) / span;
        const absSigned = Math.abs(signed);
        const clamped = Math.max(-1.6, Math.min(1.6, signed));
        // Parabolic U-curve: side cards sit high (0px) at |signed|=1, center dips deeply (+144px) at 0
        const dip = (1 - Math.min(1.35, absSigned) ** 2) * maxDip;
        const tilt = clamped * 10.5;
        const focus = Math.max(0, 1 - absSigned);
        const edgeFade =
          absSigned <= 1.05
            ? 1
            : Math.max(0, 1 - (absSigned - 1.05) / 0.42);

        card.style.translate = `0 ${dip.toFixed(2)}px`;
        card.style.rotate = `${tilt.toFixed(2)}deg`;
        card.style.scale = String((0.9 + 0.12 * focus).toFixed(3));
        card.style.opacity = String((edgeFade * (0.88 + 0.12 * focus)).toFixed(3));
        card.style.zIndex = String(Math.round(1 + focus * 10));
      });
      previousTime = time;
      frame = requestAnimationFrame(animate);
    }

    function resetCards() {
      track.style.transform = "";
      cards.forEach((card) => {
        card.style.translate = "";
        card.style.rotate = "";
        card.style.scale = "";
        card.style.opacity = "";
        card.style.zIndex = "";
      });
    }

    function updateMotion() {
      cancelAnimationFrame(frame);
      if (motion.matches) {
        resetCards();
      } else {
        previousTime = performance.now();
        frame = requestAnimationFrame(animate);
      }
    }

    motion.addEventListener("change", updateMotion);
    updateMotion();
    return () => {
      motion.removeEventListener("change", updateMotion);
      cancelAnimationFrame(frame);
      resetCards();
    };
  }, [normalizedQuery]);

  return (
    <section
      className="our-works-wrap"
      id="works"
      aria-labelledby="our-works-title"
    >
      <div className="our-works-shell">
        {/* Top Header */}
        <div className="ow-header">
          <div className="ow-title-block">
            <h2 id="our-works-title">Our Works</h2>
            <p>Selected work across design, software, and production</p>
          </div>

        </div>

        {/* Search */}
        <div className="ow-toolbar">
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
          </label>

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
          <div
            ref={railRef}
            className={normalizedQuery ? "" : "ow-carousel"}
            onMouseEnter={() => {
              pausedRef.current = true;
            }}
            onMouseLeave={() => {
              pausedRef.current = false;
            }}
          >
            <div className="ow-cards">
              {(normalizedQuery ? visibleWorks : [...WORKS, ...WORKS]).map((work, index) => (
                <article
                  key={`${work.id}-${index}`}
                  aria-hidden={!normalizedQuery && index >= WORKS.length ? true : undefined}
                  className={`ow-card ow-card-${work.theme}`}
                >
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
          </div>
        )}

      </div>
    </section>
  );
}
