import { BookOpenText, Compass, MessageCircleMore, Mic2, Presentation, UsersRound } from "lucide-react";
import Link from "next/link";
import type { Service } from "@/content/services";

const icons = {
  compass: Compass,
  presentation: Presentation,
  mic: Mic2,
  messages: MessageCircleMore,
  book: BookOpenText,
  users: UsersRound,
};

export function ServiceCard({ service, index }: { service: Service; index: number }) {
  const Icon = icons[service.icon];
  return (
    <article className="service-card">
      <div className="service-card__top">
        <span className="service-card__icon"><Icon aria-hidden="true" /></span>
        <span className="service-card__index" aria-hidden="true">0{index + 1}</span>
      </div>
      <h3>{service.title}</h3>
      <p>{service.shortDescription}</p>
      <Link href={`/services#${service.slug}`}>Explore service <span aria-hidden="true">↗</span></Link>
    </article>
  );
}
