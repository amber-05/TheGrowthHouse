import type { Metadata, Viewport } from "next";
import { Dancing_Script, Inter, Manrope } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import EditLayer from "@/components/EditLayer";
import JsonLd from "@/components/JsonLd";
import { SITE } from "@/config/site";
import "./globals.css";

const head = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });
const sans = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const script = Dancing_Script({ subsets: ["latin"], variable: "--font-script", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: `${SITE.name} — B2B growth, built together`, template: `%s — ${SITE.name}` },
  description: SITE.description,
  applicationName: SITE.name,
  authors: [{ name: SITE.name }],
  creator: SITE.name,
  category: "Business services",
  robots: { index: true, follow: true },
  icons: { icon: "/icon.svg" },
  openGraph: { type: "website", siteName: SITE.name, title: SITE.name, description: SITE.description, url: "/" },
  twitter: { card: "summary", title: SITE.name, description: SITE.description },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = { themeColor: "#FFFFFF" };

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE.name,
    url: SITE.url,
    description: SITE.description,
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE.name,
    url: SITE.url,
    description: SITE.description,
    publisher: { "@type": "Organization", name: SITE.name, url: SITE.url },
  },
];

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${head.variable} ${sans.variable} ${script.variable}`}>
      <body>
        <JsonLd data={jsonLd} />
        <a className="skip-link" href="#main">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <EditLayer />
      </body>
    </html>
  );
}
