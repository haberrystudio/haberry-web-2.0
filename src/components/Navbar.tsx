"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const NAV_LINKS = [
  { href: "#home", label: "Home" },
  { href: "#services", label: "Services" },
  { href: "#works", label: "Works" },
  { href: "#contact", label: "Contact" },
] as const;

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const navWrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    const onPointerDown = (e: PointerEvent) => {
      if (
        navWrapRef.current &&
        !navWrapRef.current.contains(e.target as Node)
      ) {
        setMenuOpen(false);
      }
    };
    const onResize = () => {
      if (window.innerWidth > 768) setMenuOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("resize", onResize);
    };
  }, [menuOpen]);

  return (
    <div ref={navWrapRef}>
      <header className={`studio-header${scrolled ? " is-scrolled" : ""}`}>
        <a
          className="studio-logo"
          href="#home"
          aria-label="Haberry Studio home"
          onClick={() => setMenuOpen(false)}
        >
          <Image
            src="/logos/Bold Black Haberry Wordmark-Photoroom.png"
            alt="haberry"
            width={2057}
            height={765}
            preload
            className="studio-wordmark-img"
          />
        </a>

        <nav aria-label="Main navigation">
          {NAV_LINKS.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="studio-actions">
          <a
            className="studio-contact"
            href="mailto:haberrydigital@gmail.com"
          >
            Let&rsquo;s talk <span aria-hidden="true">&rarr;</span>
          </a>

          <button
            type="button"
            className={`studio-menu-toggle${menuOpen ? " is-open" : ""}`}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-dropdown"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? (
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.1"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M6 6 18 18M18 6 6 18" />
              </svg>
            ) : (
              <svg viewBox="0 0 26 24" fill="none" aria-hidden="true">
                <rect
                  x="3"
                  y="4.5"
                  width="20"
                  height="2.6"
                  rx="1.3"
                  fill="currentColor"
                />
                <rect
                  x="3"
                  y="10.7"
                  width="20"
                  height="2.6"
                  rx="1.3"
                  fill="currentColor"
                />
                <rect
                  x="12"
                  y="16.9"
                  width="11"
                  height="2.6"
                  rx="1.3"
                  fill="currentColor"
                />
              </svg>
            )}
          </button>
        </div>
      </header>

      <nav
        id="mobile-nav-dropdown"
        className={`mobile-nav-dropdown${scrolled ? " is-scrolled" : ""}${
          menuOpen ? " is-open" : ""
        }`}
        aria-label="Mobile navigation"
        aria-hidden={!menuOpen}
      >
        {NAV_LINKS.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className="mobile-dropdown-link"
            onClick={() => setMenuOpen(false)}
            tabIndex={menuOpen ? 0 : -1}
          >
            <span>{item.label}</span>
            <span className="mobile-dropdown-arrow" aria-hidden="true">
              &#8599;
            </span>
          </a>
        ))}
      </nav>
    </div>
  );
}
