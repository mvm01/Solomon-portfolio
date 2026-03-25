import { SectionHeading } from "@/components/section-heading";
import { solutionPillars } from "@/lib/site";

export function Solution() {
  return (
    <section id="solution" className="solution">
      <SectionHeading
        eyebrow="The Solution"
        title="A practical systems layer for operators who need better leverage."
        description="Solomon combines consulting rigor with custom execution so every automation effort starts with cleaner inputs, sharper priorities, and a roadmap tied to business value."
      />
      <div className="solution__grid">
        {solutionPillars.map((pillar, index) => (
          <article key={pillar.title} className="solution__card">
            <div className="solution__meta">
              <span className="solution__label">{pillar.label}</span>
              <span className="solution__index">0{index + 1}</span>
            </div>
            <h3 className="solution__title">{pillar.title}</h3>
            <p className="solution__description">{pillar.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
