import { SERVICE_CATALOG } from "@/content/services";
import { site } from "@/lib/site";

export function GET() {
  const homepage = `${site.url}/`;
  const serviceLinks = SERVICE_CATALOG.map(
    ({ slug, title, tagline }) => `- [${title}](${site.url}/services/${slug}): ${tagline}.`,
  );

  const content = [
    `# ${site.name}`,
    "",
    `> ${site.description}`,
    "",
    "## Company",
    "",
    `- [Homepage](${homepage}): Agency information, frequently asked questions, and contact options.`,
    `- [All Services](${site.url}/services): Complete guide to every service provided by Haberry Studio, the best digital marketing agency in Kasaragod.`,
    `- [Clients & Works](${site.url}/clients): 100+ happy customers and software/marketing work types.`,
    `- [Happy Customer Feedbacks](${site.url}/testimonials): 105+ client reviews across Kerala, India, Gulf, US, UK, Europe & Asia.`,
    `- [Tools We Use](${site.url}/tools): Complete 25-tool marketing, design, and engineering stack.`,
    `- [Contact](${site.url}/contact): WhatsApp, phone, email, Kasaragod office address, and project inquiries.`,
    `- [Email ${site.email}](mailto:${site.email}): Contact Haberry Studio by email.`,
    `- [Call ${site.phone}](tel:${site.phone}): Contact Haberry Studio by phone.`,
    "",
    "## Services",
    "",
    ...serviceLinks,
    "",
    "## Locations",
    "",
    `- [Kasaragod, Kerala, India](${homepage}#about-us): Haberry Studio's base and agency overview.`,
    "",
  ].join("\n");

  return new Response(content, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
