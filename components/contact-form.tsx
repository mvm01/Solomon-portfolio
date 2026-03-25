"use client";

import { FormEvent, useState } from "react";
import { trackEvent } from "@/lib/analytics";
import { SectionHeading } from "@/components/section-heading";
import { contactPoints } from "@/lib/site";

type FormState = {
  name: string;
  email: string;
  company: string;
  message: string;
  website: string;
};

const initialState: FormState = {
  name: "",
  email: "",
  company: "",
  message: "",
  website: "",
};

export function ContactForm() {
  const [formState, setFormState] = useState<FormState>(initialState);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");
    setMessage("");
    trackEvent("lead_form_submitted", { source: "homepage" });

    try {
      const response = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formState),
      });
      const result = (await response.json()) as { success: boolean; message?: string; error?: string };

      if (!response.ok || !result.success) {
        throw new Error(result.error ?? "Unable to submit the form.");
      }

      setStatus("success");
      setMessage(result.message ?? "Thanks. We will be in touch soon.");
      setFormState(initialState);
      trackEvent("lead_form_success", { source: "homepage" });
    } catch (error) {
      setStatus("error");
      setMessage(error instanceof Error ? error.message : "Unable to submit the form.");
      trackEvent("lead_form_error", { source: "homepage" });
    }
  }

  return (
    <section id="contact" className="contact">
      <div className="contact__layout">
        <div className="contact__content">
          <SectionHeading
            eyebrow="Contact"
            title="Tell us where operations feel heavier than they should."
            description="Share the workflow, reporting, or automation bottleneck you want to fix. The form is wired to a mocked backend route so the site runs locally with zero credentials."
          />
          <div className="contact__assurance">
            {contactPoints.map((point) => (
              <div key={point} className="contact__assurance-item">
                <span className="contact__assurance-mark" />
                <p className="contact__assurance-copy">{point}</p>
              </div>
            ))}
          </div>
        </div>
        <form className="contact__form" onSubmit={handleSubmit}>
          <label className="contact__field">
            Name
            <input
              required
              value={formState.name}
              onChange={(event) => setFormState({ ...formState, name: event.target.value })}
              className="contact__input"
            />
          </label>
          <label className="contact__field">
            Email
            <input
              required
              type="email"
              value={formState.email}
              onChange={(event) => setFormState({ ...formState, email: event.target.value })}
              className="contact__input"
            />
          </label>
          <label className="contact__field">
            Company
            <input
              value={formState.company}
              onChange={(event) => setFormState({ ...formState, company: event.target.value })}
              className="contact__input"
            />
          </label>
          <label className="contact__field">
            What needs attention?
            <textarea
              rows={5}
              value={formState.message}
              onChange={(event) => setFormState({ ...formState, message: event.target.value })}
              className="contact__textarea"
            />
          </label>
          <div className="contact__honeypot" aria-hidden="true">
            <label>
              Website
              <input
                tabIndex={-1}
                autoComplete="off"
                value={formState.website}
                onChange={(event) => setFormState({ ...formState, website: event.target.value })}
              />
            </label>
          </div>
          <button
            type="submit"
            disabled={status === "loading"}
            className="contact__submit"
          >
            {status === "loading" ? "Sending..." : "Send Inquiry"}
          </button>
          {message ? (
            <p
              className={`contact__status ${
                status === "error" ? "contact__status--error" : "contact__status--success"
              }`}
            >
              {message}
            </p>
          ) : null}
        </form>
      </div>
    </section>
  );
}
