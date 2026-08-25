import { Award, GraduationCap } from "lucide-react";
import type { Metadata } from "next";
import { CertificateGallery } from "@/components/CertificateGallery";
import { CTASection } from "@/components/CTASection";
import { ExperienceTimeline } from "@/components/ExperienceTimeline";
import { GalleryGrid } from "@/components/GalleryGrid";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { certifications } from "@/content/certifications";
import { achievements, education, professionalLearning } from "@/content/experience";
import { recognitions } from "@/content/recognitions";
import { pageMetadata } from "@/content/site";

export const metadata: Metadata = pageMetadata("Credentials", "Review Sami Bukhsh’s professional experience, education, achievements, and certificate evidence.", "/credentials");

export default function CredentialsPage() {
  return (
    <>
      <PageHero eyebrow="Credentials" index="04" title="A practice supported by learning, leadership, and evidence." description="Professional roles, academic study, and selected certificates from the supplied portfolio—presented with source-accurate titles and issuers." />

      <section className="section credentials-experience">
        <div className="container">
          <SectionHeader eyebrow="Professional experience" title="Leadership, language, and learning in practice." description="Current role titles follow the updated Facebook profile supplied by the client; available start dates come from the professional portfolio." />
          <ExperienceTimeline detailed />
        </div>
      </section>

      <section className="section section--soft credential-foundations">
        <div className="container credential-foundations__grid">
          <div>
            <div className="foundation-heading"><GraduationCap aria-hidden="true" /><div><p className="eyebrow">Education</p><h2>Academic foundation</h2></div></div>
            <div className="foundation-list">
              {education.map((item) => <article key={item.qualification}><h3>{item.qualification}</h3><p>{item.institution}</p>{item.note ? <span>{item.note}</span> : null}</article>)}
            </div>
          </div>
          <div>
            <div className="foundation-heading"><Award aria-hidden="true" /><div><p className="eyebrow">Achievements</p><h2>Selected recognition</h2></div></div>
            <div className="foundation-list">
              {achievements.map((item) => <article key={item.title}><h3>{item.title}</h3><p>{item.detail}</p></article>)}
            </div>
          </div>
        </div>
      </section>

      <section className="section professional-learning">
        <div className="container professional-learning__grid">
          <div>
            <SectionHeader eyebrow="Professional learning" title="Communication, language, and trainer development." description="Current profile information combined with matching evidence from the supplied professional portfolio." />
          </div>
          <div className="professional-learning__list">
            {professionalLearning.map((item, index) => (
              <article key={`${item.qualification}-${item.institution}`}>
                <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                <div><h3>{item.qualification}</h3><p>{item.institution}</p></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section certificate-section">
        <div className="container">
          <SectionHeader eyebrow="Certificate evidence" title="Continued professional learning." description="Open any credential for a larger view. Where issuer wording is sensitive, the site follows what is visibly printed on the supplied certificate." />
          <CertificateGallery items={certifications} />
        </div>
      </section>

      <section className="section section--navy recognition-showcase">
        <div className="container">
          <div className="recognition-showcase__intro">
            <SectionHeader eyebrow="Awards & recognition" title="The moments behind the credentials." description="Trophies, plaques, and real recognition moments reflecting contribution across training, speaking, coaching, and educational leadership." inverse />
            <div className="recognition-showcase__count"><strong>{recognitions.length}</strong><span>Selected moments</span></div>
          </div>
          <GalleryGrid items={recognitions} preview />
        </div>
      </section>
      <CTASection title="Looking for relevant experience for your brief?" text="Share your audience and format. Sami can respond with the most relevant background and programme options." />
    </>
  );
}
