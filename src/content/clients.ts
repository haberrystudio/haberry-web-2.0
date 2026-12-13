export type ClientWorkCategory =
  | "software-products"
  | "digital-marketing"
  | "content-branding"
  | "web-ecommerce";

export type WorkIconKey =
  | "erp"
  | "pos"
  | "saas"
  | "cafe"
  | "marketing"
  | "performance"
  | "content"
  | "seo"
  | "web"
  | "ecommerce"
  | "mobile"
  | "crm"
  | "video"
  | "branding"
  | "uiux"
  | "retail";

export interface ClientWorkType {
  id: string;
  name: string;
  category: ClientWorkCategory;
  purpose: string;
  icon: WorkIconKey;
  description: string;
}

export interface HappyCustomerStory {
  id: string;
  client: string;
  person: string;
  role: string;
  workDelivered: string;
  summary: string;
  avatar: string;
}

export const CLIENT_TRUST_METRICS = [
  { value: "100+", label: "Happy Customers" },
  { value: "50M+", label: "Campaign Impressions" },
  { value: "250+", label: "Completed Works" },
] as const;

export const WORK_TYPE_CATEGORIES: {
  id: "all" | ClientWorkCategory;
  label: string;
}[] = [
  { id: "all", label: "All Works (16)" },
  { id: "software-products", label: "ERP, POS, SaaS & Software" },
  { id: "digital-marketing", label: "Digital & Performance Marketing" },
  { id: "content-branding", label: "Content Marketing & Branding" },
  { id: "web-ecommerce", label: "Websites, Mobile & E-Commerce" },
];

