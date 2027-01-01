import { worksheets } from "@/content/worksheets";
import { Metadata } from "next";
import PageHero from "@/components/lux/sections/PageHero";
import CtaBand from "@/components/lux/sections/CtaBand";
import FadeIn from "@/components/lux/FadeIn";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Free ERP, BOQ, CRM, Resume and SEO Tools",
  description:
    "Create a BOQ, check contractor bills, plan ERP costs or estimate inventory and CRM returns. Explore free resume, SEO and creative tools from Vaslix.",
  alternates: { canonical: `${SITE_URL}/tools` },
};

type Tool = { name: string; href: string; desc: string; extra?: { label: string; href: string } };

// Descriptions recovered from the previously live /tools page (Google crawl, 25 Nov 2026).
const GROUPS: { title: string; tools: Tool[] }[] = [
  { title: "Construction, ERP and CRM", tools: worksheets.map(t => ({ name:t.name, href:"/tools/"+t.slug, desc:t.description })) },
  {
    title: "Careers",
    tools: [
      {
        name: "Resume Maker & Job Keyword Finder",
        href: "https://resume.vaslix.com/",
        desc: "Build a resume, find terms in a job description and check which ones your resume covers. Download a PDF and review every detail before applying.",
        extra: { label: "Read the resume tailoring guide", href: "https://resume.vaslix.com/guide.html" },
      },
    ],
  },
  {
    title: "Search & content",
    tools: [
      { name: "SEO Article Writer & Checker", href: "https://seo.vaslix.com/", desc: "Check an article against a target keyword and review on-page suggestions with evidence. Use the findings to improve the draft, not as a ranking guarantee." },
      { name: "AI Search Visibility Checker", href: "https://aeo.vaslix.com/", desc: "Review technical signals that help AI search systems read a website and work through a prioritised fix list." },
      { name: "Content Repurposer", href: "https://repurpose.vaslix.com/", desc: "Turn an article, transcript or notes into social posts, a short video script or a newsletter blurb. Check the drafts against your source before publishing." },
    ],
  },
  {
    title: "Business",
    tools: [
      { name: "Email Reply Drafter", href: "https://reply.vaslix.com/", desc: "Prepare customer email reply drafts from the message and your own notes. Review commitments and send the response yourself." },
      { name: "Invoice Generator", href: "https://invoice.vaslix.com/", desc: "Prepare an invoice with GST-related fields and save it as a PDF. Review tax details and totals for your business before issuing it." },
      { name: "Sales Offer Builder", href: "https://offer.vaslix.com/", desc: "Define a freelance service offer: the customer problem, outcome, deliverables, price and terms." },
      { name: "Outreach Email Drafter", href: "https://outreach.vaslix.com/", desc: "Draft an introductory email and follow-ups using a real observation about a prospect. The tool drafts messages; it does not send them." },
      { name: "Sales Message Writer", href: "https://sales.vaslix.com/", desc: "Draft sales emails, follow-ups and short social messages from your offer details. Review the copy and choose where to send it." },
    ],
  },
  {
    title: "Creative",
    tools: [
      { name: "YouTube Thumbnail Creator", href: "https://thumb.vaslix.com/", desc: "Create a thumbnail concept from a video title and topic, with a background and title composition ready to review and download." },
      { name: "Faceless Video Creator", href: "https://video.vaslix.com/", desc: "Turn an idea into a short narrated video with AI visuals and voice. Check the story, imagery and output before sharing it." },
    ],
  },
];

export default function ToolsPage() {
  const tools = GROUPS.flatMap(group => group.tools);
  const list = {
    "@context": "https://schema.org", "@type": "ItemList",
    name: "Free Vaslix tools", url: SITE_URL + "/tools",
    itemListElement: tools.map(({name, href}, i) => ({
      "@type": "ListItem", position: i + 1, name, url: new URL(href, SITE_URL).href,
    })),
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(list) }} />
      <PageHero
        eyebrow="The Vaslix toolkit"
        lines={["Small tools.", <span key="a" className="serif-accent">Useful head starts.</span>]}
        sub="Check a running bill, budget for software or build a resume. Explore our free browser-based tools, each designed around a specific task."
      />

      <section className="mx-auto max-w-6xl px-6 pt-12 sm:px-8">
        <p className="max-w-3xl text-[15px] leading-[1.6] text-ink-mute">
          AI features may have usage limits. Check each tool&apos;s notices before sharing information, and review its output before relying on it.
        </p>
      </section>

      {GROUPS.map((g) => (
        <section key={g.title} className="mx-auto max-w-6xl px-6 pt-14 sm:px-8">
          <h2 className="display text-[clamp(26px,3vw,36px)] font-bold">{g.title}</h2>
          <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {g.tools.map((t, i) => (
              <FadeIn as="li" key={t.href} delay={i * 60} className="h-full">
                <div className="lux-card group flex h-full flex-col p-7 pr-14 sm:pr-7">
                  <h3 className="text-[19px] font-bold tracking-[-0.02em]">
                    <a href={t.href} target="_blank" rel="noopener" className="hover:text-violet">{t.name}</a>
                  </h3>
                  <p className="mt-2 flex-1 text-[15px] leading-[1.6] text-ink-mute">{t.desc}</p>
                  {t.extra && (
                    <a href={t.extra.href} target="_blank" rel="noopener" className="mt-4 text-[14px] font-semibold text-violet">{t.extra.label}</a>
                  )}
                  <a href={t.href} target="_blank" rel="noopener" className="mt-5 inline-flex items-center gap-2 text-[14px] font-semibold text-violet">
                    Open
                    <span className="material-symbols-outlined text-[18px] transition-transform group-hover:translate-x-1" aria-hidden="true">arrow_forward</span>
                  </a>
                </div>
              </FadeIn>
            ))}
          </ul>
        </section>
      ))}

      <div className="max-sm:[&_p]:pr-14">
      <CtaBand
        title={<>Need a tool built for <span className="font-serif font-normal italic">your team?</span></>}
        sub="These tools are starting points for individual tasks. For staff access, CRM integration or a workflow built around your business, explore our custom software services."
      />
      </div>
    </>
  );
}

// The student resume builder belongs in the same group as the resume maker above.
GROUPS.find((g) => g.title === "Careers")?.tools.push({
    name: "Resume Builder for Students",
    href: "https://resume.vaslix.com/resume-builder-for-students/",
    desc: "A guided start for students and freshers with no work experience: education, projects and skills first, then a clean single-column PDF. Free, no account needed.",
});
