import type { Metadata } from "next";

export const siteConfig = {
  name: "Solomon",
  title: "Solomon | AI Workflow Systems for Lean Teams",
  description:
    "Solomon helps operators diagnose workflow bottlenecks, optimize business data, and ship AI automations that scale cleanly.",
  url: "https://solomon.example",
  ogImage: "/og-image.svg",
  contactEmail: "hello@solomon.example",
};

export const navigationLinks = [
  { label: "Problem", href: "/#problem" },
  { label: "Solution", href: "/#solution" },
  { label: "Process", href: "/#process" },
  { label: "Proof", href: "/#testimonials" },
  { label: "Contact", href: "/#contact" },
];

export const heroHighlights = [
  "Workflow diagnosis that exposes drag across teams, tooling, and handoffs.",
  "Data optimization foundations that make automation reliable instead of fragile.",
  "Custom AI systems designed for margin, speed, and operational clarity.",
];

export const heroSignals = ["Workflow Clarity", "AI Readiness", "Custom Tooling"];

export const heroStats = [
  { value: "4", label: "delivery stages" },
  { value: "< 30d", label: "for first wins" },
  { value: "0", label: "required API keys" },
];

export const problemPoints = [
  {
    title: "Disconnected workflows",
    label: "Visibility Gap",
    description:
      "Critical work moves through spreadsheets, inboxes, and chat threads with no reliable system of record.",
  },
  {
    title: "Untrusted data",
    label: "Foundation Risk",
    description:
      "Reporting, inputs, and team knowledge drift apart, which makes every automation attempt feel risky.",
  },
  {
    title: "Low-leverage operations",
    label: "Execution Drag",
    description:
      "High-value employees spend hours on repetitive administrative work instead of moving the business forward.",
  },
];

export const solutionPillars = [
  {
    title: "Workflow Diagnosis",
    label: "Map",
    description:
      "We map how work actually flows through your business and identify friction before writing automation logic.",
  },
  {
    title: "Data Optimization",
    label: "Structure",
    description:
      "We structure your operational data so reporting, inputs, and downstream systems stay clean and dependable.",
  },
  {
    title: "AI Automation",
    label: "Deploy",
    description:
      "We deploy AI-assisted steps where they create measurable leverage, without introducing fragile black boxes.",
  },
  {
    title: "Custom Tools",
    label: "Own",
    description:
      "We build lightweight internal tools that match the way your team works instead of forcing another platform.",
  },
];

export const processSteps = [
  {
    title: "Analyze",
    outcome: "Workflow map + bottleneck audit",
    description: "Audit workflows, inputs, handoffs, and existing tooling to expose the true operational bottlenecks.",
  },
  {
    title: "Prioritize",
    outcome: "Sequenced roadmap with clear ROI",
    description:
      "Score opportunities by business impact, implementation effort, and reliability so the roadmap stays focused.",
  },
  {
    title: "Automate",
    outcome: "Operational tooling shipped safely",
    description:
      "Ship targeted automations and internal tooling with clean instrumentation, QA, and rollback-safe architecture.",
  },
  {
    title: "Scale",
    outcome: "Systems that hold up under growth",
    description:
      "Expand what works into repeatable systems with better data models, governance, and operating visibility.",
  },
];

export const testimonials = [
  {
    quote:
      "Solomon turned a messy intake workflow into a system our team could finally trust. We gained speed without losing oversight.",
    name: "Operations Director",
    company: "Regional Services Firm",
    impact: "Faster intake coordination",
  },
  {
    quote:
      "The biggest win was clarity. We stopped guessing where requests were getting stuck and started improving the right steps.",
    name: "Chief of Staff",
    company: "Growth-Stage B2B Team",
    impact: "Sharper operational visibility",
  },
  {
    quote:
      "Instead of another generic automation stack, we got a practical operating layer that fit our business from day one.",
    name: "Founder",
    company: "Specialty Logistics Company",
    impact: "Better-fit internal tooling",
  },
];

export const contactPoints = [
  "Designed to run locally without secrets or external services.",
  "Mock lead routing that is easy to upgrade to production providers.",
  "Frontend architecture built for real business evolution, not just demos.",
];

export const footerLinks = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
];

export function buildMetadata({
  title,
  description,
  path = "",
}: {
  title: string;
  description: string;
  path?: string;
}): Metadata {
  const url = `${siteConfig.url}${path}`;

  return {
    title,
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title,
      description,
      url,
      siteName: siteConfig.name,
      type: "website",
      images: [
        {
          url: siteConfig.ogImage,
          width: 1200,
          height: 630,
          alt: `${siteConfig.name} preview`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [siteConfig.ogImage],
    },
  };
}

export const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: siteConfig.name,
  url: siteConfig.url,
  email: siteConfig.contactEmail,
  description: siteConfig.description,
  logo: `${siteConfig.url}${siteConfig.ogImage}`,
};

export const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: siteConfig.name,
  url: siteConfig.url,
  description: siteConfig.description,
  publisher: {
    "@type": "Organization",
    name: siteConfig.name,
  },
};
