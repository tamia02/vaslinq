import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AI_UPDATES } from "@/content/ai-updates";
import { SITE_URL } from "@/lib/site";

// Keep the original headlines in the articles, social previews and RSS feed.
const searchTitles: Record<string, string> = {
  "google-gemini-helium-api-pricing-automation": "Gemini Helium API pricing and rollout",
  "anthropic-claude-code-self-hosted-agent-proxy-data": "Claude Code Agent Proxy beta and Anthropic data access",
  "anthropic-claude-code-auto-mode-server-checks-february-2027": "Claude Code auto mode checks from 16 February 2027",
  "openai-gpt-live-1-2-video-screen-sharing-support": "Who can share video and screens in GPT-Live-1.2?",
  "claude-sheets-free-plan-spreadsheet-rollout": "What can free users build with Claude Sheets?",
  "anthropic-claude-enterprise-microsoft-365-security-controls": "Claude for Microsoft 365 Enterprise security controls",
  "claude-salesforce-plugin-general-availability-december-2026": "Who can use the Salesforce CRM plugin in Claude?",
  "google-gemini-live-1-duplex-voice-agents": "Gemini Live 1 vs Live Duplex 1 for voice agents",
  "anthropic-claude-zero-data-retention-platforms-beta": "Claude zero data retention and safety records",
  "openai-skydive-macos-computer-use-december-2026": "Who can use OpenAI Skydive on macOS?",
  "claude-code-vscode-terminal-context-december-2026": "Claude Code in VS Code for terminal build errors",
  "anthropic-independent-ai-evaluator-policy-december-2026": "Anthropic’s proposal for independent AI evaluators",
  "openai-gpt-6-3-astra-release-december-2026": "GPT-6.3 Astra for coding, design and video analysis",
  "google-gemini-agent-rollout-december-2026": "Google Gemini agent features and India availability",
  "google-nano-banana-3-image-editing-december-2026": "What’s new in Google’s Nano Banana 3 image editor?",
  "claude-async-tools-december-2026": "How Claude async tools handle slow tasks",
  "claude-status-request-based-uptime-december-2026": "How Claude measures request-based uptime",
  "claude-duet-research-preview-ends-december-2026": "Who can use Claude Duet after research preview?",
  "gemini-api-durable-caching-december-2026": "Gemini 4 API durable caching for developers",
  "claude-enterprise-file-checks-beta-december-2026": "How Claude Enterprise checks uploaded files in beta",
  "claude-tag-read-only-github-december-2026": "Claude Tag in Slack with read-only GitHub access",
  "sierra-codex-internal-platform-case-study-december-2026": "How Sierra built an internal AI platform with Codex",
  "openai-anthropic-cryptography-migration-update-december-2026": "OpenAI and Anthropic on cryptography migration",
  "anthropic-server-firmware-security-november-2026": "Anthropic on AI bug discovery and patch delivery",
  "claude-managed-agents-aws-december-2026": "Claude Managed Agents on Amazon Bedrock in preview",
  "google-search-history-training-control-november-2026": "Google Search history and AI training controls",
  "openai-joint-post-quantum-cryptography-december-2026": "OpenAI and partners on post-quantum security migration",
  "anthropic-frontier-safety-pacing-november-2026": "Anthropic CEO on delaying AI training for safety",
  "anthropic-messages-api-rust-migration-november-2026": "Anthropic’s AI-assisted Messages API rewrite in Rust",
  "google-data-agent-simulator-november-2026": "How Google simulates test environments for data agents",
};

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
    title: searchTitles[slug] ?? update.title,
    description: update.summary.split(/(?<=\.)\s/)[0],
    alternates: { canonical: url },
    openGraph: { type: "article", title: update.title, description: update.summary, url, publishedTime: update.date, images: [`/previews/${slug}.png`] },
    twitter: { card: "summary_large_image", images: [`/previews/${slug}.png`] },
  };
}

