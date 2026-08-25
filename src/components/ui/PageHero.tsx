import Link from "next/link";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
  index: string;
};

export function PageHero({ eyebrow, title, description, index }: PageHeroProps) {
  return (
    <section className="page-hero">
      <div className="container page-hero__inner">
        <div>
          <nav aria-label="Breadcrumb" className="breadcrumbs">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{eyebrow}</span>
          </nav>
          <p className="eyebrow">{eyebrow}</p>
          <h1>{title}</h1>
        </div>
        <div className="page-hero__aside">
          <span className="page-index" aria-hidden="true">{index}</span>
          <p>{description}</p>
        </div>
      </div>
    </section>
  );
}
