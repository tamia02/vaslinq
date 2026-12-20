import { Metadata } from "next";
import Link from "next/link";
import GuideCover from "@/components/lux/GuideCover";
import Library from "./Library";
import { ARTICLES } from "@/content/insights";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Business, AI and Career Guides",
  description: "Explore business and AI guides, from chatbot pricing to proposals, or find practical resume, cover letter and job application examples for your next role.",
  alternates: { canonical: `${SITE_URL}/insights` },
};

export default function InsightsPage() {
  const [featured] = ARTICLES;
  return (
    <div className="studio-frame journal">
      <div className="journal-title">
        <div>
          <p className="lux-eyebrow">Vaslix Insights</p>
          <h1>Practical <span className="serif-accent">guides.</span></h1>
        </div>
        <Link href="/ai-updates" className="lux-btn lux-btn-ghost">Latest AI news ↗</Link>
      </div>
      <Link className="journal-feature" href={`/insights/${featured.slug}`}>
        <GuideCover slug={featured.slug} />
        <div>
          <p className="lux-eyebrow">Featured · {featured.readMins} min read</p>
          <h2>{featured.title}</h2>
          <p>{featured.excerpt}</p>
          <span>Read the guide →</span>
        </div>
      </Link>
      <Library guides={ARTICLES.map(a => ({
        slug:a.slug, title:a.title,
        card:<Link href={`/insights/${a.slug}`}>
          <GuideCover slug={a.slug} />
          <p>{a.category} · {a.readMins} min read</p>
          <h2>{a.title}</h2>
        </Link>
      }))} />
    </div>
  );
}
