import type { Metadata } from "next";
import Link from "next/link";
import { AI_UPDATES } from "@/content/ai-updates";
import NewsletterRequest from "@/components/lux/NewsletterRequest";
import { SITE_URL } from "@/lib/site";

const title = "AI Updates & Email Notes";
const description = "AI news with original sources and practical business takeaways, curated by Vaslix. Explore recent updates or request occasional email notes.";
export const metadata: Metadata = {
  title, description, alternates: { canonical: `${SITE_URL}/ai-updates`, types: { "application/rss+xml": `${SITE_URL}/ai-updates/feed.xml` } },
  openGraph: { title: `${title} | Vaslix`, description, url: `${SITE_URL}/ai-updates`, images: ["/og.png"] },
};

export default function AiUpdates() {
  const schema = { "@context": "https://schema.org", "@type": "CollectionPage", name: title, description, url: `${SITE_URL}/ai-updates`, dateModified: "2026-11-26", publisher: { "@id": `${SITE_URL}/#organization` }, mainEntity: { "@type": "ItemList", itemListElement: AI_UPDATES.map((u, i) => ({ "@type": "ListItem", position: i + 1, name: u.title, url: u.url })) } };
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    <section className="lux-hero-panel pb-16 pt-32 sm:pt-36"><div className="mx-auto max-w-6xl px-6 sm:px-8"><p className="lux-eyebrow">Vaslix field notes</p><h1 className="display mt-6 max-w-4xl text-[clamp(40px,6vw,78px)] font-bold">What’s moving in AI.</h1><p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-soft">Original announcements, a little context and what they could mean for your business. A curated reading list, with our perspective clearly separated from the news.</p><p className="mt-5 text-sm text-ink-mute">Curated by Vaslix · Sources checked <time dateTime="2026-11-26">26 November 2026</time></p></div></section>
    <div className="mx-auto grid max-w-6xl gap-12 px-6 py-16 sm:px-8 lg:grid-cols-[1.4fr_1fr]">
      <section aria-label="AI news briefs" className="space-y-7">{AI_UPDATES.map((u) => <article id={u.slug} key={u.slug} className="lux-card p-7 sm:p-9"><p className="text-xs font-bold uppercase tracking-wider text-violet">{u.source} · <time dateTime={u.date}>{new Date(`${u.date}T00:00:00Z`).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })}</time></p><h2 className="mt-4 text-[26px] font-bold leading-tight tracking-tight">{u.title}</h2><p className="mt-4 leading-[1.8] text-ink-soft">{u.summary}</p><p className="mt-5 rounded-2xl bg-pearl p-4 leading-relaxed text-ink-soft">{u.takeaway}</p><a href={u.url} target="_blank" rel="noopener noreferrer" className="mt-6 inline-block font-semibold text-violet underline">Read the original announcement ↗</a></article>)}</section>
      <aside className="space-y-7"><NewsletterRequest /><div className="lux-card p-7"><h2 className="text-xl font-semibold">Prefer practical guides?</h2><p className="mt-3 leading-relaxed text-ink-soft">Explore costs, implementation choices and the workflows behind AI chat, voice and business automation.</p><Link href="/insights" className="mt-5 block font-semibold text-violet underline">Read our AI &amp; software guides</Link><a href="/ai-updates/feed.xml" className="mt-4 block text-sm font-semibold text-violet underline">Follow the RSS feed</a></div></aside>
    </div>
  </>;
}
