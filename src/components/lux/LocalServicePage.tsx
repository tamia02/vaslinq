import Link from "next/link";
import { BUSINESS, SITE_URL, addressLine } from "@/lib/site";
import { CALENDLY } from "./links";
import { FEATURED } from "./work";

export type LocalServiceContent = {
  path: string; title: string; intro: string; area: string;
  sections: { title: string; text: string }[];
  projectSlugs: string[];
  faqs: { q: string; a: string }[];
  related: { href: string; label: string };
};

export default function LocalServicePage({ content: c }: { content: LocalServiceContent }) {
  const url = `${SITE_URL}${c.path}`;
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Service", "@id": `${url}#service`, name: c.title, description: c.intro, url,
        serviceType: "Website design and development", provider: { "@id": `${SITE_URL}/#organization` },
        areaServed: { "@type": c.area === "Kanpur" ? "City" : "AdministrativeArea", name: c.area } },
      { "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: c.title, item: url },
      ] },
    ],
  };
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    <section className="lux-hero-panel pb-16 pt-32 sm:pt-36">
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <p className="lux-eyebrow">Vaslix · Website design &amp; development</p>
        <h1 className="display mt-6 max-w-4xl text-[clamp(40px,5.5vw,76px)] font-bold">{c.title}</h1>
        <p className="mt-6 max-w-3xl text-lg leading-[1.75] text-ink-soft">{c.intro}</p>
        <a href={CALENDLY} target="_blank" rel="noopener noreferrer" className="lux-btn lux-btn-primary mt-8">Discuss your website</a>
      </div>
    </section>
    <div className="mx-auto max-w-6xl px-6 py-16 sm:px-8">
      <nav aria-label="Breadcrumb" className="text-sm text-ink-mute"><Link href="/" className="underline">Home</Link> / {c.title}</nav>
      <div className="mt-10 grid gap-8 lg:grid-cols-[1.6fr_1fr]">
        <div className="space-y-10">
          {c.sections.map((s) => <section key={s.title}><h2 className="text-[26px] font-semibold tracking-tight">{s.title}</h2><p className="mt-4 text-[17px] leading-[1.8] text-ink-soft">{s.text}</p></section>)}
        </div>
        <aside className="lux-card h-fit p-7">
          <h2 className="text-xl font-semibold">Your Kanpur-based studio</h2>
          <p className="mt-4 leading-relaxed text-ink-soft">Founded by {BUSINESS.founder}. MSME / Udyam Registered: {BUSINESS.udyamRegistration}.</p>
          <address className="mt-4 space-y-3 not-italic text-ink-soft"><p>{addressLine()}</p><a href={`tel:${BUSINESS.phone.replace(/-/g, "")}`} className="block underline">{BUSINESS.phoneDisplay}</a><a href={`mailto:${BUSINESS.email}`} className="block break-all underline">{BUSINESS.email}</a></address>
          <p className="mt-4 text-sm leading-relaxed text-ink-mute">Online services only. This is our Kanpur business correspondence address, not a walk-in office. Discovery calls, reviews and project delivery take place remotely.</p>
          <Link href="/contact" className="lux-btn lux-btn-primary mt-6">Request a proposal</Link>
        </aside>
      </div>
      <section className="mt-20" aria-labelledby="website-examples">
        <h2 id="website-examples" className="text-[30px] font-bold tracking-tight">Explore websites we have built</h2>
        <p className="mt-4 max-w-3xl leading-relaxed text-ink-soft">{c.area === "Kanpur"
          ? "On GharLeads, a broker can compare buyer and owner leads, explore WhatsApp automation and book a discovery call. Follow that path on the live site below. Our portfolio includes projects beyond Kanpur."
          : "On Volvoro Tour Explorer, visitors can compare group departures or enquire about a private trip. The examples below show different booking and purchasing journeys from our wider portfolio."}</p>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {c.projectSlugs.map((slug) => FEATURED.find((p) => p.slug === slug)).filter((p) => !!p).map((p) => <a key={p.slug} href={p.url} target="_blank" rel="noopener noreferrer" className="lux-card overflow-hidden"><img src={p.image} alt={`${p.name} website design and development by Vaslix`} loading="lazy" width={1440} height={900} className="aspect-[16/10] w-full object-cover object-top" /><div className="p-6"><h3 className="text-xl font-semibold">{p.name}</h3><p className="mt-3 leading-relaxed text-ink-mute">{p.blurb}</p><span className="mt-4 block font-semibold text-violet">Visit live website ↗</span></div></a>)}
        </div>
        <Link href="/work" className="mt-6 inline-block font-semibold text-violet">View all client projects →</Link>
      </section>
      <section className="mt-20" aria-labelledby="local-faq">
        <h2 id="local-faq" className="text-[30px] font-bold tracking-tight">Questions about your website project</h2>
        <div className="mt-7 divide-y divide-line border-y border-line">{c.faqs.map((f) => <article key={f.q} className="py-6"><h3 className="text-xl font-semibold">{f.q}</h3><p className="mt-3 max-w-3xl leading-[1.8] text-ink-soft">{f.a}</p></article>)}</div>
      </section>
      <section className="mt-16 flex flex-col gap-4 border-t border-line pt-8 text-violet sm:flex-row sm:justify-between"><Link href={c.related.href} className="font-semibold underline">{c.related.label}</Link><Link href="/software" className="font-semibold underline">Custom software development in Kanpur</Link></section>
    </div>
  </>;
}
