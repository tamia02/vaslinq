import type { Metadata } from "next";
import Link from "next/link";
import { AI_UPDATES } from "@/content/ai-updates";
import NewsletterRequest from "@/components/lux/NewsletterRequest";
import { SITE_URL } from "@/lib/site";

const title = "Latest AI News & Updates";
const description = "Latest AI news from Google Gemini, Anthropic Claude and OpenAI. Read what changed, availability and practical business takeaways, with official sources.";
export const metadata: Metadata = {
  title, description, alternates: { canonical: `${SITE_URL}/ai-updates`, types: { "application/rss+xml": `${SITE_URL}/ai-updates/feed.xml` } },
  openGraph: { title: `${title} | Vaslix`, description, url: `${SITE_URL}/ai-updates`, images: ["/og.png"] },
};

const brandFor = (source: string) => source.includes("Anthropic") ? { name: "Anthropic", logo: "anthropic", background: "#f0e6dc" } : source.includes("Google") ? { name: "Google", logo: "google", background: "#eaf2ff" } : { name: "OpenAI", logo: "openai", background: "#e4f4ef" };

export default function AiUpdates() {
  const schema = { "@context": "https://schema.org", "@type": "CollectionPage", name: title, description, url: `${SITE_URL}/ai-updates`, dateModified: "2026-12-31", publisher: { "@id": `${SITE_URL}/#organization` }, mainEntity: { "@type": "ItemList", itemListElement: AI_UPDATES.map((u, i) => ({ "@type": "ListItem", position: i + 1, name: u.title, url: `${SITE_URL}/ai-updates/${u.slug}` })) } };
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    <section className="mx-auto max-w-6xl px-4 pb-8 pt-28 sm:px-8 sm:pb-12 sm:pt-36">
      <div className="relative overflow-hidden rounded-[28px] bg-[#110e24] px-6 py-9 text-white sm:p-12">
        <img src="/3d/vaslix-ring.webp" alt="" width={950} height={950} className="briefing-art absolute right-0 top-1/2 hidden w-[39%] lg:block" />
        <div className="relative max-w-2xl lg:max-w-[64%]"><p className="text-xs font-bold uppercase tracking-[0.2em] text-[#b9a8ff]">The AI briefing · By Vaslix</p>
          <div className="flex gap-3 mt-6 lg:hidden">{["anthropic","google","openai"].map(brand => <img key={brand} width={40} height={40} src={`/news-brands/${brand}.ico`} alt={brand} className="rounded-xl bg-white p-1.5" />)}</div><h1 className="mt-5 text-[clamp(38px,7vw,72px)] font-bold leading-[1.06] tracking-[-0.045em]">Latest AI news.<br /><span className="font-serif font-normal tracking-normal italic text-[#c5b8ff]">Clearly explained.</span></h1><p className="mt-5 max-w-lg text-base leading-relaxed text-white/75 sm:text-lg">What’s new from Google, Anthropic and OpenAI, and how it affects your business.</p><a href="#news-feed" className="mt-7 inline-flex min-h-12 items-center rounded-full bg-white px-6 font-semibold text-[#110e24]">Explore the briefing ↓</a><p className="mt-6 text-xs leading-relaxed text-white/60">Sources checked <time dateTime="2026-12-31">31 December 2026</time> · Original sources linked · Independent coverage; no affiliation</p></div>
      </div>
    </section>
    <div className="mx-auto grid max-w-6xl gap-8 px-4 pb-16 sm:px-8 lg:grid-cols-[1.5fr_1fr]">
      <section id="news-feed" aria-label="AI news briefs" className="min-w-0 scroll-mt-28 space-y-5">
        <div className="flex items-center justify-between px-1"><h2 className="text-xl font-bold">Latest announcements</h2><span className="rounded-full bg-lilac px-3 py-1 text-xs font-semibold text-violet">{AI_UPDATES.length} reads</span></div>
        {AI_UPDATES.slice(0, 4).map((u, i) => <article id={u.slug} key={u.slug} className="overflow-hidden rounded-[24px] border border-line bg-white">
          <div className={i === 0 ? "flex flex-wrap min-h-28 items-center justify-between gap-4 px-6 py-7 sm:px-8" : "flex items-center gap-3 border-b border-line px-5 py-4 sm:px-8"} style={{ backgroundColor: brandFor(u.guideFor ?? u.source).background }}>
            <div className="flex items-center gap-3"><img src={`/news-brands/${brandFor(u.guideFor ?? u.source).logo}.ico`} alt={`${brandFor(u.guideFor ?? u.source).name} logo`} width={48} height={48} className="h-10 w-10 object-contain sm:h-12 sm:w-12" /><span className="text-lg font-bold tracking-tight text-[#171717]">{u.guideFor ?? brandFor(u.source).name}</span></div>
            {i === 0 && <span className="rounded-full bg-white/80 px-3 py-2 text-xs font-semibold text-[#171717]">Latest briefing</span>}
          </div>
          <div className="p-5 sm:p-8"><div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-semibold text-ink-mute"><span className="text-violet">{u.source}</span><time dateTime={u.date}>{new Date(`${u.date}T00:00:00Z`).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" })}</time></div><h3 className="mt-3 text-[23px] font-bold leading-[1.2] tracking-[-0.025em] sm:text-[28px]"><Link href={`/ai-updates/${u.slug}`} className="hover:text-violet">{u.title}</Link></h3><p className="mt-4 text-[15px] leading-[1.75] text-ink-soft sm:text-base">{u.summary.split(/(?<=\.)\s/)[0]}</p>
          <Link href={`/ai-updates/${u.slug}`} className="mt-4 inline-flex min-h-12 items-center gap-2 text-base font-semibold text-violet">Read the update →</Link></div>
        </article>)}
        <div className="pt-8"><h2 className="mb-5 text-xl font-bold">Earlier updates</h2><div className="divide-y divide-line">{AI_UPDATES.slice(4).map(u => <article id={u.slug} key={u.slug} className="py-5"><img src={`/news-brands/${brandFor(u.guideFor ?? u.source).logo}.ico`} alt={brandFor(u.guideFor ?? u.source).name} width={36} height={36} loading="lazy" className="float-right ml-4 rounded-md" /><time dateTime={u.date} className="text-sm text-ink-mute">{u.date}</time><h3 className="mt-2 text-lg font-semibold leading-snug"><Link href={`/ai-updates/${u.slug}`} className="hover:text-violet">{u.title} →</Link></h3></article>)}</div></div>
      </section>
      <aside className="min-w-0 space-y-6"><div className="lg:sticky lg:top-28"><NewsletterRequest /><div className="mt-6 rounded-[24px] border border-line bg-white p-6"><p className="text-xs font-bold uppercase tracking-wider text-violet">Go deeper</p><h2 className="mt-3 text-xl font-bold">From news to know-how.</h2><p className="mt-3 text-[15px] leading-relaxed text-ink-soft">Practical guides to AI costs, implementation and business workflows.</p><Link href="/insights" className="mt-4 inline-flex min-h-12 items-center font-semibold text-violet">Explore Insights →</Link><a href="/ai-updates/feed.xml" className="mt-2 flex min-h-11 items-center text-sm font-semibold text-ink-mute">Follow via RSS ↗</a></div></div></aside>
    </div>
  </>;
}
