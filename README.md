This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Production SEO

The canonical origin is `https://www.haberrystudio.com` in `src/lib/site.ts`. The homepage is the single entry in the sitemap. Homepage sections use lowercase, hyphenated anchors that are linked from the page.

- Point both domain variants to the production host and provision certificates for both. Enable HTTP-to-HTTPS redirects at the hosting edge and make sure the proxy replaces the `X-Forwarded-Proto` header with the actual incoming protocol. The app redirects apex requests to the canonical HTTPS host and sends HSTS on the canonical host.
- Verify the domain in Google Search Console, submit `https://www.haberrystudio.com/sitemap.xml`, and inspect the homepage URL for indexability and canonical selection. Submit the same sitemap to Bing Webmaster Tools if used.
- After deployment, check the homepage with PageSpeed Insights and the Google Rich Results Test. Track mobile LCP, INP, and CLS in Search Console as field data becomes available. Review indexing, broken URLs, and organic inquiries monthly.

## Backlink strategy

1. Build a consistent Kasaragod business profile across Google Business Profile and relevant Kerala business directories. Use the same brand name, phone, and canonical URL.
2. Ask clients such as OHRA, Aarya Eye Care, and Allen Wellness Care for permission to publish joint case studies. Document the brief, work delivered, and verified results. Share the case study link for voluntary inclusion on a relevant client page.
3. Publish original resources that Kerala businesses can cite, such as a local SEO checklist or a guide to launching a D2C store. Share them with local entrepreneur groups, trade associations, event organizers, and editors when the resource fits their audience.
4. Track each outreach target, live referring page, destination, and resulting inquiries. Prioritize relevant editorial mentions. Avoid paid ranking links, automated submissions, and link exchanges.
