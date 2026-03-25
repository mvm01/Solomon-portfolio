import { SectionHeading } from "@/components/section-heading";
import { processSteps } from "@/lib/site";

export function Process() {
  return (
    <section id="process" className="process">
      <SectionHeading
        eyebrow="The Process"
        title="Four stages from operational visibility to scalable execution."
        description="The delivery model is intentionally tight: diagnose deeply, sequence smartly, automate carefully, and scale what proves itself in the real workflow."
      />
      <div className="process__grid">
        {processSteps.map((step, index) => (
          <article key={step.title} className="process__card">
            <p className="process__index">Step {index + 1}</p>
            <h3 className="process__title">{step.title}</h3>
            <p className="process__outcome">{step.outcome}</p>
            <p className="process__description">{step.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
