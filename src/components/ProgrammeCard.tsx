import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import type { Programme } from "@/content/programmes";
import { programmeStatusLabels } from "@/content/programmes";

export function ProgrammeCard({ programme, index }: { programme: Programme; index: number }) {
  return (
    <article className="programme-card">
      <div className="programme-card__meta">
        <span>{programmeStatusLabels[programme.status]}</span>
        <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
      </div>
      <h3>{programme.title}</h3>
      <p>{programme.shortDescription}</p>
      <ul aria-label={`${programme.title} topics`}>
        {programme.topics.slice(0, 3).map((topic) => <li key={topic}>{topic}</li>)}
      </ul>
      <Link href={`/programmes#${programme.slug}`}>View programme <ArrowUpRight aria-hidden="true" /></Link>
    </article>
  );
}
