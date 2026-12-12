"use client";

import { useEffect, useLayoutEffect, useRef, type ReactNode } from "react";

interface HeroCurtainRevealProps {
  hero: ReactNode;
  below: ReactNode;
}

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

export function HeroCurtainReveal({ hero, below }: HeroCurtainRevealProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);

  useIsomorphicLayoutEffect(() => {
    const stage = stageRef.current;
    const heroEl = heroRef.current;
    if (!stage || !heroEl) return;

    let heroHeight = heroEl.offsetHeight;

    const updateReveal = () => {
      const progress = Math.min(
        Math.max(-stage.getBoundingClientRect().top / Math.max(heroHeight, 1), 0),
        1
      );
      const footerOpacity = Math.max(0, 1 - progress / 0.22);
      const shadowStrength = Math.min(1, progress / 0.12);

      heroEl.style.setProperty("--hero-footer-opacity", footerOpacity.toFixed(3));
      heroEl.style.setProperty(
        "--hero-footer-pointer",
        footerOpacity > 0.05 ? "auto" : "none"
      );
      heroEl.style.setProperty("--hero-scroll-shadow", shadowStrength.toFixed(3));
    };

    const updateHeight = () => {
      heroHeight = heroEl.offsetHeight;
      stage.style.setProperty("--hero-curtain-height", `${heroHeight}px`);
      updateReveal();
    };

    updateHeight();
    const ro = new ResizeObserver(updateHeight);
    ro.observe(heroEl);

    window.addEventListener("scroll", updateReveal, { passive: true });

    return () => {
      ro.disconnect();
      window.removeEventListener("scroll", updateReveal);
    };
  }, []);

  return (
    <div className="hero-curtain-stage" ref={stageRef}>
      <div ref={heroRef} className="hero-curtain-hero">
        {hero}
      </div>

      <div className="supported-reveal-slot">
        <div className="below-hero-sticky">{below}</div>
      </div>
    </div>
  );
}
