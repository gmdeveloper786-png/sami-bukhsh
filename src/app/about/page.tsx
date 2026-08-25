import { ArrowRight, BookOpen, GraduationCap, PenTool, Route } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import { CTASection } from "@/components/CTASection";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { education } from "@/content/experience";
import { profile } from "@/content/profile";
import { pageMetadata } from "@/content/site";

export const metadata: Metadata = pageMetadata("About", "Learn about Sami Bukhsh’s professional journey across education, communication, coaching, training, and content development.", "/about");

export default function AboutPage() {
  return (
    <>
      <PageHero eyebrow="About" index="01" title="An educator’s foundation. A coach’s perspective." description="A professional journey shaped by language, learning, communication, and the belief that progress becomes possible when ideas are made clear." />

      <section className="section about-introduction">
        <div className="container about-introduction__grid">
          <div className="about-introduction__portrait">
            <Image src="/images/facebook-selected/professional-portrait.jpg" alt="Professional portrait of Sami Bukhsh" width={853} height={870} sizes="(max-width: 800px) 90vw, 36vw" priority />
            <span>Karachi · Pakistan</span>
          </div>
          <div>
            <p className="eyebrow">Introduction</p>
            <h2>Helping people find the words, frameworks, and confidence to move forward.</h2>
            {profile.biography.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            <ButtonLink href="/contact" variant="secondary">Start a conversation <ArrowRight aria-hidden="true" /></ButtonLink>
          </div>
        </div>
      </section>

      <section className="section section--navy journey-section">
        <div className="container">
          <SectionHeader eyebrow="Professional journey" title="One practice, developed through four connected disciplines." inverse />
          <div className="journey-grid">
            {profile.journey.map((item, index) => {
              const Icon = [GraduationCap, BookOpen, Route, PenTool][index];
              return <article key={item.label}><Icon aria-hidden="true" /><span>0{index + 1}</span><h3>{item.label}</h3><p>{item.text}</p></article>;
            })}
          </div>
        </div>
      </section>

      <section className="section mission-section">
        <div className="container mission-section__grid">
          <div><p className="eyebrow">Mission</p><span className="editorial-mark" aria-hidden="true">“</span></div>
          <blockquote>{profile.mission}</blockquote>
        </div>
      </section>

      <section className="section section--soft education-section">
        <div className="container education-section__grid">
          <div><SectionHeader eyebrow="Education" title="Academic depth behind practical work." /></div>
          <div className="education-list">
            {education.map((item, index) => <article key={item.qualification}><span>0{index + 1}</span><div><h3>{item.qualification}</h3><p>{item.institution}</p>{item.note ? <strong>{item.note}</strong> : null}</div></article>)}
          </div>
        </div>
      </section>

      <section className="section author-section">
        <div className="container author-section__grid">
          <div className="author-section__media"><Image src="/images/sami/sami-writing.webp" alt="Sami Bukhsh reading at a desk" width={2330} height={1730} sizes="(max-width: 900px) 100vw, 52vw" /></div>
          <div>
            <p className="eyebrow">Author & content development</p>
            <h2>Ideas made useful through careful writing and design.</h2>
            <p>{profile.authoring.summary}</p>
            <ul className="check-list">{profile.authoring.details.map((detail) => <li key={detail}>{detail}</li>)}</ul>
            <p className="content-note">The supplied portfolio does not include publication titles, covers, publishers, or dates. The layout is ready to add them when confirmed.</p>
          </div>
        </div>
      </section>
      <CTASection title="Bring clarity to the next conversation, classroom, or programme." />
    </>
  );
}
