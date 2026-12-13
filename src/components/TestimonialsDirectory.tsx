"use client";

import { useState } from "react";
import {
  CUSTOMER_REVIEWS,
  REVIEW_DISCIPLINES,
  REVIEW_REGIONS,
  type TestimonialDiscipline,
  type TestimonialRegion,
} from "@/content/testimonials";

export function TestimonialsDirectory() {
  const [region, setRegion] = useState<"all" | TestimonialRegion>("all");
  const [discipline, setDiscipline] = useState<"all" | TestimonialDiscipline>(
    "all",
  );
  const [query, setQuery] = useState("");

  const q = query.trim().toLowerCase();
  const visibleReviews = CUSTOMER_REVIEWS.filter((review) => {
    if (region !== "all" && review.region !== region) return false;
    if (discipline !== "all" && review.discipline !== discipline) return false;
    if (!q) return true;
    return [
      review.name,
      review.location,
      review.workType,
      review.quote,
    ].some((field) => field.toLowerCase().includes(q));
  });

  return (
    <section
      className="tools-directory"
      aria-labelledby="testimonials-directory-title"
    >
      <div className="tools-directory-inner">
        <div className="tools-directory-head">
          <h2 id="testimonials-directory-title">
            Verified Customer Feedbacks From Kasaragod to Global Tech Hubs
          </h2>
          <p>
            Over 105+ reviews from cafe founders, retail &amp; POS owners, SaaS
            CTOs, clinics, D2C brands, and enterprise teams working with Haberry
            Studio—the best digital marketing agency and software developers in
            Kasaragod.
          </p>
        </div>

        <div className="reviews-controls">
          <div
            className="tools-filter-row"
            role="tablist"
            aria-label="Filter customer feedbacks by region"
          >
            {REVIEW_REGIONS.map((item) => {
              const active = region === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  className={`tools-filter-pill${active ? " is-active" : ""}`}
                  onClick={() => setRegion(item.id)}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          <div
            className="reviews-discipline-row"
            role="tablist"
            aria-label="Filter customer feedbacks by service type"
          >
            {REVIEW_DISCIPLINES.map((item) => {
              const active = discipline === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  className={`reviews-sub-pill${active ? " is-active" : ""}`}
                  onClick={() => setDiscipline(item.id)}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          <div className="clients-search-wrap">
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search reviews by city, country (Kerala, Dubai, Riyadh, Tokyo, USA...), work, or keyword..."
              aria-label="Search customer feedbacks"
              className="clients-search-input"
            />
          </div>

          <p className="reviews-count-note" role="status">
            Showing <strong>{visibleReviews.length}</strong> of{" "}
            <strong>{CUSTOMER_REVIEWS.length}</strong> customer feedbacks
          </p>
        </div>

        {visibleReviews.length === 0 ? (
          <p className="reviews-empty-state">
            No matching feedbacks found. Try clearing your filter or search term.
          </p>
        ) : (
          <ul className="reviews-card-grid">
            {visibleReviews.map((review) => (
              <li key={review.id} className="review-card">
                <div className="review-card-top">
                  <span
                    className="review-stars"
                    aria-label="5 out of 5 stars"
                  >
                    &#9733;&#9733;&#9733;&#9733;&#9733;
                  </span>
                  <span className="tools-card-badge">{review.workType}</span>
                </div>

                <blockquote className="review-quote">
                  &ldquo;{review.quote}&rdquo;
                </blockquote>

                <div className="review-card-foot">
                  <strong className="review-author">{review.name}</strong>
                  <span className="review-location">{review.location}</span>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
