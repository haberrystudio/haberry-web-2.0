import { SERVICES } from "@/content/services";
import { site } from "@/lib/site";

export function GET() {
  const homepage = `${site.url}/`;
  const serviceLinks = SERVICES.map(
    ({ id, title, subtitle }) => `- [${title}](${homepage}#service-${id}): ${subtitle}.`,
  );

  const content = [
    "# HABERRY",
    "",
    "> Digital and creative agency based in Kasaragod, Kerala, India.",
    "",
    "## Company",
    "",
    `- [Homepage](${homepage}): Agency information, frequently asked questions, and contact options.`,
    `- [Contact](${homepage}#contact): Project inquiries.`,
    `- [Email ${site.email}](mailto:${site.email}): Contact Haberry Studio by email.`,
    `- [Call ${site.phone}](tel:${site.phone}): Contact Haberry Studio by phone.`,
    "",
    "## Services",
    "",
    `- [Service directory](${homepage}#services): Explore our digital marketing, creative, and software services.`,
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
