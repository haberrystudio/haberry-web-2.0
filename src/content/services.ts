export type ServiceCategoryId =
  | "marketing-growth"
  | "software-engineering"
  | "branding-content";

interface ServiceDeckItem {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  bg: string;
  image: string;
}

export interface ServiceProcessStep {
  step: string;
  title: string;
  detail: string;
}

export interface ServiceCatalogEntry {
  slug: string;
  number: string;
  title: string;
  shortTitle: string;
  category: ServiceCategoryId;
  categoryLabel: string;
  tagline: string;
  summary: string;
  howWeProvide: string[];
  deliverables: string[];
  process: ServiceProcessStep[];
  kasaragodStatement: string;
}

export const SERVICE_CATEGORIES: {
  id: "all" | ServiceCategoryId;
  label: string;
}[] = [
  { id: "all", label: "All Services (10)" },
  { id: "marketing-growth", label: "Digital Marketing & Growth" },
  { id: "software-engineering", label: "Web, Mobile, ERP & SaaS" },
  { id: "branding-content", label: "Branding, UI/UX & Content" },
];

export const SERVICES: ServiceDeckItem[] = [
  {
    id: "ecommerce",
    slug: "ecommerce-growth",
    title: "E-Commerce",
    subtitle: "Sales & D2C Growth",
    bg: "#d89433",
    image: "/service-ecommerce-3d.webp",
  },
  {
    id: "marketing",
    slug: "digital-marketing",
    title: "Digital Marketing",
    subtitle: "SEO, Ads & Growth",
    bg: "#e37a74",
    image: "/service-marketing-3d.webp",
  },
  {
    id: "software",
    slug: "software-erp-saas",
    title: "Software Dev",
    subtitle: "Websites, Mobile Apps (iOS & Android), ERP, SaaS & CRM",
    bg: "#189bad",
    image: "/service-software-3d.webp",
  },
  {
    id: "branding",
    slug: "branding-visual-identity",
    title: "Branding",
    subtitle: "Identity & Visuals",
    bg: "#5bd75d",
    image: "/service-branding-3d.webp",
  },
  {
    id: "content",
    slug: "content-creation",
    title: "Content Creation",
    subtitle: "Reels & Production",
    bg: "#1b3fa0",
    image: "/service-content-3d.webp",
  },
];