export const CLIENT_WORK_TYPES: ClientWorkType[] = [
  {
    id: "erp-system",
    name: "ERP System",
    category: "software-products",
    purpose: "Enterprise Resource Planning & Operations",
    icon: "erp",
    description:
      "Haberry Studio, the best digital marketing agency and software team in Kasaragod, builds custom ERP systems for our 100+ happy customers—unifying inventory, GST billing, HR, procurement, and multi-branch reporting.",
  },
  {
    id: "pos-software",
    name: "POS (Point of Sale)",
    category: "software-products",
    purpose: "Retail, Supermarket & Outlet Billing",
    icon: "pos",
    description:
      "Fast, reliable POS systems crafted for retail stores, supermarkets, and showrooms across Kasaragod and Kerala—supporting barcode billing, GST invoices, counter shifts, and live stock sync.",
  },
  {
    id: "saas-product",
    name: "SaaS Product",
    category: "software-products",
    purpose: "Cloud Platforms & Subscription Software",
    icon: "saas",
    description:
      "We architect and launch scalable multi-tenant SaaS products with clean onboarding, role-based dashboards, automated billing, and analytics—helping founders turn software ideas into recurring revenue.",
  },
  {
    id: "cafe-management",
    name: "Cafe Management Software",
    category: "software-products",
    purpose: "Cafes, Bakeries & Restaurant Operations",
    icon: "cafe",
    description:
      "Dedicated cafe management software featuring table and takeaway POS billing, QR digital menus, KOT kitchen display workflows, recipe inventory tracking, and daily sales insights.",
  },
  {
    id: "digital-marketing",
    name: "Digital Marketing",
    category: "digital-marketing",
    purpose: "Full-Funnel Brand Growth & Lead Generation",
    icon: "marketing",
    description:
      "As the best digital marketing agency in Kasaragod with over 100+ happy customers, Haberry Studio plans and runs complete digital marketing engines built for steady leads, store walk-ins, and revenue.",
  },
  {
    id: "performance-marketing",
    name: "Performance Marketing",
    category: "digital-marketing",
    purpose: "ROI-Focused Meta Ads, Google Ads & Funnels",
    icon: "performance",
    description:
      "Data-backed performance marketing across Meta Ads, Google Search, YouTube, and retargeting funnels—optimizing cost per lead, ROAS, and customer acquisition for measurable business scaling.",
  },
  {
    id: "content-marketing",
    name: "Content Marketing",
    category: "content-branding",
    purpose: "Storytelling, Social Campaigns & Editorial Growth",
    icon: "content",
    description:
      "Consistent content marketing covering reel scripts, carousel narratives, SEO articles, and campaign calendars that build authority, spark engagement, and convert followers into loyal buyers.",
  },
  {
    id: "seo-local-growth",
    name: "SEO & Local Search Growth",
    category: "digital-marketing",
    purpose: "Google Ranking & Organic Visibility",
    icon: "seo",
    description:
      "Technical SEO, on-page search optimization, and Google Business Profile management helping Kasaragod, Kerala, and national brands rank first when high-intent customers search online.",
  },
  {
    id: "websites-web-apps",
    name: "Custom Websites & Web Apps",
    category: "web-ecommerce",
    purpose: "High-Speed Next.js & Corporate Platforms",
    icon: "web",
    description:
      "Modern, responsive business websites, booking portals, and interactive web applications engineered by our Kasaragod web developers for speed, search performance, and conversion.",
  },
  {
    id: "ecommerce-stores",
    name: "E-Commerce & D2C Stores",
    category: "web-ecommerce",
    purpose: "Shopify & Custom Online Storefronts",
    icon: "ecommerce",
    description:
      "High-converting e-commerce storefronts with seamless product discovery, WhatsApp & UPI checkout flows, inventory management, and ad-ready landing pages for D2C brands.",
  },
  {
    id: "mobile-apps",
    name: "Mobile Apps (Android & iOS)",
    category: "web-ecommerce",
    purpose: "Customer Ordering, Loyalty & Staff Apps",
    icon: "mobile",
    description:
      "Cross-platform Android and iOS mobile applications tailored for food delivery, clinic bookings, field sales teams, and customer loyalty—connected directly to your backend and CRM.",
  },
  {
    id: "crm-automation",
    name: "CRM & Lead Automation",
    category: "software-products",
    purpose: "Sales Pipelines & WhatsApp Follow-Ups",
    icon: "crm",
    description:
      "Custom CRM setups and automated WhatsApp follow-up workflows that capture website and ad leads in seconds, assign sales reps, and improve closure rates for service businesses.",
  },
  {
    id: "video-ads-reels",
    name: "Video Ads & Reels Production",
    category: "content-branding",
    purpose: "Commercial Shoots, Motion Reels & Ad Edits",
    icon: "video",
    description:
      "Scroll-stopping Instagram Reels, YouTube shorts, product commercials, and motion-graphic ad creatives produced by our creative team to maximize click-through rates and brand recall.",
  },
  {
    id: "branding-identity",
    name: "Branding & Visual Identity",
    category: "content-branding",
    purpose: "Logos, Packaging & Creative Posters",
    icon: "branding",
    description:
      "Memorable logo marks, product packaging, typography systems, and campaign posters trusted by cafe chains, D2C labels, and emerging businesses across Kerala and the GCC.",
  },
  {
    id: "uiux-product-design",
    name: "UI/UX & Product Design",
    category: "content-branding",
    purpose: "Figma Systems & SaaS Interface Craft",
    icon: "uiux",
    description:
      "User-first Figma prototypes, design systems, and clean product interfaces for ERP portals, POS terminals, SaaS apps, and mobile platforms so teams and customers love using them.",
  },
  {
    id: "hospitality-retail-suite",
    name: "Hospitality, Clinic & Retail Software",
    category: "software-products",
    purpose: "Industry-Specific Booking & Billing Tools",
    icon: "retail",
    description:
      "Custom software solutions for clinics, resorts, salons, and multi-outlet stores—combining appointment scheduling, customer records, billing, and digital marketing integrations.",
  },
];

