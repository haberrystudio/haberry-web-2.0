import type { MetadataRoute } from "next";
import { SERVICE_CATALOG } from "@/content/services";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const serviceEntries = SERVICE_CATALOG.map((service) => ({
    url: `${site.url}/services/${service.slug}`,
  }));

  return [
    { url: `${site.url}/` },
    { url: `${site.url}/services` },
    ...serviceEntries,
    { url: `${site.url}/tools` },
    { url: `${site.url}/clients` },
    { url: `${site.url}/testimonials` },
    { url: `${site.url}/contact` },
  ];
}
