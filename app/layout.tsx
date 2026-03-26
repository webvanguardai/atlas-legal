import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import Script from "next/script";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Atlas Legal Group — DIFC Law Firm Dubai | Corporate & Real Estate Legal Counsel",
  description:
    "DIFC-licensed legal counsel serving corporations, families, and investors across the Gulf. Expertise in corporate law, real estate, litigation, employment, family law, and IP.",
  keywords:
    "DIFC law firm, Dubai lawyer, corporate law Dubai, real estate lawyer Dubai, litigation Dubai, family law DIFC, intellectual property UAE, employment law Dubai",
  metadataBase: new URL("https://atlas-legal.vercel.app"),
  alternates: {
    canonical: "https://atlas-legal.vercel.app",
  },
  openGraph: {
    title: "Atlas Legal Group — DIFC Law Firm Dubai",
    description:
      "DIFC-licensed legal counsel serving corporations, families, and investors across the Gulf and beyond.",
    url: "https://atlas-legal.vercel.app",
    siteName: "Atlas Legal Group",
    locale: "en_AE",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Atlas Legal Group — DIFC Law Firm Dubai",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Atlas Legal Group — DIFC Law Firm Dubai",
    description:
      "DIFC-licensed legal counsel serving corporations, families, and investors across the Gulf and beyond.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/favicon.svg",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": ["LegalService", "LawFirm"],
  name: "Atlas Legal Group",
  description:
    "DIFC-licensed legal counsel serving corporations, families, and investors across the Gulf and beyond.",
  url: "https://atlas-legal.vercel.app",
  telephone: "+971-4-XXX-XXXX",
  email: "info@atlaslegalgroup.ae",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Gate Building, Level 15",
    addressLocality: "DIFC",
    addressRegion: "Dubai",
    addressCountry: "AE",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 25.2131,
    longitude: 55.2797,
  },
  areaServed: ["AE", "QA", "SA", "KW", "BH", "OM"],
  priceRange: "$$$",
  openingHours: "Mo-Fr 09:00-18:00",
  sameAs: [],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${inter.variable}`}>
      <head>
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-PLACEHOLDER"
          strategy="afterInteractive"
        />
        <Script id="gtag-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-PLACEHOLDER');
          `}
        </Script>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
