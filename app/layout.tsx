import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { NavBar } from "@/components/layouts/NavBar";
import { Footer } from "@/components/layouts/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const SITE_DESCRIPTION =
  "Switchiify designs and builds custom software, embedded systems and interactive worlds — including HIST, the first game from Gemingar.";

export const viewport: Viewport = {
  themeColor: "#000000",
  colorScheme: "dark",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://www.switchiify.com"),

  title: {
    default: "Switchiify — Systems, software and worlds",
    template: "%s | Switchiify",
  },

  description: SITE_DESCRIPTION,
  keywords: [
    "Switchiify",
    "custom software",
    "embedded systems",
    "Gemingar",
    "HIST",
    "OpenSpace",
    "Neuro AI",
    "Spandbox",
  ],
  authors: [{ name: "Switchiify Platforms Inc.", url: "https://www.switchiify.com" }],
  creator: "Switchiify",
  publisher: "Switchiify",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },

  openGraph: {
    type: "website",
    url: "https://www.switchiify.com",
    title: "Switchiify",
    description: SITE_DESCRIPTION,
    siteName: "Switchiify",
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "Switchiify",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Switchiify",
    description: SITE_DESCRIPTION,
    images: ["/twitter-image.png"],
    creator: "@switchiify",
  },

  icons: {
    icon: "/icon.png",
    apple: "/apple-icon.png",
  },

  manifest: "/manifest.webmanifest",
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Switchiify",
  legalName: "Switchiify Platforms Inc.",
  url: "https://www.switchiify.com",
  logo: "https://www.switchiify.com/icon.png",
  description: SITE_DESCRIPTION,
  sameAs: ["https://spandbox.com"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-black text-white`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <NavBar />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
