"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { EMAIL } from "./links";

export default function NewsletterRequest() {
  const [opened, setOpened] = useState(false);
  function request(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const email = String(new FormData(e.currentTarget).get("email") || "").trim();
    const body = `Please add ${email} to Vaslix AI email updates. I consent to receiving AI news and practical automation notes by email. I understand I can unsubscribe by replying to any update or emailing ${EMAIL}.`;
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent("Vaslix AI updates — subscription request")}&body=${encodeURIComponent(body)}`;
    setOpened(true);
  }
  return <form onSubmit={request} className="lux-card p-7 sm:p-10">
    <h2 className="text-[28px] font-bold tracking-tight">Get AI notes in your inbox</h2>
    <p className="mt-3 leading-relaxed text-ink-soft">Request occasional AI updates and practical ideas for your business. Your email app opens with a request for our team; send it to complete the request. This form does not automatically subscribe you.</p>
    <label htmlFor="newsletter-email" className="mt-6 block text-sm font-semibold">Email address</label>
    <input id="newsletter-email" name="email" type="email" autoComplete="email" required placeholder="you@company.com" className="lux-field mt-2 w-full" />
    <label className="mt-4 flex items-start gap-3 text-sm leading-relaxed text-ink-soft"><input type="checkbox" required className="mt-1 h-4 w-4 shrink-0 accent-[#5b3df5]" /><span>I want AI email updates from Vaslix. I can unsubscribe by reply or email. Read the <Link href="/privacy-policy" className="underline">Privacy Policy</Link>.</span></label>
    <button type="submit" className="lux-btn lux-btn-primary mt-6">Request email updates</button>
    {opened && <p role="status" className="mt-4 text-sm leading-relaxed text-ink-soft">Please send the request from your email app. If it did not open, email {EMAIL} with the subject “AI updates”.</p>}
    <p className="mt-4 text-xs leading-relaxed text-ink-mute">No fixed sending schedule. We use your email for these updates and subscription administration; you can withdraw consent at any time.</p>
  </form>;
}
