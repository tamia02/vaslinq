import { Metadata } from "next";
import Link from "next/link";
import PrismStage from "@/components/lux/PrismStage";
import ServiceSculpture from "@/components/lux/ServiceSculpture";
import FadeIn from "@/components/lux/FadeIn";
import ContactForm from "@/components/lux/ContactForm";
import WorkShowcase from "@/components/lux/sections/WorkShowcase";
import Showreel from "@/components/lux/sections/Showreel";
import SectionHead from "@/components/lux/sections/SectionHead";
import ContactLinks from "@/components/lux/sections/ContactLinks";
import StepTabs, { type Step } from "@/components/lux/sections/StepTabs";
import { MockCode, MockDashboard, MockShot } from "@/components/lux/demos/Mocks";

export const metadata: Metadata = {
  title: { absolute: "Custom Software Development Company in India | Vaslix" },
  description:
    "Vaslix builds custom ERP systems, CRM software and business apps for Indian manufacturers, contractors and sales teams from Kanpur, Uttar Pradesh.",
  alternates: { canonical: "https://www.vaslix.com" },
};

const PILLARS = [
  {
    href: "/software/erp-development",
    title: "Custom ERP",
    cta: "Explore ERP",
    shape: "block",
    desc: "Connect purchases, inventory, production and site costs.",
  },
  {
    href: "/software/custom-crm",
    title: "CRM software",
    cta: "Explore CRM",
    shape: "crystal",
    desc: "Track enquiries, assign leads and follow up on quotes.",
  },
  {
    href: "/software/mobile-app-development",
    title: "Business apps",
    cta: "Explore apps",
    shape: "ring",
    desc: "Take orders and update field reports from a phone.",
  },
] as const;

const PROCESS: Step[] = [
  {
    icon: "travel_explore",
    title: "Discover",
    desc: "A focused call to map where your team loses hours, leads and revenue — and what to build first.",
    preview: (
      <MockCode
        file="discovery-notes.md"
        lines={["## Goals", "- reply to every lead in < 1 min", "- stop re-typing data into the CRM", "", "## Build first", "- WhatsApp agent + CRM sync", "- founder dashboard"]}
      />
    ),
  },
  {
    icon: "draw",
    title: "Design",
    desc: "A clear blueprint and interface design, scoped with fixed deliverables before a line of code.",
    preview: <MockShot src="/work/aandreamelie.jpg" alt="Interface design example" url="design review · v2" />,
  },
  {
    icon: "terminal",
    title: "Build",
    desc: "We engineer, integrate with your stack and ship in weeks — with demos along the way.",
    preview: (
      <MockCode
        file="agent.ts"
        lines={["export const agent = createAgent({", '  channel: "whatsapp",', "  knowledge: await loadDocs(),", "  onQualified: crm.createDeal,", "  onBooked: calendar.schedule,", "});"]}
      />
    ),
  },
  {
    icon: "rocket_launch",
    title: "Launch & scale",
    desc: "We go live, monitor, tune and extend the system as your business grows.",
    preview: <MockDashboard title="Live since launch" />,
  },
];

const TRUSTED = ["GharLeads", "Online Sallutions", "softwarehub.tech", "Aandré Amelie", "Volvoro", "Kusho", "AARC", "Mother India Convent"];

const FAQS = [
  {
    q: "What custom software does Vaslix build?",
    a: "We build ERP systems for factories and construction sites, CRMs for sales teams, and mobile and web apps. Our team works online from Kanpur, Uttar Pradesh, with businesses across India.",
  },
  {
    q: "Can we start with just one department?",
    a: "Yes. A factory might start with stock and job cards, or a contractor with site purchases. We can connect more teams after the first workflow has been tested.",
  },
  {
    q: "Can your AI agents connect to our CRM and WhatsApp?",
    a: "Yes, we build integrations with WhatsApp Business, CRMs, calendars and email tools. We confirm API access and platform requirements during discovery before agreeing on the integration scope.",
  },
  {
    q: "How much does a custom software or AI project cost?",
    a: "Pricing depends on the features, integrations and support your project needs. After a discovery call, we provide a proposal with the deliverables, price and timeline for your review.",
  },
  {
    q: "How long does it take to launch a project?",
    a: "Smaller AI agent and automation projects can launch in a matter of weeks. Larger software builds need a timeline based on their scope, integrations and review milestones, which we agree with you before development.",
  },
  {
    q: "Do you provide support after launch?",
    a: "We can monitor, tune and extend the systems we build after launch. The proposal sets out the support coverage and ongoing work included in your project.",
  },
];

