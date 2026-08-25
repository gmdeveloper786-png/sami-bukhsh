import type { Metadata } from "next";

const configuredUrl = process.env.NEXT_PUBLIC_SITE_URL;

export const site = {
  name: "Sami Bukhsh",
  shortName: "SB",
  positioning: "Life Coach • English Language Educator • Trainer • Public Speaker",
  description:
    "Sami Bukhsh is a life coach, English language educator, trainer, and public speaker helping people communicate with clarity, grow with purpose, and lead with confidence.",
  location: "Karachi, Pakistan",
  contact: {
    email: "samibukhshofficial@gmail.com",
    phoneDisplay: "+92 300 2134328",
    phoneHref: "+923002134328",
    whatsapp: "https://wa.me/923002134328",
  },
  url: configuredUrl || "http://localhost:3000",
  social: [
    { label: "Facebook", kind: "facebook", href: "https://www.facebook.com/Sami.bukhsh" },
    { label: "LinkedIn", kind: "linkedin", href: "https://pk.linkedin.com/in/samibukhsh" },
    { label: "YouTube", kind: "youtube", href: "https://www.youtube.com/@SamiBukhsh" },
  ] as { label: string; kind: "facebook" | "linkedin" | "youtube"; href: string }[],
} as const;

export function pageMetadata(
  title: string,
  description: string,
  path: string,
): Metadata {
  const canonical = path === "/" ? site.url : `${site.url}${path}`;
  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      type: "website",
      locale: "en_PK",
      url: canonical,
      siteName: site.name,
      title,
      description,
      images: [{ url: "/images/sami/sami-hero.webp", width: 960, height: 1400, alt: "Sami Bukhsh" }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/images/sami/sami-hero.webp"],
    },
  };
}