export const HAPPY_CUSTOMERS: HappyCustomerStory[] = [
  {
    id: "kalaa",
    client: "Kalaa Roasters",
    person: "Arjun Nair",
    role: "Founder",
    workDelivered: "Cafe Management Software, Branding & E-Commerce",
    summary:
      "Doubled online and outlet orders with a custom brand identity, D2C coffee store, and streamlined cafe billing workflow.",
    avatar: "/avatar-3.webp",
  },
  {
    id: "nilahealth",
    client: "NilaHealth",
    person: "Siddharth Menon",
    role: "Product Lead",
    workDelivered: "SaaS Product, Next.js Web App & Digital Marketing",
    summary:
      "Scaled patient onboarding and search visibility through a unified web platform and full-funnel SEO and paid growth.",
    avatar: "/leader-3.webp",
  },
  {
    id: "zoya",
    client: "Zoya Studio",
    person: "Meera Krishnan",
    role: "Founder",
    workDelivered: "Content Marketing, Performance Ads & E-Commerce",
    summary:
      "Turned launch reels and Meta performance campaigns into consistent repeat customers from day one.",
    avatar: "/avatar-2.webp",
  },
  {
    id: "flowcode",
    client: "FlowDesk & Retail Partners",
    person: "Rohan Verma",
    role: "Co-founder",
    workDelivered: "ERP System, POS & Web Experience",
    summary:
      "Replaced disconnected spreadsheets with a fast web storefront and integrated ERP & POS inventory control.",
    avatar: "/avatar-1.webp",
  },
  {
    id: "coastline",
    client: "CoastalMedia & Coastline",
    person: "Daniel Brooks",
    role: "Head of Growth",
    workDelivered: "Performance Marketing & Landing Systems",
    summary:
      "Aligned paid acquisition creatives and high-speed conversion pages for stronger return on ad spend.",
    avatar: "/leader-4.webp",
  },
  {
    id: "malabar",
    client: "Malabar Craft & Veli Labs",
    person: "Vikram Menon",
    role: "CEO",
    workDelivered: "Digital Marketing, CRM & Custom Software",
    summary:
      "Built a Kasaragod-rooted brand engine combining local SEO, content marketing, and automated lead tracking.",
    avatar: "/leader-2.webp",
  },
];

import { CUSTOMER_REVIEWS } from "@/content/testimonials";

export interface ClientRosterItem {
  name: string;
  location: string;
  work: string;
}

const FEATURED_MARQUEE_CLIENTS: ClientRosterItem[] = [
  { name: "CADENCE", location: "Bengaluru, India", work: "Brand Identity & Web Platform" },
  { name: "Daring.", location: "London, United Kingdom", work: "Performance Marketing & E-Commerce" },
  { name: "FLOWCODE", location: "San Francisco, USA", work: "SaaS Product UI & QR Automation" },
  { name: "Earned", location: "New York, USA", work: "Digital Marketing & Growth Funnels" },
  { name: "L E V E L S", location: "Kochi, Kerala, India", work: "Fitness SaaS & Mobile App" },
  { name: "m n m l", location: "Mumbai, India", work: "Shopify Store & Apparel Ads" },
  { name: "Modern life", location: "Dubai, UAE", work: "Branding & Content Marketing" },
  { name: "SUSTAIN CO", location: "Amsterdam, Netherlands", work: "SEO & Sustainable D2C Store" },
  { name: "jump", location: "Tokyo, Japan", work: "Web App & Interactive UI" },
  { name: "Springboard", location: "Riyadh, Saudi Arabia", work: "EdTech Web & Lead Generation" },
  { name: "CoastalMedia", location: "Kasaragod, Kerala, India", work: "Digital Marketing & Reels Studio" },
  { name: "Veli Labs", location: "Kasaragod, Kerala, India", work: "ERP System & Custom Software" },
];

export const ALL_CLIENT_COMPANIES: ClientRosterItem[] = [
  ...FEATURED_MARQUEE_CLIENTS,
  ...CUSTOMER_REVIEWS.filter(
    (review) =>
      !FEATURED_MARQUEE_CLIENTS.some(
        (m) => m.name.toLowerCase() === review.company.toLowerCase(),
      ),
  ).map((review) => ({
    name: review.company,
    location: review.location,
    work: review.workType,
  })),
];

export const CLIENT_INDUSTRIES = [
  "Cafes, Restaurants & Bakeries",
  "Retail Stores & Supermarkets",
  "SaaS & Tech Startups",
  "Clinics, Healthcare & Wellness",
  "D2C & E-Commerce Brands",
  "Resorts, Travel & Hospitality",
  "Real Estate & Construction",
  "Education & Training Institutes",
] as const;
