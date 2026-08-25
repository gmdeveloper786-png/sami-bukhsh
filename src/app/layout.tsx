import type { Metadata } from "next";
import { Manrope, Source_Serif_4 } from "next/font/google";
import { BackToTop } from "@/components/layout/BackToTop";
import { Analytics } from "@/components/layout/Analytics";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { site } from "@/content/site";
import "./globals.css";

const manrope = Manrope({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const sourceSerif = Source_Serif_4({ subsets: ["latin"], variable: "--font-serif", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} | Life Coach, English Educator, Trainer & Speaker`, template: `%s | ${site.name}` },
  description: site.description,
  applicationName: `${site.name} Portfolio`,
  icons: {
    icon: [{ url: "/images/brand/favicon.png", type: "image/png" }],
    shortcut: "/images/brand/favicon.png",
  },
  authors: [{ name: site.name }],
  creator: site.name,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    url: site.url,
    image: `${site.url}/images/sami/sami-hero.webp`,
    jobTitle: "Life Coach, English Language Educator, Trainer, and Public Speaker",
    email: `mailto:${site.contact.email}`,
    telephone: site.contact.phoneDisplay,
    address: { "@type": "PostalAddress", addressLocality: "Karachi", addressCountry: "PK" },
    sameAs: site.social.map((profileLink) => profileLink.href),
  };

  return (
    <html lang="en" className={`${manrope.variable} ${sourceSerif.variable}`}>
      <body suppressHydrationWarning>
        <a className="skip-link" href="#main-content">Skip to content</a>
        <Header />
        <main id="main-content">{children}</main>
        <Footer />
        <BackToTop />
        <Analytics />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema).replace(/</g, "\\u003c") }} />
      </body>
    </html>
  );
}
