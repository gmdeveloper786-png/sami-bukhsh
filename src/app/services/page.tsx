import { ArrowUpRight, Check, CircleDot, MoveRight } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CTASection } from "@/components/CTASection";
import { PageHero } from "@/components/ui/PageHero";
import { services } from "@/content/services";
import { pageMetadata } from "@/content/site";

export const metadata: Metadata = pageMetadata("Services", "Explore life coaching, professional training, public speaking, English communication, curriculum development, and mentorship services.", "/services");

export default function ServicesPage() {
  return (
    <>
      <PageHero eyebrow="Services" index="02" title="Development work grounded in clarity and practice." description="Support for individuals, teams, institutions, and educators—shaped to the audience, the challenge, and the outcome that matters." />
      <section className="section services-directory">
        <div className="container">
          <nav className="service-jump" aria-label="Jump to a service">
            {services.map((service, index) => <Link key={service.slug} href={`#${service.slug}`}><span>0{index + 1}</span>{service.title}</Link>)}
          </nav>
          <div className="service-details">
            {services.map((service, index) => (
              <article id={service.slug} key={service.slug} className="service-detail">
                <div className="service-detail__intro">
                  <span className="service-detail__index" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                  <p className="eyebrow">Service</p>
                  <h2>{service.title}</h2>
                  <p className="lead">{service.shortDescription}</p>
                  <Link className="text-link" href="/contact">Enquire about this service <ArrowUpRight aria-hidden="true" /></Link>
                  <div className="service-detail__media">
                    <Image src={service.image.src} alt={service.image.alt} width={service.image.width} height={service.image.height} sizes="(max-width: 850px) 100vw, 38vw" style={{ objectPosition: service.image.position }} />
                    <span>Work in practice</span>
                  </div>
                </div>
                <div className="service-detail__body">
                  <div><h3><CircleDot aria-hidden="true" /> Who it is for</h3><p>{service.audience}</p></div>
                  <div><h3><MoveRight aria-hidden="true" /> Problems addressed</h3><ul>{service.problems.map((item) => <li key={item}>{item}</li>)}</ul></div>
                  <div><h3><Check aria-hidden="true" /> Useful outcomes</h3><ul>{service.outcomes.map((item) => <li key={item}>{item}</li>)}</ul></div>
                  <div><h3><ArrowUpRight aria-hidden="true" /> Delivery possibilities</h3><ul className="tag-list">{service.delivery.map((item) => <li key={item}>{item}</li>)}</ul></div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <CTASection title="Not sure which format fits your goal?" text="Describe the audience, challenge, and setting. Sami can help identify the most useful starting point." />
    </>
  );
}
