import { experience } from "@/content/experience";

export function ExperienceTimeline({ detailed = false }: { detailed?: boolean }) {
  const visibleExperience = detailed ? experience : experience.slice(0, 2);

  return (
    <div className={`experience-timeline${detailed ? " experience-timeline--detailed" : ""}`}>
      {visibleExperience.map((item, index) => (
        <article key={`${item.role}-${item.organisation}`} className="experience-item">
          <div className="experience-item__marker"><span aria-hidden="true">0{index + 1}</span></div>
          <p className="experience-item__period">{item.period}</p>
          <h3>{item.role}</h3>
          <p className="experience-item__organisation">{item.organisation}</p>
          <p>{item.summary}</p>
          {detailed ? (
            <ul>{item.responsibilities.map((responsibility) => <li key={responsibility}>{responsibility}</li>)}</ul>
          ) : null}
        </article>
      ))}
    </div>
  );
}
