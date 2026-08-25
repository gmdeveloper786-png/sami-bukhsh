import { ArrowUpRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/ButtonLink";

type CTASectionProps = {
  eyebrow?: string;
  title?: string;
  text?: string;
};

export function CTASection({
  eyebrow = "Start a conversation",
  title = "Looking for a coach, trainer, or speaker?",
  text = "Share the outcome you are working towards. Sami will respond with a practical next step.",
}: CTASectionProps) {
  return (
    <section className="cta-section">
      <div className="container cta-section__inner">
        <div>
          <p className="eyebrow">{eyebrow}</p>
          <h2>{title}</h2>
        </div>
        <div>
          <p>{text}</p>
          <ButtonLink href="/contact" variant="light">Get in touch <ArrowUpRight aria-hidden="true" /></ButtonLink>
        </div>
      </div>
    </section>
  );
}
