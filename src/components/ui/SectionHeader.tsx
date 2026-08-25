type SectionHeaderProps = {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  inverse?: boolean;
};

export function SectionHeader({ eyebrow, title, description, align = "left", inverse = false }: SectionHeaderProps) {
  return (
    <header className={`section-header section-header--${align}${inverse ? " section-header--inverse" : ""}`}>
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {description ? <p className="section-header__description">{description}</p> : null}
    </header>
  );
}
