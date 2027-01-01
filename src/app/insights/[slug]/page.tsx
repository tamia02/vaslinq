import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import FadeIn from "@/components/lux/FadeIn";
import RevealLines from "@/components/lux/motion/RevealLines";
import CtaBand from "@/components/lux/sections/CtaBand";
import ArticleToc from "@/components/lux/sections/ArticleToc";
import { businessGuides } from "@/content/business-guides";
import { guideTopic } from "@/content/guideTopic";
import GuideCover from "@/components/lux/GuideCover";
import { ARTICLES, getArticle } from "@/content/insights";
import { BUSINESS, SITE_URL } from "@/lib/site";

const isBusinessGuide = (slug:string) => businessGuides.some(g => g.slug === slug);
function preview(slug:string) {
  return isBusinessGuide(slug) ? "/previews/"+slug+".png" : "/insights/"+slug+"-og.jpg";
}

// Search labels stay concise without changing the visible headlines.
const searchTitles: Record<string, string> = {
  "temporary-jobs-on-a-resume": "Short jobs on a resume are not a red flag",
  "student-resume-format-2027": "Student Resume Format 2027 and Section Order",
  "how-to-list-certifications-on-a-resume": "How to List Certifications on a Resume",
  "free-resume-builders-2027-what-free-means": "Free Resume Builders in 2027 and Hidden Download Fees",
  "how-to-list-freelance-work-on-a-resume": "How to Show Freelance Work on Your Resume",
  "action-verbs-for-resume": "Action Verbs for Stronger Resume Bullets",
  "resume-for-freshers-no-work-experience": "Resume for Freshers Without Work Experience",
  "cold-email-that-gets-a-reply": "Cold Email Examples That Give People a Reason to Reply",
  "find-keywords-in-job-description": "How to Find Keywords in a Job Description",
  "how-long-should-a-resume-be": "How Long Should a Resume Be? Free 1-Page Template",
  "freelancer-invoice-india-gst-fields": "Freelancer Invoice Fields in India With and Without GST",
  "can-ai-search-read-your-website-robots-txt": "Can AI Search Read Your Site? Check robots.txt",
  "save-resume-as-pdf-ats-readable": "How to Save a Resume as a PDF and Check ATS Readability",
  "what-to-put-on-a-resume-with-no-experience": "What to Put on a Student Resume in 2027",
  "website-design-proposal-template": "Free Website Design Proposal Template and Example",
  "resume-hiring-job-market-statistics-2027": "Resume and Hiring Statistics for 2027 With Sources",
  "how-to-list-college-projects-on-resume": "How to List College Projects on a Resume",
  "should-you-apply-with-no-experience-job-advert": "Should You Apply Without the Required Experience?",
  "chatgpt-tailor-resume-job-description": "Using ChatGPT to Tailor a Resume to a Job Description",
  "employment-gap-resume-what-to-write": "How to Explain an Employment Gap on Your Resume",
  "should-a-resume-have-a-photo": "Should Your Resume Have a Photo? A Country Guide",
  "how-to-email-a-resume-to-an-employer": "How to Email a Resume to an Employer",
  "skills-to-put-on-a-resume-for-freshers": "Skills to List on a Fresher Resume With Examples",
  "cover-letter-with-no-experience-what-to-write": "Cover Letter With No Experience | Free Template"
};

