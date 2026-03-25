import Link from "next/link";
import { heroHighlights, heroSignals, heroStats } from "@/lib/site";

export function Hero() {
  return (
    <section className="hero">
      <div className="hero__panel">
        <div className="hero__layout">
          <div className="hero__content">
            <div className="hero__signals" aria-label="Solomon focus areas">
              {heroSignals.map((signal) => (
                <span key={signal} className="hero__signal">
                  {signal}
                </span>
              ))}
            </div>
            <p className="hero__eyebrow">Operational Systems for Modern Teams</p>
            <h1 className="hero__title">
              Build an AI-ready operating layer before complexity starts compounding.
            </h1>
            <p className="hero__description">
              Solomon helps lean teams diagnose workflow bottlenecks, structure business data, and launch practical AI
              automations that improve speed without sacrificing control.
            </p>
            <div className="hero__actions">
              <Link href="/#contact" className="button button--primary">
                Start the Conversation
              </Link>
              <Link href="/#solution" className="button button--secondary">
                Explore the Approach
              </Link>
            </div>
            <div className="hero__stats" aria-label="Key Solomon metrics">
              {heroStats.map((stat) => (
                <div key={stat.label} className="hero__stat">
                  <p className="hero__stat-value">{stat.value}</p>
                  <p className="hero__stat-label">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
          <aside className="hero__aside">
            <div className="hero__frame">
              <div className="hero__frame-header">
                <div>
                  <p className="hero__frame-eyebrow">Engagement Lens</p>
                  <h2 className="hero__frame-title">From messy ops to reliable execution</h2>
                </div>
                <div className="hero__frame-pill">Portfolio-safe demo</div>
              </div>
              <div className="hero__cards">
                {heroHighlights.map((item, index) => (
                  <article key={item} className="hero__card">
                    <div className="hero__card-top">
                      <div className="hero__card-icon" />
                      <span className="hero__card-index">0{index + 1}</span>
                    </div>
                    <p className="hero__card-copy">{item}</p>
                  </article>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
