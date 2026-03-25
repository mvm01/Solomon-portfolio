import type { Metadata } from "next";
import { buildMetadata } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "Privacy Policy | Solomon",
  description: "Privacy policy for Solomon's website, lead forms, and communication workflows.",
  path: "/privacy",
});

const sections = [
  {
    title: "Information we collect",
    body: "We collect the information you choose to submit through our contact form, such as your name, email address, company name, and message.",
  },
  {
    title: "How we use information",
    body: "We use submitted information to respond to inquiries, evaluate potential projects, improve our services, and maintain basic records of business communications.",
  },
  {
    title: "Data retention",
    body: "We retain inquiry information only for as long as it is reasonably necessary for business operations, legal compliance, or relationship management.",
  },
  {
    title: "Third-party services",
    body: "This demo site does not send inquiry data to third-party marketing or CRM platforms. Future production integrations may update this policy accordingly.",
  },
  {
    title: "Contact",
    body: "If you have questions about this policy or want your submitted information removed, contact hello@solomon.example.",
  },
];

export default function PrivacyPage() {
  return (
    <main className="legal-page">
      <section className="legal-page__panel">
        <p className="legal-page__eyebrow">Privacy Policy</p>
        <h1 className="legal-page__title">Privacy Policy</h1>
        <p className="legal-page__intro">
          This policy explains how Solomon handles information submitted through this website.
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
