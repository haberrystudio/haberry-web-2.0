import type { ReactNode } from "react";
import { site } from "@/lib/site";

export type SocialKey =
  | "instagram"
  | "facebook"
  | "linkedin"
  | "x"
  | "whatsapp"
  | "reddit"
  | "youtube"
  | "location"
  | "mail";

interface SocialItem {
  key: SocialKey;
  label: string;
  href: string;
  external: boolean;
  icon: ReactNode;
}

const SOCIAL_ITEMS: SocialItem[] = [
  {
    key: "instagram",
    label: "Instagram",
    href: site.socials.instagram,
    external: true,
    icon: (
      <svg
        viewBox="0 0 20 20"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="3" y="3" width="14" height="14" rx="4" />
        <circle cx="10" cy="10" r="3.2" />
        <circle cx="14.2" cy="5.8" r="0.85" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    key: "facebook",
    label: "Facebook",
    href: site.socials.facebook,
    external: true,
    icon: (
      <svg
        viewBox="0 0 20 20"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M13.5 3h-2.1A3.4 3.4 0 0 0 8 6.4V8.8H5.8v2.8H8V17h2.9v-5.4h2.3l.4-2.8h-2.7V6.6c0-.6.4-1 1-1h1.6V3Z" />
      </svg>
    ),
  },
  {
    key: "linkedin",
    label: "LinkedIn",
    href: site.socials.linkedin,
    external: true,
    icon: (
      <svg
        viewBox="0 0 20 20"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="2.8" y="2.8" width="14.4" height="14.4" rx="2.8" />
        <path d="M6.4 8.8v5.1M6.4 6.2h.01M9.6 13.9V8.8m0 1.9c0-1.1.9-1.9 2-1.9s2 .8 2 1.9v3.2" />
      </svg>
    ),
  },
  {
    key: "x",
    label: "X (Twitter)",
    href: site.socials.x,
    external: true,
    icon: (
      <svg
        viewBox="0 0 20 20"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M3.8 3.5h3l3.6 5 4.2-5h1.9l-5 5.9 5.5 7.1h-3l-3.9-5.3-4.5 5.3H3.7l5.3-6.1-5.2-6.9Z" />
      </svg>
    ),
  },
  {
    key: "whatsapp",
    label: "WhatsApp",
    href: site.socials.whatsapp,
    external: true,
    icon: (
      <svg
        viewBox="0 0 20 20"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M10 2.8a7 7 0 0 0-6.1 10.4L3 17l3.9-.9A7 7 0 1 0 10 2.8Z" />
        <path d="M7.8 7.5c.3-.5.7-.5 1-.1l.6 1c.2.3.1.6-.1.9l-.3.4c.4.8 1.1 1.4 1.9 1.8l.4-.3c.3-.2.6-.3.9-.1l1 .6c.4.3.4.7-.1 1-.6.4-1.5.5-2.4.1a6.6 6.6 0 0 1-3.1-3.1c-.4-.9-.3-1.8.2-2.2Z" />
      </svg>
    ),
  },
  {
    key: "reddit",
    label: "Reddit",
    href: site.socials.reddit,
    external: true,
    icon: (
      <svg
        viewBox="0 0 20 20"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <ellipse cx="10" cy="11.6" rx="5.4" ry="4.2" />
        <path d="M10 7.4V4.5l3.2.7" />
        <circle cx="14.2" cy="5.4" r="1" />
        <circle cx="4.2" cy="10.2" r="1.1" />
        <circle cx="15.8" cy="10.2" r="1.1" />
        <circle cx="8" cy="11.2" r="0.8" fill="currentColor" stroke="none" />
        <circle cx="12" cy="11.2" r="0.8" fill="currentColor" stroke="none" />
        <path d="M8.1 13.4c.6.5 1.2.7 1.9.7s1.3-.2 1.9-.7" />
      </svg>
    ),
  },
  {
    key: "youtube",
    label: "YouTube",
    href: site.socials.youtube,
    external: true,
    icon: (
      <svg
        viewBox="0 0 20 20"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="2.4" y="4.8" width="15.2" height="10.4" rx="3" />
        <path d="m8.6 7.8 4.2 2.2-4.2 2.2V7.8Z" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    key: "location",
    label: "Location",
    href: site.socials.location,
    external: true,
    icon: (
      <svg
        viewBox="0 0 20 20"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M10 17.2s5.2-4.6 5.2-8.7a5.2 5.2 0 1 0-10.4 0c0 4.1 5.2 8.7 5.2 8.7Z" />
        <circle cx="10" cy="8.5" r="1.8" />
      </svg>
    ),
  },
  {
    key: "mail",
    label: "Mail",
    href: site.socials.mail,
    external: false,
    icon: (
      <svg
        viewBox="0 0 20 20"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="2.8" y="4.5" width="14.4" height="11" rx="2" />
        <path d="m3.5 5.5 6.5 5 6.5-5" />
      </svg>
    ),
  },
];

export function SocialLinks({
  variant,
  showLabels = false,
}: {
  variant: "footer" | "contact" | "page";
  showLabels?: boolean;
}) {
  const containerClass =
    variant === "footer"
      ? "footer-socials"
      : variant === "contact"
        ? "contact-socials"
        : "contact-page-socials";

  const itemClass =
    variant === "footer"
      ? "footer-social-btn"
      : variant === "contact"
        ? "contact-social-btn"
        : "contact-page-social-pill";

  return (
    <div
      className={containerClass}
      aria-label="Haberry Studio social and contact links"
    >
      {SOCIAL_ITEMS.map((item) => (
        <a
          key={item.key}
          href={item.href}
          target={item.external ? "_blank" : undefined}
          rel={item.external ? "noopener noreferrer" : undefined}
          className={itemClass}
          aria-label={item.label}
          title={item.label}
        >
          {item.icon}
          {showLabels && <span>{item.label}</span>}
        </a>
      ))}
    </div>
  );
}
