"use client";

import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";

interface HeroCurtainRevealProps {
  hero: ReactNode;
  below: ReactNode;
}

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

export function HeroCurtainReveal({ hero, below }: HeroCurtainRevealProps) {
  const heroRef = useRef<HTMLDivElement>(null);
  const belowRef = useRef<HTMLDivElement>(null);
  const [isFixed, setIsFixed] = useState(true);
  const [belowHeight, setBelowHeight] = useState<number | null>(null);

  useIsomorphicLayoutEffect(() => {
    const heroEl = heroRef.current;
    const belowEl = belowRef.current;
    if (!heroEl || !belowEl) return;

    const update = () => {
      const desktop = window.innerWidth >= 769;
      if (!desktop) {
        setIsFixed(false);
        setBelowHeight(null);
        heroEl.style.setProperty("--hero-footer-opacity", "1");
        heroEl.style.setProperty("--hero-footer-pointer", "auto");
        heroEl.style.setProperty("--hero-scroll-shadow", "0");
        return;
      }

      const heroH = heroEl.offsetHeight;
      const belowH = belowEl.offsetHeight;
      setBelowHeight(belowH);
      setIsFixed(window.scrollY < heroH);

      const progress = Math.min(
        Math.max(window.scrollY / Math.max(heroH, 1), 0),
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

    update();

    const ro = new ResizeObserver(update);
    ro.observe(heroEl);
    ro.observe(belowEl);

    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update, { passive: true });

    return () => {
      ro.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <div className="hero-curtain-stage">
      <div ref={heroRef} className="hero-curtain-hero">
        {hero}
      </div>

      <div
        className="supported-reveal-slot"
        style={belowHeight !== null ? { height: `${belowHeight}px` } : undefined}
      >
        <div
          ref={belowRef}
          className={`below-hero-sticky ${isFixed ? "is-fixed" : ""}`}
        >
          {below}
        </div>
      </div>
    </div>
  );
}