const searchDescriptions: Record<string,string> = {
  "ai-voice-agent-vs-human-receptionist": "Compare an AI voice agent with a human receptionist for common enquiries, complex calls and handoffs at clinics, schools and agencies.",
  "can-ai-search-read-your-website-robots-txt": "Check robots.txt and page access for AI crawlers. Learn how to spot blocked pages and keep private content out of search.",
  "chatgpt-tailor-resume-job-description": "Use ChatGPT to compare a job description with your resume. Check every proposed change against your real work before applying.",
  "cold-email-that-gets-a-reply": "Draft a short sales email with an honest opening, a clear question and two useful follow-ups. Includes a free browser tool.",
  "find-keywords-in-job-description": "Identify required skills, repeated phrases and tools in a job description. Use a free keyword finder to check your resume.",
  "free-resume-builders-2027-what-free-means": "Check watermark rules, account requirements and PDF download fees before choosing a free resume builder in 2027.",
  "freelancer-invoice-india-gst-fields": "Review dates, invoice numbers, GST fields and payment details on a sample Indian freelancer invoice. Create a PDF without signing up.",
  "how-to-list-college-projects-on-resume": "Show college projects on your resume with five examples, a clear bullet structure and tips for describing your part in group work.",
  "resume-for-freshers-no-work-experience": "Write your first resume with projects, internships and coursework. Check your skills against a job post with a free tool.",
  "resume-hiring-job-market-statistics-2027": "Explore 12 sourced statistics on resume length, screening software, US job openings and youth unemployment in India.",
  "should-a-resume-have-a-photo": "Should you include a resume photo? Compare hiring conventions by country and see how to lay out a resume without a headshot.",
  "student-resume-format-2027": "Choose section order, margins and type for a student resume. Run three checks before sending your application.",
  "tailor-resume-to-job-post-worked-example": "Follow a fictional digital marketing applicant from job post to tailored resume. Use a free keyword finder to spot relevant skills.",
  "website-design-proposal-template": "Adapt a worked website proposal with five pages, a 14-day schedule, itemised pricing, deposit terms and revision limits.",
  "what-to-put-on-a-resume-with-no-experience": "Use education, projects, volunteering and activities to demonstrate job skills. Includes a free student resume builder.",
};

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const a = getArticle(slug);
  if (!a) return {};
  const url = `${SITE_URL}/insights/${a.slug}`;
  return {
    title: searchTitles[slug] ?? a.title,
    description: searchDescriptions[slug] ?? a.description,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      title: a.title,
      description: a.description,
      url,
      publishedTime: a.published,
      modifiedTime: a.modified,
      authors: [isBusinessGuide(slug) ? "Vaslix" : BUSINESS.founder],
      images: [preview(a.slug)],
    },
    twitter: { card: "summary_large_image", images: [preview(a.slug)] },
  };
}

const fmt = (iso: string) => new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });

// Renders [label](https://...) inside article paragraphs as real links.
function linkify(p: string) {
  return p.split(/(\[[^\]]+\]\(https?:\/\/[^)]+\))/g).map((part, i) => {
    const g = part.match(/^\[([^\]]+)\]\((https?:\/\/[^)]+)\)$/);
    if (!g) return part;
    return (
      <a key={i} href={g[2]} download={g[2].startsWith(SITE_URL + "/downloads/") || undefined} className="font-semibold text-violet underline decoration-violet/40 underline-offset-4 hover:decoration-violet">
        {g[1]}
      </a>
    );
  });
}

