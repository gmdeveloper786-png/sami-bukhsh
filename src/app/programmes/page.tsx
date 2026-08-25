import { ArrowUpRight, Clock3, Shapes, UsersRound } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { CTASection } from "@/components/CTASection";
import { PageHero } from "@/components/ui/PageHero";
import { programmes, programmeStatusLabels } from "@/content/programmes";
import { pageMetadata } from "@/content/site";

export const metadata: Metadata = pageMetadata("Programmes", "Explore Sami Bukhsh’s public speaking, trainer development, teacher training, English language, and storytelling programme formats.", "/programmes");

export default function ProgrammesPage() {
  return (
    <>
      <PageHero eyebrow="Programmes" index="03" title="Learning experiences built around practical capability." description="A catalogue of programme formats evidenced in the supplied portfolio. Current schedules, duration, and availability require confirmation." />
      <section className="programme-notice">
        <div className="container"><Clock3 aria-hidden="true" /><p><strong>Programme details are intentionally neutral.</strong> Historical prices, batch dates, and enrolment claims have not been carried forward.</p></div>
      </section>
      <section className="section programme-directory">
        <div className="container">
          {programmes.map((programme, index) => (
            <article id={programme.slug} key={programme.slug} className="programme-detail">
              <div className="programme-detail__number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</div>
              <div className="programme-detail__main">
                <span className={`status status--${programme.status}`}>{programmeStatusLabels[programme.status]}</span>
                <h2>{programme.title}</h2>
                <p className="lead">{programme.shortDescription}</p>
                {programme.description ? <p>{programme.description}</p> : null}
                <Link className="text-link" href="/contact">Ask about this programme <ArrowUpRight aria-hidden="true" /></Link>
              </div>
              <div className="programme-detail__meta">
                <div><h3><Shapes aria-hidden="true" /> Topics</h3><ul>{programme.topics.map((topic) => <li key={topic}>{topic}</li>)}</ul></div>
                {programme.audience?.length ? <div><h3><UsersRound aria-hidden="true" /> Potential audience</h3><ul>{programme.audience.map((audience) => <li key={audience}>{audience}</li>)}</ul></div> : null}
              </div>
            </article>
          ))}
        </div>
      </section>
      <CTASection title="Need a programme shaped for your audience?" text="Share the group, context, and capability you want to develop. Format and availability can be confirmed directly." />
    </>
  );
}
