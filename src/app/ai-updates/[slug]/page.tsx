import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AI_UPDATES } from "@/content/ai-updates";
import { SITE_URL } from "@/lib/site";

export const dynamicParams = false;
export function generateStaticParams() {
  return AI_UPDATES.map(({ slug }) => ({ slug }));
}
type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const update = AI_UPDATES.find(u => u.slug === slug);
  if (!update) return {};
  const url = `${SITE_URL}/ai-updates/${slug}`;
  return {
    title: update.title,
    description: update.summary.split(/(?<=\.)\s/)[0],
    alternates: { canonical: url },
    openGraph: { type: "article", title: update.title, description: update.summary, url, publishedTime: update.date, images: ["/og.png"] },
  };
}

export default async function UpdatePage({ params }: Props) {
  const { slug } = await params;
  const update = AI_UPDATES.find(u => u.slug === slug);
  if (!update) notFound();
  const brand = update.source.includes("Anthropic") ? "anthropic" : update.source.includes("Google") ? "google" : "openai";
  const related = AI_UPDATES.filter(u => u.slug !== slug && u.source.includes(update.source.includes("Google") ? "Google" : update.source.includes("Anthropic") ? "Anthropic" : "OpenAI")).slice(0, 2);
  const schema = {
    "@context": "https://schema.org", "@type": "BlogPosting",
    headline: update.title, description: update.summary,
    datePublished: update.date,
    mainEntityOfPage: `${SITE_URL}/ai-updates/${slug}`,
    author: { "@type": "Organization", name: "Vaslix", url: `${SITE_URL}/about` },
    publisher: { "@id": `${SITE_URL}/#organization` },
    citation: update.url,
  };
  return <article className="mx-auto max-w-3xl px-5 pb-20 pt-28 sm:px-8 sm:pt-36">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    <Link href="/ai-updates" className="inline-flex min-h-11 items-center font-semibold text-violet">← All AI updates</Link>
    <header className="mt-8 border-b border-line pb-8">
      <div className="flex items-center gap-3"><img src={`/news-brands/${brand}.ico`} alt={`${update.source} logo`} width={40} height={40} /><span className="text-sm font-semibold text-ink-soft">{update.source}</span></div>
      <h1 className="mt-6 text-[clamp(32px,5vw,52px)] font-bold leading-[1.1] tracking-tight">{update.title}</h1>
      <p className="mt-5 text-sm leading-relaxed text-ink-mute">Announcement: <time dateTime={update.date}>{new Date(`${update.date}T00:00:00Z`).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })}</time> · Curated by <Link href="/about" className="underline">Vaslix</Link></p>
    </header>
    <section className="mt-8"><h2 className="text-2xl font-bold">What changed?</h2><p className="mt-4 text-lg leading-relaxed text-ink-soft">{update.summary}</p></section>
    <section className="mt-8 rounded-3xl bg-pearl p-6 sm:p-8"><h2 className="text-xl font-bold">What does this mean for your business?</h2><p className="mt-4 text-base leading-relaxed text-ink-soft">{update.takeaway}</p></section>
    <a href={update.url} target="_blank" rel="noopener noreferrer" className="lux-btn lux-btn-ghost mt-8">Read the official announcement ↗</a>
    <p className="mt-5 text-sm leading-relaxed text-ink-mute">AI-assisted briefing based on the linked source. Our take is editorial perspective, not a product test. Independent coverage; no company affiliation.</p>
    {related.length > 0 && <section className="mt-12 border-t border-line pt-8"><h2 className="text-xl font-bold">Related updates</h2><ul className="mt-4 space-y-4">{related.map(u => <li key={u.slug}><Link href={`/ai-updates/${u.slug}`} className="text-lg font-semibold text-violet">{u.title} →</Link></li>)}</ul></section>}
  </article>;
}
