interface ServiceDeckItem {
  id: string;
  title: string;
  subtitle: string;
  bg: string;
  image: string;
}

export const SERVICES: ServiceDeckItem[] = [
  {
    id: "ecommerce",
    title: "E-Commerce",
    subtitle: "Sales & D2C Growth",
    bg: "#d89433",
    image: "/service-ecommerce-3d.webp",
  },
  {
    id: "marketing",
    title: "Digital Marketing",
    subtitle: "SEO, Ads & Growth",
    bg: "#e37a74",
    image: "/service-marketing-3d.webp",
  },
  {
    id: "software",
    title: "Software Dev",
    subtitle: "Websites, Mobile Apps (iOS & Android), ERP, SaaS & CRM",
    bg: "#189bad",
    image: "/service-software-3d.webp",
  },
  {
    id: "branding",
    title: "Branding",
    subtitle: "Identity & Visuals",
    bg: "#5bd75d",
    image: "/service-branding-3d.webp",
  },
  {
    id: "content",
    title: "Content Creation",
    subtitle: "Reels & Production",
    bg: "#1b3fa0",
    image: "/service-content-3d.webp",
  },
];
