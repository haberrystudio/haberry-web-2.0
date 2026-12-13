import type { Metadata } from "next";
import Script from "next/script";
import { ConsultModalProvider } from "@/components/ConsultModalContext";
import { MobileBottomBar } from "@/components/MobileBottomBar";
import { SmoothScroll } from "@/components/SmoothScroll";
import { ViewportReveal } from "@/components/ViewportReveal";
import { site } from "@/lib/site";
import "./globals.css";

const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID || "";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: "%s | Haberry Studio" },
  description: site.description,
  applicationName: site.name,
  verification: {
    google: "LJIcy4i4my0btCRb9Vz3_g4YIXGH-iX58L71aFhAKgM",
  },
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
        <ConsultModalProvider>
          <SmoothScroll />
          {children}
          <ViewportReveal />
          <MobileBottomBar />
        </ConsultModalProvider>
        {GTM_ID && (
          <Script id="google-tag-manager" strategy="lazyOnload">
            {`
              window.dataLayer = window.dataLayer || [];
              window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
              const tag = document.createElement('script');
              tag.async = true;
              tag.src = ${JSON.stringify(`https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(GTM_ID)}`)};
              document.head.appendChild(tag);
            `}
          </Script>
        )}
      </body>
    </html>
  );
}
