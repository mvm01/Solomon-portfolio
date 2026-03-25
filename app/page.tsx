import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";
import { Hero } from "@/components/hero";
import { Problem } from "@/components/problem";
import { Process } from "@/components/process";
import { Solution } from "@/components/solution";
import { Testimonials } from "@/components/testimonials";
import { buildMetadata, siteConfig } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: siteConfig.title,
  description: siteConfig.description,
  path: "/",
});

export default function HomePage() {
  return (
    <main>
      <Hero />
      <div className="site-home__stack">
        <Problem />
        <Solution />
        <Process />
        <Testimonials />
        <ContactForm />
      </div>
    </main>
  );
}
