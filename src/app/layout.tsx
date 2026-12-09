import type { Metadata, Viewport } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { site } from "@/content/site";
import { absoluteUrl } from "@/lib/site-url";
import { JsonLd } from "@/components/ui/JsonLd";
import { organizationSchema, websiteSchema, trimDescription } from "@/lib/seo";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-fraunces",
});

export const metadata: Metadata = {
  metadataBase: new URL(absoluteUrl("/")),
  title: {
    // Kept under ~65 characters so a search result shows the whole line.
    default: "BBVF — children, elders and disability support in Nairobi",
    template: `%s — ${site.shortName}`,
  },
  description: trimDescription(site.description),
  applicationName: site.name,
  authors: [{ name: site.name }],
  creator: site.name,
  publisher: site.name,
  category: "nonprofit",
  formatDetection: { telephone: false, address: false, email: false },
  alternates: { canonical: absoluteUrl("/") },
  robots: site.status === "live"
    ? { index: true, follow: true }
    : { index: false, follow: false },
  openGraph: {
    type: "website",
    locale: "en_KE",
    url: absoluteUrl("/"),
    siteName: site.name,
    title: "BBVF — children, elders and disability support in Nairobi",
    description: trimDescription(site.description),
    images: [{ url: "/og-brand.jpg", width: 1200, height: 630, alt: site.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: "BBVF — children, elders and disability support in Nairobi",
    description: trimDescription(site.description),
    images: ["/og-brand.jpg"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  // Keep content clear of the notch and home indicator on modern phones.
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f6f1e6" },
    { media: "(prefers-color-scheme: dark)", color: "#0c1a15" },
  ],
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-KE" className={`${inter.variable} ${fraunces.variable}`}>
      <body>
        <a href="#main" className="skip-link">
          Skip to main content
        </a>
        <SiteHeader />
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <SiteFooter />
        <JsonLd data={[organizationSchema(), websiteSchema()]} />
      </body>
    </html>
  );
}
