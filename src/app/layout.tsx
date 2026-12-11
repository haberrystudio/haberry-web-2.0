import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Haberry Studio",
  description:
    "Haberry Studio is an independent digital agency in Kerala for branding, web development, software and digital marketing.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
