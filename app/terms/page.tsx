import type { Metadata } from "next";
import { buildMetadata } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "Terms | Solomon",
  description: "Terms of use for Solomon's website and related service inquiries.",
  path: "/terms",
});

const sections = [
  {
    title: "Website use",
    body: "You may use this website for lawful informational and business inquiry purposes. You agree not to misuse the site or interfere with its normal operation.",
  },
  {
    title: "No service guarantee",
    body: "Submitting an inquiry does not create a client relationship or guarantee service availability, pricing, or project acceptance.",
  },
  {
    title: "Intellectual property",
    body: "All content, branding, design elements, and site copy on this website are owned by Solomon unless otherwise stated.",
  },
  {
    title: "Limitation of liability",
    body: "This website is provided on an as-is basis. Solomon is not liable for any indirect, incidental, or consequential damages arising from site use.",
  },
  {
    title: "Updates",
    body: "We may update these terms periodically. Continued use of the website after updates constitutes acceptance of the revised terms.",
  },
];

export default function TermsPage() {
  return (
    <main className="legal-page">
      <section className="legal-page__panel">
        <p className="legal-page__eyebrow">Terms</p>
        <h1 className="legal-page__title">Terms of Use</h1>
        <p className="legal-page__intro">
          These terms govern your use of Solomon&apos;s website and inquiry channels.
        </p>
        <div className="legal-page__sections">
          {sections.map((section) => (
            <article key={section.title} className="legal-page__section">
              <h2 className="legal-page__section-title">{section.title}</h2>
              <p className="legal-page__section-copy">{section.body}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
