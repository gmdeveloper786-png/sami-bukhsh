import { ArrowRight, Award, BookOpenText, GraduationCap, Mic2 } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CTASection } from "@/components/CTASection";
import { ExperienceTimeline } from "@/components/ExperienceTimeline";
import { GalleryGrid } from "@/components/GalleryGrid";
import { ProgrammeCard } from "@/components/ProgrammeCard";
import { ServiceCard } from "@/components/ServiceCard";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { certifications } from "@/content/certifications";
import { gallery } from "@/content/gallery";
import { profile } from "@/content/profile";
import { programmes } from "@/content/programmes";
import { services } from "@/content/services";
import { pageMetadata, site } from "@/content/site";

export const metadata: Metadata = pageMetadata(
  "Life Coach, English Educator, Trainer & Speaker",
  "Sami Bukhsh helps people communicate clearly, grow with purpose, and lead with confidence through coaching, training, speaking, and education.",
  "/",
);

const credibility = [
  { icon: GraduationCap, label: "Life Coaching", note: "Purposeful, goal-focused development" },
  { icon: Award, label: "Training & Development", note: "Practical learning for people and teams" },
  { icon: Mic2, label: "Public Speaking", note: "Clear ideas, confident delivery" },
  { icon: BookOpenText, label: "English & Communication", note: "Language, writing, and presentation" },
];

export default function HomePage() {
  return (
    <>
      <section className="home-hero">
        <div className="container home-hero__grid">
          <div className="home-hero__content">
            <p className="eyebrow">{site.positioning}</p>
            <h1>Communicate with clarity. <em>Grow with purpose.</em> Lead with confidence.</h1>
            <p className="home-hero__lead">Coaching, training, speaking, and educational work grounded in clear thinking, practical development, and meaningful human connection.</p>
            <div className="button-row">
              <ButtonLink href="/services">Explore my work <ArrowRight aria-hidden="true" /></ButtonLink>
              <ButtonLink href="/contact" variant="secondary">Get in touch</ButtonLink>
            </div>
            <div className="home-hero__signature">
              <span aria-hidden="true" />
              <p>Educator at heart.<br />Communicator by practice.</p>
            </div>
          </div>
          <div className="home-hero__portrait">
            <span className="portrait-label">Karachi<br />Pakistan</span>
            <div className="portrait-frame">
              <Image src="/images/sami/sami-hero.webp" alt="Sami Bukhsh in a navy suit" fill priority sizes="(max-width: 850px) 88vw, 38vw" />
            </div>
            <span className="portrait-caption">Coach · Educator · Speaker</span>
          </div>
        </div>
        <div className="hero-rule" aria-hidden="true"><span /></div>
      </section>

      <section className="credibility-strip" aria-label="Areas of practice">
        <div className="container credibility-grid">
          {credibility.map(({ icon: Icon, label, note }) => (
            <div key={label}>
              <Icon aria-hidden="true" />
              <span><strong>{label}</strong><small>{note}</small></span>
            </div>
          ))}
        </div>
      </section>

      <section className="section about-preview">
        <div className="container about-preview__grid">
          <div className="about-preview__index" aria-hidden="true">01</div>
          <div>
            <p className="eyebrow">About Sami</p>
            <h2>Where language, learning, and leadership meet.</h2>
          </div>
          <div>
            <p className="lead">{profile.intro}</p>
            <p>{profile.biography[0]}</p>
            <Link className="text-link" href="/about">More about Sami <ArrowRight aria-hidden="true" /></Link>
          </div>
        </div>
      </section>

      <section className="section section--soft services-preview">
        <div className="container">
          <SectionHeader eyebrow="Areas of practice" title="Work designed around people, ideas, and progress." description="Six connected disciplines—each delivered with an educator’s attention to structure and a coach’s attention to the individual." />
          <div className="service-grid">
            {services.map((service, index) => <ServiceCard key={service.slug} service={service} index={index} />)}
          </div>
          <div className="section-link"><ButtonLink href="/services" variant="secondary">Explore all services <ArrowRight aria-hidden="true" /></ButtonLink></div>
        </div>
      </section>

      <section className="section experience-preview">
        <div className="container">
          <SectionHeader eyebrow="Professional experience" title="Learning leadership in practice." description="Recent roles from the supplied professional portfolio." />
          <ExperienceTimeline />
          <div className="section-link"><ButtonLink href="/credentials" variant="text">View experience and credentials <ArrowRight aria-hidden="true" /></ButtonLink></div>
        </div>
      </section>

      <section className="section programmes-preview">
        <div className="container">
          <SectionHeader eyebrow="Selected programmes" title="Practical programmes for clearer communication and better learning." description="Historical programme formats are shown without outdated dates, prices, or enrolment claims." inverse />
          <div className="programme-grid">
            {programmes.filter((item) => item.featured).map((programme, index) => <ProgrammeCard key={programme.slug} programme={programme} index={index} />)}
          </div>
          <div className="section-link"><ButtonLink href="/programmes" variant="light">View all programmes <ArrowRight aria-hidden="true" /></ButtonLink></div>
        </div>
      </section>

      <section className="section credentials-preview">
        <div className="container credentials-preview__grid">
          <div>
            <SectionHeader eyebrow="Credentials" title="Evidence of continued learning." description="Selected certificate evidence from coaching, trainer development, English language, and communication studies." />
            <ButtonLink href="/credentials" variant="secondary">View credentials <ArrowRight aria-hidden="true" /></ButtonLink>
          </div>
          <div className="credential-stack">
            {certifications.slice(0, 3).map((item, index) => (
              <article key={item.image} style={{ "--stack-index": index } as React.CSSProperties}>
                <Image src={item.image} alt={`${item.title} certificate`} width={item.width} height={item.height} sizes="(max-width: 700px) 70vw, 24vw" />
                <span>{item.title}<small>{item.issuer}</small></span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section gallery-preview">
        <div className="container">
          <div className="gallery-preview__intro">
            <SectionHeader eyebrow="In the room" title="Real rooms. Real audiences. Real progress." description="Selected moments from classrooms, workshops, speaking sessions, judging panels, and professional recognition." inverse />
            <div className="gallery-preview__aside">
              <span>Selected field notes</span>
              <p>Training · Speaking · Facilitation · Recognition</p>
            </div>
          </div>
          <GalleryGrid items={gallery} preview />
          <div className="section-link"><ButtonLink href="/gallery" variant="light">Explore the full gallery <ArrowRight aria-hidden="true" /></ButtonLink></div>
        </div>
      </section>
      <CTASection />
    </>
  );
}
