import Link from "next/link";
import { addressLine, BUSINESS } from "@/lib/site";

export default function LegalPage({ title, intro, sections, updated = "2026-11-21" }: { title: string; intro: string; sections: { title: string; text: string }[]; updated?: string }) {
  return (
    <article className="mx-auto max-w-3xl px-6 pb-24 pt-36 sm:px-8">
      <p className="lux-eyebrow">Legal &amp; information</p>
      <h1 className="display mt-4 text-[clamp(36px,5vw,60px)] font-bold">{title}</h1>
      <p className="mt-4 text-sm text-ink-mute">Last updated <time dateTime={updated}>{new Date(updated).toLocaleDateString("en-GB", {day:"numeric",month:"long",year:"numeric",timeZone:"UTC"})}</time></p>
      <p className="mt-8 text-lg leading-relaxed text-ink-soft">{intro}</p>
      <div className="mt-10 space-y-8">
        {sections.map((section) => <section key={section.title}><h2 className="text-xl font-semibold">{section.title}</h2><p className="mt-3 leading-[1.8] text-ink-soft">{section.text}</p></section>)}
        <section>
          <h2 className="text-xl font-semibold">Contact us</h2>
          <address className="mt-3 space-y-2 not-italic leading-relaxed text-ink-soft">
            <p>{BUSINESS.name} · Tasmiya Siddiqui, Founder</p>
            <p>{addressLine()}</p>
            <a className="block break-all underline" href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a>
            <a className="block break-all underline" href={`mailto:${BUSINESS.personalEmail}`}>{BUSINESS.personalEmail}</a>
            <a className="block underline" href={`tel:${BUSINESS.phone.replace(/-/g, "")}`}>{BUSINESS.phoneDisplay}</a>
          </address>
        </section>
      </div>
      <nav aria-label="Legal pages" className="mt-12 flex flex-wrap gap-6 text-sm underline"><Link href="/privacy-policy">Privacy Policy</Link><Link href="/terms">Terms &amp; Conditions</Link><Link href="/contact">Contact</Link></nav>
    </article>
  );
}