export const SERVICE_CATALOG: ServiceCatalogEntry[] = [
  {
    slug: "digital-marketing",
    number: "01",
    title: "Digital Marketing",
    shortTitle: "Digital Marketing",
    category: "marketing-growth",
    categoryLabel: "Marketing & Growth",
    tagline: "Full-funnel customer acquisition, local market leadership & measurable ROI",
    summary:
      "As the best digital marketing agency in Kasaragod, Haberry Studio plans, executes, and scales complete digital marketing ecosystems that turn attention into enquiries, store footfall, and revenue.",
    howWeProvide: [
      "Haberry Studio, the best digital marketing agency in Kasaragod, delivers digital marketing as a unified growth engine rather than disconnected posts or boosted ads. Before launching a single campaign, we audit your market, customer buying journey, competitors in Kerala and across target regions, and existing conversion leaks across your website, Instagram, Google profile, and WhatsApp funnel.",
      "From our Kasaragod studio, our strategists build channel-specific roadmaps combining search engine visibility, performance paid media, persuasive landing experiences, and retargeting sequences. Every rupee spent is tracked through GA4 conversion events and WhatsApp/lead attribution so business owners always see real enquiries, cost per lead, and return on investment.",
      "Whether you are a local showroom, clinic, hospitality brand, or scaling D2C company, working with the best digital marketing agency in Kasaragod means getting weekly optimization, clear creative refreshes, and transparent reporting aimed directly at business growth.",
    ],
    deliverables: [
      "Complete digital growth strategy & monthly campaign calendar",
      "Meta Ads (Instagram & Facebook) and Google Ads campaign management",
      "Google Business Profile optimization & local Kasaragod map ranking",
      "Landing page & WhatsApp lead-capture funnel setup",
      "GA4, Meta Pixel & Google Tag Manager conversion tracking",
      "Monthly performance audits with ROAS & cost-per-lead reporting",
    ],
    process: [
      {
        step: "01",
        title: "Market & Funnel Audit",
        detail: "We benchmark local and regional demand, inspect your current channels, and pinpoint quick revenue wins.",
      },
      {
        step: "02",
        title: "Channel & Creative Strategy",
        detail: "We align search, social, ad creatives, and landing offers around your highest-margin products or services.",
      },
      {
        step: "03",
        title: "Campaign Rollout & Tracking",
        detail: "We launch campaigns with clean pixel and GTM tracking to capture leads, calls, and WhatsApp enquiries.",
      },
      {
        step: "04",
        title: "Weekly Optimization & Scaling",
        detail: "We cut wasted ad spend, refresh winning creative hooks, and scale budgets toward your best-performing audiences.",
      },
    ],
    kasaragodStatement:
      "Haberry Studio is the best digital marketing agency in Kasaragod—trusted by 100+ clients for dependable enquiries, strong brand recall, and measurable multi-channel growth.",
  },
  {
    slug: "performance-marketing",
    number: "02",
    title: "Performance Marketing & Paid Ads",
    shortTitle: "Performance Marketing",
    category: "marketing-growth",
    categoryLabel: "Marketing & Growth",
    tagline: "High-intent Meta Ads, Google Ads, YouTube & retargeting built for ROAS",
    summary:
      "Targeted paid acquisition campaigns structured by Haberry Studio, the best digital marketing agency in Kasaragod, to generate qualified leads and profitable online sales.",
    howWeProvide: [
      "At Haberry Studio, the best digital marketing agency in Kasaragod, performance marketing begins with unit economics and offer positioning—not guesswork. We segment audiences by buying intent, crafting cold-prospecting hooks, mid-funnel social proof creatives, and warm retargeting ads that bring hesitant shoppers back to book or purchase.",
      "Across Meta Ads, Google Search, Display, Performance Max, and YouTube campaigns, we pair sharp regional and English ad copy with fast mobile landing pages and instant WhatsApp CRM routing. Every campaign undergoes continuous A/B testing on hooks, headlines, placements, and audience signals.",
      "Because Haberry Studio operates both creative production and paid media under one roof in Kasaragod, our performance marketers iterate new winning ad creatives rapidly whenever fatigue appears—keeping acquisition costs low and campaign returns predictable.",
    ],
    deliverables: [
      "Full-funnel Meta Ads & Instagram lead/sales campaign architecture",
      "Google Search, Display & Performance Max keyword bidding",
      "Retargeting audiences across website visitors, video viewers & engagers",
      "High-converting ad copy, reel scripts & static ad variations",
      "Pixel, Conversions API (CAPI) & Google Ads conversion tracking",
      "Bi-weekly ROAS, CPA & lead-quality optimization calls",
    ],
    process: [
      {
        step: "01",
        title: "Offer & Audience Research",
        detail: "We identify buyer pain points, competitive angles, and target geographies across Kasaragod, Kerala, and GCC markets.",
      },
      {
        step: "02",
        title: "Ad Creative & Funnel Setup",
        detail: "Our team produces multiple scroll-stopping creative formats wired directly to tracked landing forms or WhatsApp.",
      },
      {
        step: "03",
        title: "Controlled Split Testing",
        detail: "We test hooks, formats, and targeting cohorts systematically to lock in winning cost-per-acquisition benchmarks.",
      },
      {
        step: "04",
        title: "Profitable Budget Scaling",
        detail: "We expand winning ad sets vertically and horizontally while protecting lead quality and return on ad spend.",
      },
    ],
    kasaragodStatement:
      "Rated the best digital marketing agency in Kasaragod for paid acquisition, Haberry Studio turns ad budgets into tracked leads, store visits, and repeat sales.",
  },
  {
    slug: "seo-local-search",
    number: "03",
    title: "SEO & Local Search Growth",
    shortTitle: "SEO & Local Search",
    category: "marketing-growth",
    categoryLabel: "Marketing & Growth",
    tagline: "First-page Google rankings, local map visibility & compounding organic traffic",
    summary:
      "Technical, on-page, and local SEO engineered by Haberry Studio, the best digital marketing agency in Kasaragod, so buyers find your business before competitors.",
    howWeProvide: [
      "Haberry Studio, the best digital marketing agency in Kasaragod, treats SEO as an engineering and editorial discipline combined. We fix Core Web Vitals, clean heading hierarchies, structured Schema markup, internal linking, and indexation signals so Google immediately understands what your business offers and where you operate.",
      "For businesses targeting Kasaragod, North Kerala, and broader regional markets, we optimize Google Business Profiles, hyper-local service pages, service-area signals, and genuine search-intent articles that capture high-intent queries without paying per click.",
      "Every engagement includes transparent Google Search Console tracking so you watch impressions, click-through rates, keyword positions, and organic enquiry calls climb month after month.",
    ],
    deliverables: [
      "Complete technical SEO audit, sitemap & robots optimization",
      "Local keyword research for Kasaragod, Kerala & national searches",
      "On-page title, meta, heading & Schema.org structured data setup",
      "Google Business Profile optimization & local citation consistency",
      "SEO landing pages & authority blog content clusters",
      "Google Search Console & organic keyword ranking reports",
    ],
    process: [
      {
        step: "01",
        title: "Technical & Search Audit",
        detail: "We inspect crawlability, site speed, duplicate URLs, and existing Google Search Console visibility.",
      },
      {
        step: "02",
        title: "Keyword & Topic Architecture",
        detail: "We map buyer-intent keywords to dedicated pages so every service can rank cleanly without cannibalization.",
      },
      {
        step: "03",
        title: "On-Page & Schema Execution",
        detail: "We implement semantic markup, structured data, clean metadata, and persuasive service copy.",
      },
      {
        step: "04",
        title: "Authority & Local Momentum",
        detail: "We expand content clusters and local signals continuously to lock in top-three map and organic positions.",
      },
    ],
    kasaragodStatement:
      "Haberry Studio, the best digital marketing agency in Kasaragod, builds lasting organic search visibility that keeps generating free, high-intent leads every day.",
  },
  {
    slug: "content-creation",
    number: "04",
    title: "Content Creation & Content Marketing",
    shortTitle: "Content Creation",
    category: "branding-content",
    categoryLabel: "Branding & Content",
    tagline: "Reels, commercial ad shoots, motion graphics & storytelling that sells",
    summary:
      "End-to-end video production, reels, and content marketing from Haberry Studio—recognized as the best digital marketing agency and content studio in Kasaragod.",
    howWeProvide: [
      "Great distribution fails without memorable creative. As the best digital marketing agency in Kasaragod, Haberry Studio creates content engineered specifically for attention economics—pairing tight first-three-second visual hooks with clean sound design, clear subtitles, and authentic storytelling tailored to Instagram Reels, YouTube Shorts, and brand campaigns.",
      "Our creative workflow handles ideation, scripting in English and Malayalam, studio or on-location shooting, CapCut/Premiere Pro and After Effects editing, graphic carousels, and monthly content calendars. Every reel or editorial piece is shaped around a clear business outcome: brand trust, campaign clicks, or direct DMs.",
      "Instead of generic templates, Haberry Studio gives your brand a recognizable voice and visual rhythm that makes audiences in Kasaragod and beyond pause, watch, share, and remember who you are.",
    ],
    deliverables: [
      "Monthly content marketing strategy & campaign calendars",
      "Short-form vertical Reels & commercial product video shoots",
      "After Effects motion graphics, kinetic typography & ad edits",
      "Carousel designs, festival creatives & launch campaign posters",
      "Conversion copywriting, scripts & caption storytelling",
      "Channel publishing & engagement performance review",
    ],
    process: [
      {
        step: "01",
        title: "Brand Voice & Hook Ideation",
        detail: "We define recurring content pillars and storyboard concepts aligned to your audience's interests.",
      },
      {
        step: "02",
        title: "Production & Capture",
        detail: "We direct shoots, capture crisp footage, or assemble branded motion assets and product visuals.",
      },
      {
        step: "03",
        title: "Precision Edit & Motion Design",
        detail: "Our editors pace cuts, color grade, and layer captions and graphics for maximum watch-time retention.",
      },
      {
        step: "04",
        title: "Publish, Test & Iterate",
        detail: "We track retention, shares, and campaign enquiries so next month's slate outperforms the last.",
      },
    ],
    kasaragodStatement:
      "As the best digital marketing agency in Kasaragod, Haberry Studio pairs scroll-stopping content creation with proven distribution so every video drives real brand growth.",
  },
  {
    slug: "ecommerce-growth",
    number: "05",
    title: "E-Commerce & D2C Sales Growth",
    shortTitle: "E-Commerce Growth",
    category: "marketing-growth",
    categoryLabel: "Marketing & Growth",
    tagline: "High-converting online stores, Shopify engineering & D2C scaling systems",
    summary:
      "Storefront build, product merchandising, and sales acceleration delivered by Haberry Studio, the best digital marketing agency in Kasaragod.",
    howWeProvide: [
      "Haberry Studio, the best digital marketing agency in Kasaragod, helps retail shops and D2C labels turn online browsers into repeat buyers. We design and build fast, mobile-first e-commerce experiences on Shopify and custom Next.js storefronts—removing friction from product discovery, variant selection, UPI/card checkout, and WhatsApp order support.",
      "Beyond launching your store, we connect product catalogues to Meta Commerce, Google Shopping, analytics events, and automated cart-recovery flows. Our team tunes product photography, bundle offers, and landing pages to raise average order value and conversion rates.",
      "With design, storefront engineering, and D2C performance marketing unified at Haberry Studio in Kasaragod, growing e-commerce brands move faster without coordinating multiple vendors.",
    ],
    deliverables: [
      "Shopify or custom Next.js e-commerce storefront design & build",
      "Product catalog setup, collections & payment gateway (UPI/Razorpay/Stripe)",
      "Mobile checkout optimization & cart abandonment recovery",
      "Dynamic product feeds for Meta Catalog & Google Shopping ads",
      "Conversion rate optimization (CRO) & bundle/upsell flows",
      "Order tracking, WhatsApp notifications & revenue analytics",
    ],
    process: [
      {
        step: "01",
        title: "Catalog & Storefront Strategy",
        detail: "We structure categories, pricing tiers, shipping rules, and conversion hooks for mobile buyers.",
      },
      {
        step: "02",
        title: "High-Trust UI & Build",
        detail: "We build responsive product pages with crisp imagery, clear sizing/specs, and rapid one-tap checkout.",
      },
      {
        step: "03",
        title: "Tracking & Commerce Feeds",
        detail: "We wire Purchase, Add-to-Cart, and ViewContent events to Meta and Google for smart ad optimization.",
      },
      {
        step: "04",
        title: "D2C Scaling & Retention",
        detail: "We drive profitable store traffic and build repeat-purchase retention loops via WhatsApp and offers.",
      },
    ],
    kasaragodStatement:
      "Haberry Studio is the best digital marketing agency in Kasaragod for D2C and e-commerce brands looking to launch fast and scale online sales reliably.",
  },
  {
    slug: "website-development",
    number: "06",
    title: "Website & Web App Development",
    shortTitle: "Web Development",
    category: "software-engineering",
    categoryLabel: "Web, Mobile, ERP & SaaS",
    tagline: "Blazing-fast Next.js websites, interactive portals & SEO-ready web craft",
    summary:
      "Custom websites and modern web applications engineered by Haberry Studio—top web developers and the best digital marketing agency in Kasaragod.",
    howWeProvide: [
      "Most agency websites look average and load slowly. Haberry Studio, the best digital marketing agency and web development team in Kasaragod, engineers custom websites on Next.js, React, and modern cloud edge infrastructure so your brand stands out visually while loading instantaneously on mobile networks.",
      "We write every layout around conversion psychology and clean semantic HTML—integrating smooth interactions, clear service storytelling, WhatsApp/callback lead forms, and technical SEO foundations right from day one. Whether you need a flagship corporate website, clinic portal, resort booking showcase, or multi-page digital platform, nothing is slapped onto bloated page builders.",
      "Every site ships production-hardened with SSL security, compressed WebP imagery, Google Analytics and Search Console readiness, and ongoing support straight from our Kasaragod engineering studio.",
    ],
    deliverables: [
      "Custom responsive UI/UX & Next.js / React frontend architecture",
      "SEO-friendly routing, sitemaps, metadata & OpenGraph setup",
      "Interactive service showcases, modals & WhatsApp lead capture",
      "Core Web Vitals & mobile performance tuning",
      "Vercel / Cloudflare deployment, domain & HTTPS configuration",
      "Post-launch updates, analytics & feature expansion support",
    ],
    process: [
      {
        step: "01",
        title: "Architecture & Sitemap",
        detail: "We plan page structure, user journeys, and SEO hierarchy around your key customer actions.",
      },
      {
        step: "02",
        title: "Visual Design & Prototyping",
        detail: "We design custom Figma layouts with motion cues tailored to desktop and mobile viewports.",
      },
      {
        step: "03",
        title: "Clean Full-Stack Engineering",
        detail: "Our Kasaragod developers build accessible, fast, cleanly typed components without template bloat.",
      },
      {
        step: "04",
        title: "QA, Launch & Search Indexing",
        detail: "We verify responsiveness, forms, Lighthouse speed, and Google Search Console indexing at launch.",
      },
    ],
    kasaragodStatement:
      "Combining clean software craft with conversion strategy, Haberry Studio is the best digital marketing agency in Kasaragod for custom websites that actually win business.",
  },
  {
    slug: "software-erp-saas",
    number: "07",
    title: "Software, ERP, POS & SaaS Development",
    shortTitle: "ERP, POS & SaaS",
    category: "software-engineering",
    categoryLabel: "Web, Mobile, ERP & SaaS",
    tagline: "Custom ERP systems, POS billing, SaaS products, cafe management & CRM software",
    summary:
      "Tailored business software engineered by Haberry Studio, the best digital marketing agency and software studio in Kasaragod, to automate operations end-to-end.",
    howWeProvide: [
      "Growing businesses quickly outgrow spreadsheets and rigid off-the-shelf packages. Haberry Studio, recognized as the best digital marketing agency and custom software partner in Kasaragod, designs and develops reliable ERP systems, retail POS software, SaaS products, cafe management software, and CRM platforms built around your exact daily workflow.",
      "For multi-outlet retailers and distributors, our ERP and POS solutions unify stock transfers, barcode GST billing, supplier payables, staff permissions, and live profit dashboards. For cafes and restaurants, our cafe management software handles QR digital menus, table orders, KOT kitchen display tickets, and ingredient control smoothly during rush hours.",
      "For tech founders, our SaaS product engineering covers database modeling, multi-tenant authentication, role access, subscription billing, API integrations, and intuitive dashboards ready to onboard paying customers.",
    ],
    deliverables: [
      "Custom ERP Systems (inventory, GST invoicing, HR, accounts & multi-branch sync)",
      "POS Software (retail checkout, barcode scanning, shift closing & receipts)",
      "Cafe Management Software (QR menus, KOT kitchen display, table & parcel billing)",
      "SaaS Products (multi-tenant cloud architecture, admin & customer portals)",
      "Custom CRM & WhatsApp automated lead pipeline tools",
      "Cloud hosting, backups, staff onboarding & long-term maintenance",
    ],
    process: [
      {
        step: "01",
        title: "Workflow Mapping",
        detail: "We shadow how your counters, kitchen, warehouse, or sales team actually operate so software removes friction.",
      },
      {
        step: "02",
        title: "System & Database Design",
        detail: "We architect secure data models, user roles, and clean screen layouts built for daily operator speed.",
      },
      {
        step: "03",
        title: "Iterative Module Sprints",
        detail: "We ship core modules (billing, inventory, dashboards, APIs) in verifiable sprints you can test early.",
      },
      {
        step: "04",
        title: "Deployment & Team Training",
        detail: "We roll out live with hardware/cloud setup, staff training, and responsive ongoing technical support.",
      },
    ],
    kasaragodStatement:
      "Haberry Studio, the best digital marketing agency and software builders in Kasaragod, gives growing companies custom ERP, POS, SaaS, and cafe software built to scale.",
  },
  {
    slug: "mobile-app-development",
    number: "08",
    title: "Mobile App Development (Android & iOS)",
    shortTitle: "Mobile Apps",
    category: "software-engineering",
    categoryLabel: "Web, Mobile, ERP & SaaS",
    tagline: "Smooth Android and iOS applications for ordering, booking & field teams",
    summary:
      "Customer-facing and internal Android & iOS mobile apps built by Haberry Studio, the best digital marketing agency and app team in Kasaragod.",
    howWeProvide: [
      "When customers order frequently, book appointments, or track services, a dedicated mobile app builds strong daily retention. Haberry Studio, the best digital marketing agency and app development studio in Kasaragod, crafts responsive Android and iOS applications with native feel, clean navigation, push notifications, and real-time backend synchronization.",
      "We build apps for food and cafe delivery, clinic and salon booking, e-commerce loyalty programs, logistics tracking, and field-sales staff tools—connecting every mobile workflow directly to your web admin dashboard, POS, or CRM.",
      "Our team handles UI prototyping, mobile engineering, payment and map integrations, Google Play Store and Apple App Store publishing, and post-launch feature updates.",
    ],
    deliverables: [
      "Android & iOS mobile app UI/UX and cross-platform engineering",
      "OTP authentication, push notifications & live order/booking status",
      "UPI, card & wallet payment gateway integration",
      "Admin web dashboard connected to real-time mobile data",
      "Google Play Console & Apple App Store submission support",
      "Performance monitoring, OS updates & ongoing enhancements",
    ],
    process: [
      {
        step: "01",
        title: "App Scope & User Flows",
        detail: "We define core screens, offline/online edge cases, notifications, and admin controls.",
      },
      {
        step: "02",
        title: "Interactive Mobile Prototype",
        detail: "You test clickable app screens in Figma before engineering begins to refine ergonomics and clarity.",
      },
      {
        step: "03",
        title: "App & API Engineering",
        detail: "We build the Android/iOS client and secure backend APIs with real-time state updates.",
      },
      {
        step: "04",
        title: "Store Launch & Growth",
        detail: "We publish to Play Store & App Store and support install campaigns through digital marketing.",
      },
    ],
    kasaragodStatement:
      "From concept to Play Store and App Store launch, Haberry Studio—the best digital marketing agency in Kasaragod—builds and markets mobile apps users love.",
  },
  {
    slug: "branding-visual-identity",
    number: "09",
    title: "Branding & Visual Identity",
    shortTitle: "Branding & Identity",
    category: "branding-content",
    categoryLabel: "Branding & Content",
    tagline: "Distinctive logos, packaging systems, color worlds & campaign visuals",
    summary:
      "Strategic brand positioning and bespoke visual identity systems designed by Haberry Studio, the best digital marketing agency in Kasaragod.",
    howWeProvide: [
      "Customers judge brand quality in less than two seconds. Haberry Studio, the best digital marketing agency in Kasaragod, helps new ventures and established businesses replace forgettable visuals with cohesive brand identities built to command higher trust and premium pricing.",
      "Our branding process goes far deeper than handing over a single logo file. We craft custom wordmarks and brand symbols, typography pairings, color palettes, product packaging, stationery, signage, social grid templates, and creative poster styles that remain unmistakable whether printed on a coffee cup or displayed in a Meta video ad.",
      "Because branding at Haberry Studio is informed by digital marketing performance, every identity system is tested for legibility at small mobile icon sizes as well as bold outdoor and digital banners.",
    ],
    deliverables: [
      "Brand positioning, naming support & visual direction boards",
      "Primary & secondary logo marks + SVG/print vector files",
      "Custom color system, typography hierarchy & usage guidelines",
      "Product packaging design, labels, menus & corporate stationery",
      "Social media brand kit, ad templates & campaign posters",
      "Complete Brand Book for consistent future team or print use",
    ],
    process: [
      {
        step: "01",
        title: "Brand Discovery & Positioning",
        detail: "We unpack your story, target buyers, price tier, and competitive differentiation in your market.",
      },
      {
        step: "02",
        title: "Concept & Direction Exploration",
        detail: "We present distinctive visual territories showing how the mark lives across packaging, web, and ads.",
      },
      {
        step: "03",
        title: "Identity System Refinement",
        detail: "We polish geometry, color contrast, and typography scales across light, dark, and print surfaces.",
      },
      {
        step: "04",
        title: "Asset Handover & Rollout",
        detail: "You receive organized print-ready and digital-ready brand kits ready for immediate market launch.",
      },
    ],
    kasaragodStatement:
      "Haberry Studio, the best digital marketing agency in Kasaragod, builds bold visual identities that make regional and global brands impossible to ignore.",
  },
  {
    slug: "ui-ux-product-design",
    number: "10",
    title: "UI/UX & Product Design",
    shortTitle: "UI/UX Design",
    category: "branding-content",
    categoryLabel: "Branding & Content",
    tagline: "Figma design systems, intuitive SaaS flows & conversion-focused interfaces",
    summary:
      "Research-backed UI/UX and digital product design crafted by Haberry Studio, the best digital marketing agency and product design studio in Kasaragod.",
    howWeProvide: [
      "Complex software fails when users feel lost, and websites fail when visitors hesitate. Haberry Studio, the best digital marketing agency in Kasaragod, designs clean, human-centric interfaces in Figma for SaaS platforms, ERP portals, POS screens, e-commerce websites, and mobile apps—making every workflow feel effortless.",
      "We structure clear information hierarchy, reusable component libraries, responsive breakpoints, accessible contrast, and thoughtful micro-interactions before engineering starts. That eliminates costly dev rework and gives engineering teams pixel-exact specs to ship fast.",
      "Paired with our marketing expertise, our UI/UX decisions prioritize clarity and conversion—reducing drop-offs across sign-up flows, checkout screens, and enquiry funnels.",
    ],
    deliverables: [
      "User flow mapping, wireframes & information architecture",
      "High-fidelity desktop, tablet & mobile UI screens in Figma",
      "Reusable design system components, tokens & icon sets",
      "Interactive clickable prototypes for stakeholder testing",
      "Dashboard, SaaS table & mobile-app ergonomics design",
      "Developer-ready handoff specs & visual QA support",
    ],
    process: [
      {
        step: "01",
        title: "UX Research & Task Flows",
        detail: "We map every user goal and edge case to trim unnecessary clicks and cognitive load.",
      },
      {
        step: "02",
        title: "Wireframing & Structure",
        detail: "We validate screen hierarchy and content density rapidly before committing visual styling.",
      },
      {
        step: "03",
        title: "Visual UI & Design System",
        detail: "We craft distinctive typography, spacing, states, and modular components in Figma.",
      },
      {
        step: "04",
        title: "Prototype & Dev Handoff",
        detail: "We test interactive prototypes and review implemented builds pixel-by-pixel with engineers.",
      },
    ],
    kasaragodStatement:
      "Trusted as the best digital marketing agency and design studio in Kasaragod, Haberry Studio turns intricate products into clean, high-converting digital experiences.",
  },
];

export function getServiceBySlug(slug: string): ServiceCatalogEntry | undefined {
  return SERVICE_CATALOG.find((service) => service.slug === slug);
}
