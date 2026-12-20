"use client";

import { type FormEvent } from "react";
import { EMAIL } from "./links";
import Link from "next/link";

const WA_NUMBER = "919236793349";

// Delivers the brief over WhatsApp (instant, always reaches the team) with the
// details pre-filled. Email is offered as a secondary route.
export default function ContactForm() {

  const compose = (form: HTMLFormElement) => {
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const company = String(data.get("company") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    return [
      "Hi Vaslix! I'd like a strategy briefing.",
      "",
      `Name: ${name}`,
      `Email: ${email}`,
      data.has("service") && `Interested in: ${data.getAll("service").join(", ")}`,
      company && `Company: ${company}`,
      message && `\nProject details:\n${message}`,
    ]
      .filter(Boolean)
      .join("\n");
  };

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(compose(e.currentTarget))}`, "_blank", "noopener");
  };

  const viaEmail = (e: React.MouseEvent<HTMLButtonElement>) => {
    const form = e.currentTarget.form;
    if (!form || !form.reportValidity()) return;
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent("Strategy briefing")}&body=${encodeURIComponent(compose(form))}`;
  };

  return (
    <form onSubmit={onSubmit} className="brief-form lux-card p-5 sm:p-10">
      <h2 className="text-2xl font-bold tracking-[-0.03em]">Project enquiry</h2>
      <fieldset className="brief-services">
        <legend>I’m interested in</legend>
        {["ERP", "CRM", "Mobile app", "Custom software", "Website", "AI & automation"].map(option =>
          <label key={option}>
            <input type="checkbox" name="service" value={option} className="sr-only" />
            <span>{option}</span>
          </label>
        )}
      </fieldset>
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <label htmlFor="cf-name" className="text-[13px] font-semibold text-ink-soft">Full name</label>
          <input id="cf-name" name="name" required autoComplete="name" className="lux-field" placeholder="Jane Carter" />
        </div>
        <div className="space-y-2">
          <label htmlFor="cf-email" className="text-[13px] font-semibold text-ink-soft">Business email</label>
          <input id="cf-email" name="email" type="email" required autoComplete="email" className="lux-field" placeholder="jane@company.com" />
        </div>
        <div className="space-y-2 sm:col-span-2">
          <label htmlFor="cf-company" className="text-[13px] font-semibold text-ink-soft">Company</label>
          <input id="cf-company" name="company" autoComplete="organization" className="lux-field" placeholder="Company name (optional)" />
        </div>
        <div className="space-y-2 sm:col-span-2">
          <label htmlFor="cf-message" className="text-[13px] font-semibold text-ink-soft">What would you like to build or automate?</label>
          <textarea id="cf-message" name="message" rows={3} className="lux-field resize-y" placeholder="e.g. track stock and orders across two factories" />
        </div>
      </div>

      <p className="mt-6 text-[13px] leading-relaxed text-ink-mute">
        Review your message in WhatsApp or email before sending. See our <Link href="/privacy-policy" className="underline">Privacy Policy</Link> and <Link href="/terms" className="underline">Terms &amp; Conditions</Link>.
      </p>
      <button type="submit" className="lux-btn lux-btn-primary mt-5 w-full">
        Continue to WhatsApp
        <span className="material-symbols-outlined arrow text-[18px]" aria-hidden="true">arrow_forward</span>
      </button>
      <button type="button" onClick={viaEmail} className="mt-3 w-full text-center text-[14px] font-medium text-ink-mute transition-colors hover:text-violet">
        Continue by email
      </button>
    </form>
  );
}