export default async function UpdatePage({ params }: Props) {
  const { slug } = await params;
  const update = AI_UPDATES.find(u => u.slug === slug);
  if (!update) notFound();
  const subject = update.guideFor ?? update.source;
  const company = subject.includes("Anthropic") ? "Anthropic" : subject.includes("Google") ? "Google" : "OpenAI";
  const brand = company.toLowerCase();
  const format = update.caseStudy ? "Case study" : "Guide";
  const related = AI_UPDATES.filter(u => u.slug !== slug && (u.guideFor ?? u.source).includes(company)).slice(0, 2);
  const schema = {
    "@context": "https://schema.org", "@type": "BlogPosting",
    headline: update.title, description: update.summary,
    datePublished: update.date,
    mainEntityOfPage: `${SITE_URL}/ai-updates/${slug}`,
    author: { "@type": "Organization", name: "Vaslix", url: `${SITE_URL}/about` },
    publisher: { "@id": `${SITE_URL}/#organization` },
    image: SITE_URL + "/previews/" + slug + ".png",
    citation: update.url,
  };
  const trail = { "@context":"https://schema.org", "@type":"BreadcrumbList",
    itemListElement: [
      { "@type":"ListItem", position:1, name:"Home", item:SITE_URL+"/" },
      { "@type":"ListItem", position:2, name:"AI updates", item:SITE_URL+"/ai-updates" },
      { "@type":"ListItem", position:3, name:update.title, item:schema.mainEntityOfPage },
    ],
  };
  return <article className="mx-auto max-w-3xl px-5 pb-20 pt-28 sm:px-8 sm:pt-36">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([schema,trail]) }} />
    <Link href="/ai-updates" className="inline-flex min-h-11 items-center font-semibold text-violet">← All AI updates</Link>
    <header className="mt-8 border-b border-line pb-8">
      <div className="flex items-center gap-3"><img src={`/news-brands/${brand}.ico`} alt={`${company} logo`} width={40} height={40} /><span className="text-sm font-semibold text-ink-soft">{update.guideFor ? `${subject} · ${format} by ${update.source}` : update.source}</span></div>
      <h1 className="mt-6 text-[clamp(32px,5vw,52px)] font-bold leading-[1.1] tracking-tight">{update.title}</h1>
      <p className="mt-5 text-sm leading-relaxed text-ink-mute">{update.pricing ? "Rates effective" : update.guideFor ? `${format} published` : "Announcement"}: <time dateTime={update.date}>{new Date(`${update.date}T00:00:00Z`).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })}</time> · Curated by <Link href="/about" className="underline">Vaslix</Link></p>
    </header>
    <section className="mt-8"><h2 className="text-2xl font-bold">What changed?</h2><p className="mt-4 text-lg leading-relaxed text-ink-soft [overflow-wrap:anywhere]">{update.summary}</p></section>
    <section className="mt-8 rounded-3xl bg-pearl p-6 sm:p-8"><h2 className="text-xl font-bold">What does this mean for your business?</h2><p className="mt-4 text-base leading-relaxed text-ink-soft">{update.takeaway}</p></section>
    <a href={update.url} target="_blank" rel="noopener noreferrer" className="lux-btn lux-btn-ghost mt-8">{update.pricing ? "Check Google Cloud pricing" : update.guideFor ? `Read the ${update.source} ${format.toLowerCase()}` : "Read the official announcement"} ↗</a>
    <p className="mt-5 text-sm leading-relaxed text-ink-mute">AI-assisted briefing based on the linked source. Our take is editorial perspective, not a product test. Independent coverage; no company affiliation.</p>
    {related.length > 0 && <section className="mt-12 border-t border-line pt-8"><h2 className="text-xl font-bold">Related updates</h2><ul className="mt-4 space-y-4">{related.map(u => <li key={u.slug}><Link href={`/ai-updates/${u.slug}`} className="text-lg font-semibold text-violet">{u.title} →</Link></li>)}</ul></section>}
  </article>;
}
