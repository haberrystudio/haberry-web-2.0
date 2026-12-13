import type { Metadata } from "next";
import { SmoothScroll } from "@/components/SmoothScroll";
import { ViewportReveal } from "@/components/ViewportReveal";
import { site } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: "%s | Haberry Studio" },
  description: site.description,
  applicationName: site.name,
  keywords: [
    "Best digital marketing agency in Kasaragod",
    "Digital marketing agency in Kasaragod",
    "Haberry Studio",
    "SEO Kasaragod",
    "Web design Kasaragod",
    "Branding agency Kerala",
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        <SmoothScroll />
        {children}
        <ViewportReveal />
      </body>
    </html>
  );
}
