"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const NAV_LINKS = [
  { hash: "#home", route: "/", label: "Home" },
  { hash: "#services", route: "/services", label: "Services" },
  { hash: "#works", route: "/#works", label: "Works" },
  { hash: "/contact", route: "/contact", label: "Contact" },
] as const;

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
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
        <Link
          className="studio-logo"
          href={isHome ? "#home" : "/"}
          aria-label="Haberry Studio home"
          onClick={() => setMenuOpen(false)}
        >
          <Image
            src="/logos/haberry-wordmark.webp"
            alt="haberry"
            width={640}
            height={238}
            preload
            className="studio-wordmark-img"
          />
        </Link>

        <nav aria-label="Main navigation">
          {NAV_LINKS.map((item) => {
            const href =
              item.hash === "/contact"
                ? "/contact"
                : isHome
                  ? item.hash
                  : item.route;
            return (
              <Link key={item.label} href={href}>
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="studio-actions">
          <a
            className="studio-contact"
            href="https://wa.me/918590186881"
            target="_blank"
            rel="noopener noreferrer"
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
        {NAV_LINKS.map((item) => {
          const href =
            item.hash === "/contact"
              ? "/contact"
              : isHome
                ? item.hash
                : item.route;
          return (
            <Link
              key={item.label}
              href={href}
              className="mobile-dropdown-link"
              onClick={() => setMenuOpen(false)}
              tabIndex={menuOpen ? 0 : -1}
            >
              <span>{item.label}</span>
              <span className="mobile-dropdown-arrow" aria-hidden="true">
                &#8599;
              </span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
