import type { NextConfig } from "next";
import { site } from "./src/lib/site";

const canonicalHost = new URL(site.url).hostname;
const apexHost = canonicalHost.replace(/^www\./, "");

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  async redirects() {
    const destination = `${site.url}/:path*`;
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: apexHost }],
        destination,
        permanent: true,
      },
      {
        source: "/:path*",
        has: [
          { type: "host", value: canonicalHost },
          { type: "header", key: "x-forwarded-proto", value: "http" },
        ],
        destination,
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: canonicalHost }],
        headers: [{ key: "Strict-Transport-Security", value: "max-age=31536000" }],
      },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
