"use client";

import Image from "next/image";
import { useState } from "react";

interface TestimonialPerson {
  id: string;
  name: string;
  role: string;
  quote: string;
  image: string;
  offsetY: number;
}

const PEOPLE: TestimonialPerson[] = [
  {
    id: "p1",
    name: "Arjun Nair",
    role: "Founder, Kalaa Roasters",
    quote: "Haberry gave our coffee brand an identity and store that doubled conversions in six weeks.",
    image: "/avatar-3.webp",
    offsetY: 0,
  },
  {
    id: "p2",
    name: "Elena Vance",
    role: "Creative Director, Studio K",
    quote: "Rare mix of sharp visual taste and rock-solid engineering speed.",
    image: "/leader-1.webp",
    offsetY: 56,
  },
  {
    id: "p3",
    name: "Liam Mercer",
    role: "CEO, LoftTech",
    quote: "Every sprint shipped on time with design polish our customers immediately noticed.",
    image: "/leader-2.webp",
    offsetY: 0,
  },
  {
    id: "p4",
    name: "Rohan Verma",
    role: "Co-founder, FlowDesk",
    quote: "They rebuilt our web experience from the ground up and cut bounce rates in half.",
    image: "/avatar-1.webp",
    offsetY: 56,
  },
  {
    id: "p5",
    name: "Daniel Brooks",
    role: "Head of Growth, Coastline",
    quote: "Our paid campaigns and landing pages finally speak the same visual language.",
    image: "/leader-4.webp",
    offsetY: 0,
  },
  {
    id: "p6",
    name: "Siddharth Menon",
    role: "Product Lead, Nila Health",
    quote: "From brand strategy to Next.js execution, Haberry felt like an in-house team.",
    image: "/leader-3.webp",
    offsetY: 56,
  },
  {
    id: "p7",
    name: "Henrik Lind",
    role: "Managing Partner, Nordik",
    quote: "Thoughtful architecture, zero fluff, and measurable pipeline growth from month one.",
    image: "/leader-4.webp",
    offsetY: 0,
  },
  {
    id: "p8",
    name: "Meera Krishnan",
    role: "Founder, Zoya Studio",
    quote: "Our product launch visuals stood out across every channel on day one.",
    image: "/avatar-2.webp",
    offsetY: 56,
  },
  {
    id: "p9",
    name: "Claire Martin",
    role: "VP Brand, Bloom Co",
    quote: "Clean systems, fast iterations, and an eye for detail that elevates everything.",
    image: "/leader-1.webp",
    offsetY: 0,
  },
  {
    id: "p10",
    name: "Marcus Reed",
    role: "Director, Veli Labs",
    quote: "Working with a Kasargode studio with global craft was the best decision we made.",
    image: "/leader-2.webp",
    offsetY: 56,
  },
  {
    id: "p11",
    name: "Kenji Sato",
    role: "VP Product, Nexa",
    quote: "Haberry transformed complex workflows into an effortless digital journey.",
    image: "/leader-6.webp",
    offsetY: 0,
  },
  {
    id: "p12",
    name: "Amara Okafor",
    role: "Founder, Solis",
    quote: "Bold creative direction backed by performance metrics that actually matter.",
    image: "/leader-5.webp",
    offsetY: 56,
  },
  {
    id: "p13",
    name: "Vikram Menon",
    role: "CEO, Malabar Craft",
    quote: "They built our digital presence into our strongest sales channel.",
    image: "/leader-3.webp",
    offsetY: 0,
  },
  {
    id: "p14",
    name: "Nadia Kapoor",
    role: "Head of Design, Aura",
    quote: "Consistent craft across every touchpoint from brand book to launch.",
    image: "/avatar-2.webp",
    offsetY: 56,
  },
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
      {/* Subtle full-width vertical guide tracks */}
      <div className="tm-guides" aria-hidden="true">
        {Array.from({ length: 11 }).map((_, idx) => (
          <span key={idx} className="tm-guide-line" />
        ))}
      </div>

      {/* Centered Editorial Copy Above Images */}
      <div className="tm-center-copy" data-reveal="rise">
        <h2 id="testimonials-title" className="tm-title">
          Testimonials
        </h2>

        <p className="tm-subtitle">
          Trusted by leaders{" "}
          <span>from various industries</span>
        </p>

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

      {/* Edge-to-edge flowing zig-zag portrait ribbon */}
      <div className="tm-marquee-wrap" data-reveal="next" aria-label="Client leader portraits">
        <div className="tm-marquee-track">
          {[0, 1].map((dup) => (
            <div
              key={dup}
              className="tm-zigzag-strip"
              aria-hidden={dup === 1}
            >
              {PEOPLE.map((person, idx) => {
                const isTilted = selectedId === person.id;

                return (
                  <div
                    key={`${dup}-${person.id}`}
                    className="tm-wave-slot"
                    style={{
                      animationDelay: `${(idx * -1.45).toFixed(2)}s`,
                    }}
                  >
                    <button
                      type="button"
                      tabIndex={dup === 1 ? -1 : undefined}
                      className={`tm-portrait-btn ${isTilted ? "is-tilted" : ""}`}
                      onClick={() => {
                        setSelectedId(person.id);
                        setShowQuote(true);
                      }}
                      aria-label={
                        dup === 0
                          ? `Read testimonial from ${person.name}, ${person.role}`
                          : undefined
                      }
                    >
                      <Image
                        src={person.image}
                        alt={dup === 0 ? person.name : ""}
                        fill
                        sizes="(max-width: 768px) 22vw, 11vw"
                      />
                    </button>
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