const FREE_TOOLS = [
  { href: "https://seo.vaslix.com/", name: "SEO Article Writer & Checker", desc: "Paste your article and target keyword, get a draft plus an in-browser SEO check." },
  { href: "https://aeo.vaslix.com/", name: "AI Search Visibility Checker", desc: "Check if ChatGPT, Perplexity and Google AI can technically read your website." },
  { href: "https://repurpose.vaslix.com/", name: "Content Repurposer", desc: "Turn one article or transcript into drafts for LinkedIn, X and more." },
  { href: "https://reply.vaslix.com/", name: "Email Reply Drafter", desc: "Paste the email you received, get a draft reply you can edit and copy." },
  { href: "https://resume.vaslix.com/", name: "Resume & Job Match Helper", desc: "Check how your resume matches a job description and rewrite weak lines." },
  { href: "https://thumb.vaslix.com/", name: "YouTube Thumbnail Creator", desc: "Type your video title and topic, get a 1280 x 720 thumbnail ready to download." },
  { href: "https://video.vaslix.com/", name: "Faceless Video Creator", desc: "Turn your notes into a short narrated video, put together in your browser." },
  { href: "https://invoice.vaslix.com/", name: "Invoice Generator", desc: "Make a clean invoice with optional GST fields and save it as a PDF." },
  { href: "https://offer.vaslix.com/", name: "Sales Offer Builder", desc: "Turn your freelance service into a clear one-page offer." },
  { href: "https://outreach.vaslix.com/", name: "Outreach Email Drafter", desc: "Draft a short, honest first cold email and follow-ups." },
  { href: "https://sales.vaslix.com/", name: "Sales Message Writer", desc: "Write a first sales email and two follow-ups from a few details about your offer." },
];

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    provider: { "@id": "https://www.vaslix.com/#organization" },
    name: "Custom ERP, CRM and business application development",
    serviceType: "Custom software development",
    areaServed: ["Kanpur", "Uttar Pradesh", "India", "Worldwide"],
    description: "Custom ERP, CRM, mobile apps and web software for Indian manufacturers, contractors and service businesses.",
  };

  // FAQPage mirrors the questions answered in the visible FAQ section below.
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <>
      <link rel="preload" as="image" media="(max-width: 480px)" href="/3d/vaslix-prism-540.webp" fetchPriority="high" />
      <link rel="preload" as="image" media="(width > 480px)" imageSrcSet="/3d/vaslix-prism-540.webp 540w, /3d/vaslix-prism-small.webp 760w, /3d/vaslix-prism.webp 1300w" imageSizes="(max-width: 640px) 92vw, 820px" fetchPriority="high" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />

      <section className="studio-hero" aria-labelledby="studio-heading">
        <div className="studio-intro">
          <div className="studio-copy">
            <p className="studio-label">Software development · India</p>
            <h1 id="studio-heading">Custom<br />{" "}software for<br />{" "}<em>your business.</em></h1>
            <p className="studio-description">We build ERP systems, CRMs and mobile apps for manufacturers, construction companies and sales teams across India.</p>
            <div className="studio-actions">
              <a href="#contact" aria-label="Start a project" className="lux-btn lux-btn-primary">
                Start a project
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M12 3v17M4 12l8 8 8-8"/></svg>
              </a>
              <Link href="/work" prefetch={false} className="lux-btn lux-btn-ghost">View our work</Link>
            </div>
          </div>
          <PrismStage />
        </div>
        <div className="studio-clients">
          <p>Selected clients</p>
          <ul>{TRUSTED.map((name) => <li key={name}>{name}</li>)}</ul>
        </div>
      </section>

      <section id="services" className="studio-services mx-auto max-w-[1280px] scroll-mt-20 px-6 sm:px-8">
        <SectionHead eyebrow="Services" lines={[<span key="services">What we <span className="serif-accent">build.</span></span>]} />
          <ul className="mt-8 grid gap-5 md:grid-cols-3">
          {PILLARS.map((s, i) => (
            <FadeIn as="li" key={s.title} delay={i * 80} className="h-full">
              <Link href={s.href} className="studio-service group">
                <ServiceSculpture shape={s.shape} index={i} />
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
                <span>{s.cta} <span aria-hidden="true">↗</span></span>
              </Link>
            </FadeIn>
          ))}
        </ul>
        <nav aria-label="Industry software" className="mt-7 flex flex-wrap justify-center gap-x-7 gap-y-3 text-[15px] font-semibold text-violet">
          <Link className="py-2 hover:underline" href="/software/manufacturing-erp">Manufacturing ERP ↗</Link>
          <Link className="py-2 hover:underline" href="/software/construction-erp">Construction ERP ↗</Link>
          <Link className="py-2 hover:underline" href="/software">All software services ↗</Link>
        </nav>
      </section>

      <WorkShowcase />
      <Showreel />

      {/* ─────────── Process ─────────── */}
      <section className="studio-process mx-auto max-w-6xl px-6 pt-20 sm:px-8 lg:pt-28">
        <SectionHead eyebrow="How we work" lines={["From first call", <span key="launch">to <span className="serif-accent">live product.</span></span>]} />
        <FadeIn className="mt-14">
          <StepTabs steps={PROCESS} />
        </FadeIn>
      </section>

      <section aria-labelledby="local-services" className="studio-local mx-auto max-w-6xl px-6 sm:px-8">
        <div>
          <p className="lux-eyebrow">Our company</p>
          <h2 id="local-services" className="display mt-4 text-[clamp(36px,4.6vw,60px)] font-bold">Based in <span className="serif-accent">Kanpur.</span></h2>
          <p className="mt-4 text-lg text-ink-soft">Working online with teams across Uttar Pradesh and India.</p>
        </div>
        <div>
          <Link href="/software">Software development in Kanpur</Link>
          <Link href="/software/uttar-pradesh">Custom software in Uttar Pradesh</Link>
          <Link href="/website-design-kanpur">Website designer in Kanpur</Link>
          <Link href="/website-design-uttar-pradesh">Website design across Uttar Pradesh</Link>
        </div>
      </section>

      {/* ─────────── Free tools ─────────── */}
      <section id="free-tools" className="mx-auto max-w-6xl px-6 pt-28 sm:px-8 lg:pt-36">
        <SectionHead eyebrow="Free tools" lines={[<span key="tools">Tools for <span className="serif-accent">everyday work.</span></span>]} />
        <ul className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FREE_TOOLS.slice(0, 3).map((tool, i) => (
            <FadeIn as="li" key={tool.href} delay={i * 60} className="h-full">
              <a href={tool.href} target="_blank" rel="noopener" className="lux-card group flex h-full flex-col p-7">
                <h3 className="text-[19px] font-bold tracking-[-0.02em] group-hover:text-violet">{tool.name}</h3>
                <p className="mt-2 flex-1 text-[15px] leading-[1.6] text-ink-mute">{tool.desc}</p>
                <span className="mt-5 inline-flex items-center gap-2 text-[14px] font-semibold text-violet">
                  Open free tool
                  <span className="material-symbols-outlined text-[18px] transition-transform group-hover:translate-x-1" aria-hidden="true">arrow_forward</span>
                </span>
              </a>
            </FadeIn>
          ))}
        </ul>
        <Link href="/tools" className="lux-btn lux-btn-ghost mt-8">View all free tools →</Link>
      </section>

      <section id="faq" aria-labelledby="faq-heading" className="pt-24 lg:pt-32 mx-auto max-w-6xl px-6 pb-28 sm:px-8 lg:pb-36">
        <p className="lux-eyebrow">Frequently asked questions</p>
        <h2 id="faq-heading" className="display mt-4 text-[clamp(32px,4vw,52px)] font-bold">Before we get started</h2>
        <p className="mt-4 text-[14px] text-ink-mute">
          Last updated: <time dateTime="2026-12-20">20 December 2026</time>
        </p>
        <div className="mt-10 divide-y divide-line border-y border-line">
          {FAQS.map((faq) => (
            <details key={faq.q} className="group py-5"><summary className="flex cursor-pointer list-none items-center justify-between gap-5 text-lg font-semibold"><h3>{faq.q}</h3><span aria-hidden="true" className="text-violet group-open:rotate-45">+</span></summary><p className="mt-4 max-w-3xl text-base leading-relaxed text-ink-soft">{faq.a}</p></details>
          ))}
        </div>
      </section>

      {/* ─────────── Contact ─────────── */}
      <section id="contact" className="mx-auto max-w-6xl scroll-mt-28 px-6 pb-28 sm:px-8 lg:pb-36">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-16">
          <div className="contents lg:col-span-5 lg:block">
            <SectionHead
              eyebrow="Contact"
              lines={["Tell us about", <span key="a" className="serif-accent">your project.</span>]}
            />
            <ContactLinks />
          </div>
          <FadeIn delay={100} className="row-start-2 lg:row-start-auto lg:col-span-7">
            <ContactForm />
          </FadeIn>
        </div>
      </section>
    </>
  );
}

