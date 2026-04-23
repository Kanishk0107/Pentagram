// FILE: src/app/layout.tsx
// Root layout — font loading, global metadata, body structure.
// Wraps all pages with Navbar, Footer, WhatsApp CTA, and ScrollToTop.

import type { Metadata, Viewport } from "next";
import { cormorant, dmSans } from "./fonts";
import { SITE } from "@/lib/constants";
import { Navbar, Footer, WhatsAppButton, ScrollToTop } from "@/components/layout";
import "./globals.css";

/* ——— Global Metadata ——— */
export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} — ${SITE.tagline}`,
    template: `%s | ${SITE.name}`,
  },
  description: SITE.description,
  keywords: [
    "interior designer Gurgaon",
    "luxury interiors Gurgaon",
    "home interiors Gurgaon",
    "commercial interiors Gurgaon",
    "modular kitchen Gurgaon",
    "turnkey interior execution Gurgaon",
    "Pentagram interiors",
    "AI interior design",
    "DesignOS",
    "Delhi NCR interiors",
  ],
  authors: [{ name: SITE.name, url: SITE.url }],
  creator: SITE.name,
  publisher: SITE.name,
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE.url,
    siteName: SITE.name,
    title: `${SITE.name} — ${SITE.tagline}`,
    description: SITE.description,
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: `${SITE.name} — Luxury Interior Design Studio`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE.name} — ${SITE.tagline}`,
    description: SITE.description,
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export const viewport: Viewport = {
  themeColor: "#C41E5B",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

/* ——— Root Layout Component ——— */
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${dmSans.variable}`}
      suppressHydrationWarning
    >
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/icon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.webmanifest" />
      </head>
      <body className="min-h-screen bg-background font-body antialiased">
        <Navbar />
        <div className="pt-20">{children}</div>
        <Footer />
        <WhatsAppButton />
        <ScrollToTop />
      </body>
    </html>
  );
}
