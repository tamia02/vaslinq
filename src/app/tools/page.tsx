import type { Metadata } from "next";
import Link from "next/link";
import { TOOLS } from "@/content/tools";
import { SITE_URL } from "@/lib/site";

const title = "Free Tools for Resumes, SEO, Content & Business";
const description = "Explore Vaslix tools for resume building, SEO checks, invoices, sales messages and creative work. Choose a tool, review its output and keep control of your work.";
export const metadata: Metadata = { title, description, alternates: { canonical: `${SITE_URL}/tools` }, openGraph: { title: `${title} | Vaslix`, description, url: `${SITE_URL}/tools`, images: ["/og.png"] } };

export default function ToolsPage() {
  const schema = { "@context": "https://schema.org", "@type": "CollectionPage", name: title, description, url: `${SITE_URL}/tools`, publisher: { "@id": `${SITE_URL}/#organization` }, mainEntity: { "@type": "ItemList", itemListElement: TOOLS.map((t, i) => ({ "@type": "ListItem", position: i + 1, name: t.name, url: `https://${t.slug}.vaslix.com/` })) } };
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    <section className="lux-hero-panel pb-16 pt-32 sm:pt-36"><div className="mx-auto max-w-6xl px-6 sm:px-8"><p className="lux-eyebrow">The Vaslix toolkit</p><h1 className="display mt-6 max-w-4xl text-[clamp(40px,6vw,76px)] font-bold">Small tools.<br />Useful head starts.</h1><p className="mt-6 max-w-3xl text-lg leading-relaxed text-ink-soft">Build a resume, review a draft or prepare your next business document. Explore our free browser-based tools, each designed around a specific task.</p><p className="mt-5 max-w-3xl text-sm leading-relaxed text-ink-mute">AI features may have usage limits. Check each tool’s notices before sharing information, and review its output before relying on it.</p></div></section>
    <div className="mx-auto max-w-6xl px-6 py-16 sm:px-8">
      {["Careers", "Search & content", "Business", "Creative"].map((category) => <section key={category} className="mb-16"><h2 className="text-[30px] font-bold tracking-tight">{category}</h2><div className="mt-7 grid gap-5 md:grid-cols-2">{TOOLS.filter((t) => t.category === category).map((t) => <article key={t.slug} className="lux-card flex flex-col p-7"><h3 className="text-xl font-semibold"><a href={`https://${t.slug}.vaslix.com/`} className="hover:text-violet">{t.name}</a></h3><p className="mt-4 flex-1 leading-relaxed text-ink-soft">{t.description}</p><a href={`https://${t.slug}.vaslix.com/`} className="mt-6 font-semibold text-violet underline">Open {t.name} →</a>{t.slug === "resume" && <a href="https://resume.vaslix.com/guide.html" className="mt-4 text-sm font-semibold text-violet underline">Read the resume tailoring guide</a>}</article>)}</div></section>)}
      <section className="rounded-3xl bg-pearl p-8"><h2 className="text-2xl font-bold">Need a tool built for your team?</h2><p className="mt-4 max-w-3xl leading-relaxed text-ink-soft">These tools are starting points for individual tasks. For staff access, CRM integration or a workflow built around your business, explore our custom software services.</p><div className="mt-6 flex flex-wrap gap-6 font-semibold text-violet"><Link href="/software" className="underline">Custom software</Link><Link href="/ai-updates" className="underline">AI updates &amp; notes</Link><Link href="/contact" className="underline">Discuss your project</Link></div></section>
    </div>
  </>;
}
