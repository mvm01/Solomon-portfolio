import { SectionHeading } from "@/components/section-heading";
import { testimonials } from "@/lib/site";

export function Testimonials() {
  return (
    <section id="testimonials" className="testimonials">
      <SectionHeading
        eyebrow="Proof"
        title="Sample feedback framed for portfolio-safe presentation."
        description="These testimonial cards are illustrative placeholder content for demo use. Replace them with approved client language before using the site in production marketing."
      />
      <div className="testimonials__grid">
        {testimonials.map((testimonial) => (
          <figure key={testimonial.quote} className="testimonials__card">
            <div className="testimonials__rating" aria-label="Five star sample rating">
              <span className="testimonials__dot" />
              <span className="testimonials__dot" />
              <span className="testimonials__dot" />
              <span className="testimonials__dot" />
              <span className="testimonials__dot" />
            </div>
            <blockquote className="testimonials__quote">&ldquo;{testimonial.quote}&rdquo;</blockquote>
            <figcaption className="testimonials__meta">
              <p className="testimonials__name">{testimonial.name}</p>
              <p className="testimonials__company">{testimonial.company}</p>
              <p className="testimonials__impact">{testimonial.impact}</p>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
