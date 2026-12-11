"use client";

import Image from "next/image";
import { useState } from "react";

interface TestimonialPerson {
  id: string;
  name: string;
  role: string;
  quote: string;
  image: string;
}

const PEOPLE: TestimonialPerson[] = [
  {
    id: "p1",
    name: "Arjun Nair",
    role: "Founder, Kalaa Roasters",
    quote: "Haberry gave our coffee brand an identity and store that doubled conversions in six weeks.",
    image: "/avatar-3.webp",
  },
  {
    id: "p2",
    name: "Elena Vance",
    role: "Creative Director, Studio K",
    quote: "Rare mix of sharp visual taste and rock-solid engineering speed.",
    image: "/leader-1.webp",
  },
  {
    id: "p3",
    name: "Liam Mercer",
    role: "CEO, LoftTech",
    quote: "Every sprint shipped on time with design polish our customers immediately noticed.",
    image: "/leader-2.webp",
  },
  {
    id: "p4",
    name: "Rohan Verma",
    role: "Co-founder, FlowDesk",
    quote: "They rebuilt our web experience from the ground up and cut bounce rates in half.",
    image: "/avatar-1.webp",
  },
  {
    id: "p5",
    name: "Daniel Brooks",
    role: "Head of Growth, Coastline",
    quote: "Our paid campaigns and landing pages finally speak the same visual language.",
    image: "/leader-4.webp",
  },
  {
    id: "p6",
    name: "Siddharth Menon",
    role: "Product Lead, Nila Health",
    quote: "From brand strategy to Next.js execution, Haberry felt like an in-house team.",
    image: "/leader-3.webp",
  },
  {
    id: "p7",
    name: "Henrik Lind",
    role: "Managing Partner, Nordik",
    quote: "Thoughtful architecture, zero fluff, and measurable pipeline growth from month one.",
    image: "/leader-4.webp",
  },
  {
    id: "p8",
    name: "Meera Krishnan",
    role: "Founder, Zoya Studio",
    quote: "Our product launch visuals stood out across every channel on day one.",
    image: "/avatar-2.webp",
  },
  {
    id: "p9",
    name: "Claire Martin",
    role: "VP Brand, Bloom Co",
    quote: "Clean systems, fast iterations, and an eye for detail that elevates everything.",
    image: "/leader-1.webp",
  },
  {
    id: "p10",
    name: "Marcus Reed",
    role: "Director, Veli Labs",
    quote: "Working with a Kasargode studio with global craft was the best decision we made.",
    image: "/leader-2.webp",
  },
  {
    id: "p11",
    name: "Kenji Sato",
    role: "VP Product, Nexa",
    quote: "Haberry transformed complex workflows into an effortless digital journey.",
    image: "/leader-6.webp",
  },
  {
    id: "p12",
    name: "Amara Okafor",
    role: "Founder, Solis",
    quote: "Bold creative direction backed by performance metrics that actually matter.",
    image: "/leader-5.webp",
  },
  {
    id: "p13",
    name: "Vikram Menon",
    role: "CEO, Malabar Craft",
    quote: "They built our digital presence into our strongest sales channel.",
    image: "/leader-3.webp",
  },
];

interface MosaicCol {
  ghostTop?: boolean;
  offsetClass: string;
  hideOnTablet?: boolean;
  items: number[];
}

const COLUMNS: MosaicCol[] = [
  { ghostTop: true, offsetClass: "tm-col-1", hideOnTablet: true, items: [0, 1] },
  { offsetClass: "tm-col-2", items: [2, 3] },
  { ghostTop: true, offsetClass: "tm-col-3", items: [4] },
  { offsetClass: "tm-col-4", items: [5] },
  { ghostTop: true, offsetClass: "tm-col-5", items: [6] },
  { offsetClass: "tm-col-6", items: [7] },
  { ghostTop: true, offsetClass: "tm-col-7", items: [8] },
  { offsetClass: "tm-col-8", items: [9, 10] },
  { ghostTop: true, offsetClass: "tm-col-9", hideOnTablet: true, items: [11, 12] },
];

export function TestimonialsSection() {
  const [selectedId, setSelectedId] = useState<string>("p11");
  const [showQuote, setShowQuote] = useState(false);

  const selectedPerson =
    PEOPLE.find((p) => p.id === selectedId) ?? PEOPLE[10];

  return (
    <section
      className="testimonials-section"
      id="testimonials"
      aria-labelledby="testimonials-title"
    >
      <div className="testimonials-card">
        {/* Subtle vertical dotted guide lines */}
        <div className="tm-guides" aria-hidden="true">
          {COLUMNS.map((_, idx) => (
            <span key={idx} className="tm-guide-line" />
          ))}
        </div>

        {/* 9-column arched portrait mosaic */}
        <div className="tm-mosaic">
          {COLUMNS.map((col, colIdx) => (
            <div
              key={colIdx}
              className={`tm-col ${col.offsetClass} ${
                col.hideOnTablet ? "tm-hide-tablet" : ""
              }`}
            >
              {col.ghostTop && <div className="tm-ghost-tile" aria-hidden="true" />}
              {col.items.map((personIdx) => {
                const person = PEOPLE[personIdx];
                const isTilted = selectedId === person.id;

                return (
                  <button
                    key={person.id}
                    type="button"
                    className={`tm-portrait-btn ${isTilted ? "is-tilted" : ""}`}
                    onClick={() => {
                      setSelectedId(person.id);
                      setShowQuote(true);
                    }}
                    aria-label={`Read testimonial from ${person.name}, ${person.role}`}
                  >
                    <Image
                      src={person.image}
                      alt={person.name}
                      fill
                      sizes="(max-width: 768px) 22vw, 11vw"
                    />
                  </button>
                );
              })}
            </div>
          ))}
        </div>

        {/* Centered Editorial Copy under the arch */}
        <div className="tm-center-copy">
          <span className="tm-pill">Testimonials</span>

          <h2 id="testimonials-title">
            Trusted by leaders
            <span>from various industries</span>
          </h2>

          <p className="tm-desc">
            Learn why professionals trust Haberry Studio to craft memorable
            brands and complete customer journeys.
          </p>

          <button
            type="button"
            className="tm-cta"
            onClick={() => setShowQuote((prev) => !prev)}
          >
            Read Success Stories <span aria-hidden="true">&rarr;</span>
          </button>

          {showQuote && (
            <blockquote className="tm-quote-box">
              <p>&ldquo;{selectedPerson.quote}&rdquo;</p>
              <footer>
                <strong>{selectedPerson.name}</strong> &mdash;{" "}
                <span>{selectedPerson.role}</span>
              </footer>
            </blockquote>
          )}
        </div>
      </div>
    </section>
  );
}
