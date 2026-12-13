"use client";

import Image from "next/image";
import { useState } from "react";
import {
  STUDIO_TOOLS,
  TOOL_CATEGORIES,
  getToolLogoSrc,
  type ToolCategory,
} from "@/content/tools";

const CATEGORY_LABEL: Record<ToolCategory, string> = {
  "digital-marketing": "Digital Marketing & Ads",
  "web-software": "Web & Software Dev",
  "content-editing": "Content & Video Editing",
  "product-design": "Product Design & Ops",
};

export function ToolsShowcase() {
  const [activeCategory, setActiveCategory] = useState<"all" | ToolCategory>(
    "all",
  );

  const visibleTools =
    activeCategory === "all"
      ? STUDIO_TOOLS
      : STUDIO_TOOLS.filter((tool) => tool.category === activeCategory);

  return (
    <section className="tools-directory" aria-labelledby="tools-directory-title">
      <div className="tools-directory-inner">
        <div className="tools-directory-head">
          <h2 id="tools-directory-title">
            Our Complete Marketing, Creative &amp; Engineering Stack
          </h2>
          <p>
            Every tool Haberry Studio uses in Kasaragod to scale brands across
            performance ads, SEO, content creation, UI/UX product design, and
            full-stack web software.
          </p>
        </div>

        <div
          className="tools-filter-row"
          role="tablist"
          aria-label="Filter tools by specialty"
        >
          {TOOL_CATEGORIES.map((category) => {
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
          {visibleTools.map((tool) => (
            <li key={tool.name} className="tools-detail-card">
              <div className="tools-card-top">
                <span className="tools-card-icon">
                  <Image
                    src={getToolLogoSrc(tool.logo, tool.color)}
                    alt={tool.name}
                    width={30}
                    height={30}
                    unoptimized
                  />
                </span>
                <span className="tools-card-badge">
                  {CATEGORY_LABEL[tool.category]}
                </span>
              </div>

              <div className="tools-card-body">
                <h3>{tool.name}</h3>
                <span className="tools-card-purpose">{tool.purpose}</span>
                <p>{tool.description}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
