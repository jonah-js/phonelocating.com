import type { Metadata, Viewport } from "next";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { SITE_NAME, SITE_URL, createPageMetadata } from "@/lib/seo";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#2563eb",
};

export const metadata: Metadata = {
  ...createPageMetadata({
    title: "Phone Number Lookup Demo",
    description:
      "Explore an illustrative phone-number lookup with sample format, carrier, line-type, and regional fields. Demo results do not verify carrier data or locate a device.",
    path: "/",
  }),
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Phone Number Lookup Demo",
    template: "%s | PhoneLocating",
  },
  openGraph: {
    title: "Phone Number Lookup Demo",
    description:
      "Explore sample phone-number format, carrier, line-type, and regional fields. Demo results do not verify carrier data or locate a device.",
    type: "website",
    url: "/",
    siteName: SITE_NAME,
  },
  twitter: {
    card: "summary_large_image",
    title: "Phone Number Lookup Demo",
    description:
      "Explore sample phone-number format, carrier, line-type, and regional fields. Demo results do not verify carrier data or locate a device.",
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    apple: [
      { url: "/apple-icon.png", sizes: "180x180", type: "image/png" },
      { url: "/apple-icon.svg", type: "image/svg+xml" },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
      logo: `${SITE_URL}/icon.svg`,
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: SITE_NAME,
      url: SITE_URL,
      inLanguage: "en",
    },
  ];

  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body className="bg-grid min-h-screen flex flex-col justify-between antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
