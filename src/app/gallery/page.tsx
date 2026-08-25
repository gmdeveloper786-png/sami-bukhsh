import type { Metadata } from "next";
import { CTASection } from "@/components/CTASection";
import { GalleryGrid } from "@/components/GalleryGrid";
import { PageHero } from "@/components/ui/PageHero";
import { gallery } from "@/content/gallery";
import { pageMetadata } from "@/content/site";

export const metadata: Metadata = pageMetadata("Gallery", "Explore real photographs of Sami Bukhsh training, speaking, facilitating workshops, receiving recognition, and judging events.", "/gallery");

export default function GalleryPage() {
  return (
    <>
      <PageHero eyebrow="Gallery" index="05" title="The work, in real rooms with real people." description="A considered visual record of training, public speaking, facilitation, recognition, and judging across Sami’s professional practice." />
      <section className="section gallery-page">
        <div className="container">
          <GalleryGrid items={gallery} />
        </div>
      </section>
      <CTASection title="Planning a workshop, programme, or speaking engagement?" />
    </>
  );
}