export default async function ArticlePage({ params }: Params) {
  const { slug } = await params;
  const a = getArticle(slug);
  if (!a) notFound();
  const url = `${SITE_URL}/insights/${a.slug}`;
  const topic = ARTICLES.filter(x => guideTopic(x.slug) === guideTopic(a.slug));
  const index = topic.indexOf(a);
  const related = [topic[index+1], topic[index-1], ...topic.filter(x => x.cta.href === a.cta.href), ...topic]
    .filter((x,i,items) => x && x !== a && items.indexOf(x) === i).slice(0,2);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: a.title,
        description: a.description,
        image: SITE_URL+preview(a.slug),
        datePublished: a.published,
        dateModified: a.modified ?? a.published,
        author: isBusinessGuide(slug) ? { "@type":"Organization", name:"Vaslix", url:SITE_URL+"/about" } : { "@type": "Person", name: BUSINESS.founder },
        publisher: { "@id": `${SITE_URL}/#organization` },
        mainEntityOfPage: url,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Insights", item: `${SITE_URL}/insights` },
          { "@type": "ListItem", position: 3, name: a.title, item: url },
        ],
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <article>
        <header className="mx-auto max-w-5xl px-6 pt-32 sm:px-8 sm:pt-36">
          <FadeIn hero>
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-[13px] text-ink-mute">
              <Link href="/insights" className="hover:text-violet">Insights</Link>
              <span aria-hidden="true">/</span>
              <span className="font-semibold text-violet">{a.category}</span>
            </nav>
          </FadeIn>
          <RevealLines hero as="h1" className="display mt-5 max-w-4xl text-[clamp(38px,5.4vw,72px)] font-bold" lines={[a.title]} />
          <FadeIn hero delay={200}>
            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-[14px] text-ink-mute">
              <span className="flex items-center gap-2">
                <span className="grid h-8 w-8 place-items-center rounded-full bg-ink text-[12px] font-bold text-white">{isBusinessGuide(slug) ? "V" : "TS"}</span>
                <span className="font-semibold text-ink">{isBusinessGuide(slug) ? "Vaslix" : BUSINESS.founder}</span>
              </span>
              <time dateTime={a.published}>{fmt(a.published)}</time>
              <span>{a.readMins} min read</span>
            </div>
          </FadeIn>
        </header>

        <FadeIn hero delay={300} className="mx-auto mt-10 max-w-6xl px-4 sm:px-8">
          <div className="article-art entry-plate"><GuideCover slug={a.slug} /></div>
        </FadeIn>

        <div className="mx-auto grid max-w-6xl gap-12 px-6 py-16 sm:px-8 lg:grid-cols-12 lg:py-24">
          <aside className="hidden lg:col-span-3 lg:block">
            <ArticleToc items={a.sections.map(({ id, heading }) => ({ id, heading }))} />
          </aside>

          <div className="lg:col-span-8 lg:col-start-5">
            <FadeIn>
              <div className="rounded-[24px] border border-line bg-[color-mix(in_oklab,#5b3df5_7%,#ffffff)] p-6 sm:p-8">
                <p className="lux-eyebrow">Key takeaways</p>
                <ul className="mt-4 space-y-3">
                  {a.takeaways.map((t) => (
                    <li key={t} className="flex gap-3 text-[16px] leading-[1.6] text-ink-soft">
                      <span className="material-symbols-outlined mt-0.5 text-[20px] text-violet" aria-hidden="true">check_circle</span>
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </FadeIn>

            {a.sections.map((s) => (
              <section key={s.id} id={s.id} className="scroll-mt-28 pt-14">
                <FadeIn>
                  <h2 className="text-[clamp(24px,2.6vw,32px)] font-bold tracking-[-0.025em]">{s.heading}</h2>
                </FadeIn>
                {s.paragraphs.map((p, i) => (
                  <FadeIn key={i} delay={60}>
                    <p className="mt-5 text-[18px] leading-[1.8] text-ink-soft">{linkify(p)}</p>
                  </FadeIn>
                ))}
                {s.bullets && (
                  <ul className="mt-6 space-y-3">
                    {s.bullets.map((b, i) => {
                      const [lead, ...rest] = b.split(" — ");
                      return (
                        <FadeIn as="li" key={b} delay={i * 50} className="flex gap-4 rounded-2xl border border-line bg-paper p-4 text-[16.5px] leading-[1.65] text-ink-soft">
                          <span className="mt-1 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-lilac text-[12px] font-bold text-violet">{i + 1}</span>
                          <span>
                            {rest.length ? (
                              <>
                                <strong className="font-semibold text-ink">{lead}</strong> — {rest.join(" — ")}
                              </>
                            ) : (
                              b
                            )}
                          </span>
                        </FadeIn>
                      );
                    })}
                  </ul>
                )}
              </section>
            ))}

            <FadeIn className="mt-14">
              <Link href={a.cta.href} className="lux-btn lux-btn-primary">
                {a.cta.label}
                <span className="material-symbols-outlined arrow text-[18px]" aria-hidden="true">arrow_forward</span>
              </Link>
            </FadeIn>
          </div>
        </div>
      </article>

      <section className="bg-paper py-20 lg:py-28">
        <div className="mx-auto max-w-6xl px-6 sm:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="lux-eyebrow">Keep reading</h2>
            <Link href="/insights" className="font-semibold text-violet">All guides ↗</Link>
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {related.map((r, i) => (
              <FadeIn key={r.slug} delay={i * 80}>
                <Link href={`/insights/${r.slug}`} className="lux-card group flex h-full flex-col overflow-hidden !bg-pearl sm:flex-row">
                  <div className="aspect-[16/9] overflow-hidden sm:aspect-auto sm:w-[45%]">
                    <GuideCover slug={r.slug} />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <span className="text-[12px] font-bold uppercase tracking-[0.14em] text-violet">{r.category}</span>
                    <h3 className="mt-2 text-[19px] font-bold leading-[1.3] tracking-[-0.02em] group-hover:text-violet">{r.title}</h3>
                    <span className="mt-auto pt-4 text-[13px] text-ink-mute">{r.readMins} min read</span>
                  </div>
                </Link>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
