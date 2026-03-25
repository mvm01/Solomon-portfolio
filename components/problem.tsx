import { problemPoints } from "@/lib/site";
import { SectionHeading } from "@/components/section-heading";

export function Problem() {
  return (
    <section id="problem" className="problem">
      <SectionHeading
        eyebrow="The Problem"
        title="Most teams feel the pain of scale before they have the systems to support it."
        description="Operational drag usually shows up as missed follow-ups, unreliable reporting, and talented people doing repetitive work that software should already handle."
      />
      <div className="problem__grid">
        {problemPoints.map((point, index) => (
          <article key={point.title} className="problem__card">
            <div className="problem__meta">
              <p className="problem__index">0{index + 1}</p>
              <span className="problem__label">{point.label}</span>
            </div>
            <h3 className="problem__title">{point.title}</h3>
            <p className="problem__description">{point.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
