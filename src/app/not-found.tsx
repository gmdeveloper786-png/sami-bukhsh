import { ArrowLeft, Mail } from "lucide-react";
import { ButtonLink } from "@/components/ui/ButtonLink";

export default function NotFound() {
  return (
    <section className="not-found">
      <div className="container not-found__inner">
        <p className="not-found__number" aria-hidden="true">404</p>
        <p className="eyebrow">Page not found</p>
        <h1>This page is not part of the portfolio.</h1>
        <p>The address may have changed, or the page may no longer be available.</p>
        <div className="button-row">
          <ButtonLink href="/"><ArrowLeft aria-hidden="true" /> Back home</ButtonLink>
          <ButtonLink href="/contact" variant="secondary"><Mail aria-hidden="true" /> Contact Sami</ButtonLink>
        </div>
      </div>
    </section>
  );
}
