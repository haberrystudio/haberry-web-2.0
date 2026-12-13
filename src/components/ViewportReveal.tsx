"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

export function ViewportReveal() {
  const pathname = usePathname();

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;

    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const covered = new Set<HTMLElement>();
    let observer: IntersectionObserver | undefined;

    function reveal(element: HTMLElement) {
      covered.delete(element);
      observer?.unobserve(element);
      element.dataset.revealed = "";
    }

    function checkCurtain() {
      for (const element of covered) {
        const hero = element.closest(".hero-curtain-stage")?.querySelector(".hero-curtain-hero");
        const bounds = element.getBoundingClientRect();
        const visibleFrom = Math.max(0, bounds.top, hero?.getBoundingClientRect().bottom ?? 0);
        const visibleTo = Math.min(window.innerHeight, bounds.bottom);
        if (visibleTo - visibleFrom >= Math.min(56, bounds.height * 0.25)) reveal(element);
      }
      if (covered.size === 0) window.removeEventListener("scroll", checkCurtain);
    }

    function observe() {
      observer?.disconnect();
      covered.clear();
      window.removeEventListener("scroll", checkCurtain);
      if (motion.matches) return;

      observer = new IntersectionObserver((entries) => {
        for (const { target, isIntersecting } of entries) {
          const element = target as HTMLElement;
          if (!isIntersecting) {
            covered.delete(element);
          } else if (element.closest(".below-hero-sticky")) {
            covered.add(element);
          } else {
            reveal(element);
          }
        }

        checkCurtain();
        if (covered.size > 0) {
          window.addEventListener("scroll", checkCurtain, { passive: true });
        }
      }, { threshold: 0.08 });

      document.querySelectorAll<HTMLElement>("[data-reveal]:not([data-revealed])")
        .forEach((element) => observer?.observe(element));
    }

    const timer = window.setTimeout(observe, 120);
    motion.addEventListener("change", observe);
    return () => {
      window.clearTimeout(timer);
      observer?.disconnect();
      motion.removeEventListener("change", observe);
      window.removeEventListener("scroll", checkCurtain);
    };
  }, [pathname]);

  return null;
}
