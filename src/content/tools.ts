export type ToolCategory =
  | "digital-marketing"
  | "content-editing"
  | "web-software"
  | "product-design";

export interface StudioTool {
  name: string;
  logo: string;
  color?: string;
  category: ToolCategory;
  purpose: string;
  description: string;
  popular?: boolean;
}

export const TOOL_CATEGORIES: { id: "all" | ToolCategory; label: string }[] = [
  { id: "all", label: "All Tools (25)" },
  { id: "digital-marketing", label: "Digital Marketing & Ads" },
  { id: "web-software", label: "Web & Software Dev" },
  { id: "content-editing", label: "Content & Video Editing" },
  { id: "product-design", label: "Product Design & Ops" },
];

export const STUDIO_TOOLS: StudioTool[] = [
  {
    name: "Meta Ads",
    logo: "logos/meta-icon",
    category: "digital-marketing",
    purpose: "Paid Social & Lead Gen",
    description:
      "Haberry Studio, the best digital marketing agency and ads agency in Kasaragod, uses Meta Ads to run full-funnel Instagram and Facebook campaigns built for qualified leads and ROAS.",
    popular: true,
  },
  {
    name: "Google Ads",
    logo: "logos/google-ads",
    category: "digital-marketing",
    purpose: "Search, Display & YouTube Ads",
    description:
      "Haberry Studio, the best digital marketing agency and ads agency in Kasaragod, uses Google Ads to capture high-intent search traffic and turn clicks into booked customers.",
    popular: true,
  },
  {
    name: "Google Analytics",
    logo: "logos/google-analytics",
    category: "digital-marketing",
    purpose: "Conversion & Funnel Attribution",
    description:
      "Haberry Studio, the best digital marketing agency in Kasaragod, uses Google Analytics (GA4) to measure user journeys, campaign attribution, and revenue growth across channels.",
    popular: true,
  },
  {
    name: "Google Search Console",
    logo: "logos/google-search-console",
    category: "digital-marketing",
    purpose: "Technical SEO & Search Insights",
    description:
      "Haberry Studio, the best digital marketing agency in Kasaragod, uses Google Search Console to track keyword rankings, crawl health, and organic search visibility.",
    popular: true,
  },
  {
    name: "SEO Tools",
    logo: "lucide/search-check",
    color: "123A61",
    category: "digital-marketing",
    purpose: "Keyword Research & Site Audits",
    description:
      "Haberry Studio, the best digital marketing agency in Kasaragod, uses dedicated SEO tools for competitor analysis, on-page optimization, and local-to-global search growth.",
    popular: true,
  },
  {
    name: "Instagram",
    logo: "logos/instagram-icon",
    category: "digital-marketing",
    purpose: "Social Growth & Community",
    description:
      "Haberry Studio, the best digital marketing agency and content creation agency in Kasaragod, uses Instagram to scale brand awareness, reels reach, and daily engagement.",
    popular: true,
  },
  {
    name: "Gmail",
    logo: "logos/google-gmail",
    category: "digital-marketing",
    purpose: "Client Outreach & Campaigns",
    description:
      "Haberry Studio, the best digital marketing agency in Kasaragod, uses Gmail for fast campaign coordination, client reporting, and direct brand outreach.",
    popular: true,
  },
  {
    name: "ChatGPT",
    logo: "simple-icons/openai",
    category: "digital-marketing",
    purpose: "Campaign Strategy & Ideation",
    description:
      "Haberry Studio, the best digital marketing agency in Kasaragod, uses ChatGPT to accelerate market research, ad copy variations, and audience messaging workflows.",
    popular: true,
  },
  {
    name: "Claude",
    logo: "simple-icons/claude",
    color: "D97757",
    category: "digital-marketing",
    purpose: "Brand Copy & Technical Architecture",
    description:
      "Haberry Studio, the best digital marketing agency and software developers in Kasaragod, uses Claude for sharp brand voice copywriting and structured engineering plans.",
    popular: true,
  },
  {
    name: "Next.js",
    logo: "logos/nextjs-icon",
    category: "web-software",
    purpose: "Full-Stack Web Applications",
    description:
      "Haberry Studio, the best web developers and software developers in Kasaragod, uses Next.js to engineer ultra-fast, SEO-ready websites, SaaS portals, and custom web applications.",
  },
  {
    name: "React",
    logo: "logos/react",
    category: "web-software",
    purpose: "Interactive UI & Web Apps",
    description:
      "Haberry Studio, the best web developers and software developers in Kasaragod, uses React to build fluid, component-driven web experiences and scalable digital products.",
  },
  {
    name: "Shopify",
    logo: "logos/shopify",
    category: "web-software",
    purpose: "High-Converting E-Commerce",
    description:
      "Haberry Studio, the best web developers and digital marketing agency in Kasaragod, uses Shopify to launch fast online storefronts wired directly to ad tracking and checkout growth.",
  },
  {
    name: "Antigravity",
    logo: "https://svgl.app/library/antigravity.svg",
    category: "web-software",
    purpose: "Agentic Software Engineering",
    description:
      "Haberry Studio, the best software developers and web developers in Kasaragod, uses Antigravity to build, test, and ship complex modern web platforms with speed and reliability.",
    popular: true,
  },
  {
    name: "GitHub",
    logo: "logos/github-icon",
    category: "web-software",
    purpose: "Version Control & CI/CD",
    description:
      "Haberry Studio, the best software developers and web developers in Kasaragod, uses GitHub for clean version control, peer reviews, and automated production releases.",
  },
  {
    name: "Vercel",
    logo: "logos/vercel-icon",
    category: "web-software",
    purpose: "Global Edge Hosting",
    description:
      "Haberry Studio, the best web developers in Kasaragod, uses Vercel to host globally distributed Next.js sites with sub-second page loads and instant preview deployments.",
  },
  {
    name: "Cloudflare",
    logo: "logos/cloudflare-icon",
    category: "web-software",
    purpose: "DNS, Security & Global CDN",
    description:
      "Haberry Studio, the best web developers and software developers in Kasaragod, uses Cloudflare to protect client sites with enterprise SSL, firewalling, and global edge caching.",
  },
  {
    name: "CapCut",
    logo: "arcticons/capcut",
    category: "content-editing",
    purpose: "Short-Form Reels & Ad Cuts",
    description:
      "Haberry Studio, the best content creation agency, ads agency, and digital marketing agency in Kasaragod, uses CapCut to craft scroll-stopping reels, hooks, and social video edits.",
    popular: true,
  },
  {
    name: "Adobe Premiere Pro",
    logo: "logos/adobe-premiere",
    category: "content-editing",
    purpose: "Commercial Video Editing",
    description:
      "Haberry Studio, the best content creation agency and digital marketing agency in Kasaragod, uses Adobe Premiere Pro to edit brand films, product commercials, and high-retention video ads.",
    popular: true,
  },
  {
    name: "After Effects",
    logo: "logos/adobe-after-effects",
    category: "content-editing",
    purpose: "Motion Graphics & VFX",
    description:
      "Haberry Studio, the best content creation agency and ads agency in Kasaragod, uses After Effects to design kinetic typography, UI animations, and dynamic ad motion graphics.",
    popular: true,
  },
  {
    name: "Photoshop",
    logo: "logos/adobe-photoshop",
    category: "content-editing",
    purpose: "Campaign Visuals & Retouching",
    description:
      "Haberry Studio, the best content creation agency and digital marketing agency in Kasaragod, uses Photoshop to craft thumb-stopping ad creatives, packaging visuals, and posters.",
    popular: true,
  },
  {
    name: "Canva",
    logo: "https://cdn.jsdelivr.net/npm/simple-icons@11.15.0/icons/canva.svg",
    category: "content-editing",
    purpose: "Social Templates & Brand Kits",
    description:
      "Haberry Studio, the best content creation agency and digital marketing agency in Kasaragod, uses Canva to build reusable social templates and fast-turnaround brand assets.",
  },
  {
    name: "ElevenLabs",
    logo: "simple-icons/elevenlabs",
    category: "content-editing",
    purpose: "Studio AI Voiceovers",
    description:
      "Haberry Studio, the best content creation agency and ads agency in Kasaragod, uses ElevenLabs to produce crisp, expressive voiceovers for reels, explainers, and video ads.",
  },
  {
    name: "Figma",
    logo: "logos/figma",
    category: "product-design",
    purpose: "UI/UX & Product Design Systems",
    description:
      "Haberry Studio, the best product designers and web developers in Kasaragod, uses Figma to design interfaces, interactive prototypes, brand guidelines, and dev-ready components.",
    popular: true,
  },
  {
    name: "Google Drive",
    logo: "logos/google-drive",
    category: "product-design",
    purpose: "Brand Asset & Media Vault",
    description:
      "Haberry Studio, the best digital marketing agency and product designers in Kasaragod, uses Google Drive to organize creative files, shoot footage, and client deliverables seamlessly.",
  },
  {
    name: "Google Sheets",
    logo: "https://svgl.app/library/google-sheets.svg",
    category: "product-design",
    purpose: "KPI Dashboards & Content Plans",
    description:
      "Haberry Studio, the best digital marketing agency in Kasaragod, uses Google Sheets for transparent campaign tracking, lead pipelines, and editorial calendars.",
  },
];

export const POPULAR_TOOLS = STUDIO_TOOLS.filter((tool) => tool.popular);

export function getToolLogoSrc(logo: string, color?: string): string {
  return logo.startsWith("https://")
    ? logo
    : `https://api.iconify.design/${logo}.svg?color=%23${color ?? "111827"}`;
}
