import { Metadata } from "next";
import Link from "next/link";
import Stage3D from "@/components/lux/Stage3D";
import FadeIn from "@/components/lux/FadeIn";
import ContactForm from "@/components/lux/ContactForm";
import TiltCard from "@/components/fx/TiltCard";
import RevealLines from "@/components/lux/motion/RevealLines";
import Magnetic from "@/components/lux/motion/Magnetic";
import WorkShowcase from "@/components/lux/sections/WorkShowcase";
import Showreel from "@/components/lux/sections/Showreel";
import GlobalHello from "@/components/lux/sections/GlobalHello";
import Worldwide from "@/components/lux/sections/Worldwide";
import ClientStories from "@/components/lux/sections/ClientStories";
import SectionHead from "@/components/lux/sections/SectionHead";
import CtaBand from "@/components/lux/sections/CtaBand";
import ContactLinks from "@/components/lux/sections/ContactLinks";
import CountUp from "@/components/lux/motion/CountUp";
import KineticBand from "@/components/lux/motion/KineticBand";
import { CALENDLY } from "@/components/lux/links";
import StepTabs, { type Step } from "@/components/lux/sections/StepTabs";
import { MockCode, MockDashboard, MockShot } from "@/components/lux/demos/Mocks";

export const metadata: Metadata = {
  title: { absolute: "Website Design & Software Development in Kanpur | Vaslix" },
  description:
    "Kanpur-based Vaslix builds business websites, e-commerce stores, custom software and AI automation. Serving Kanpur and Uttar Pradesh. Discuss your project.",
  alternates: { canonical: "https://www.vaslix.com" },
};

const CAPABILITIES = [
  "Custom Software",
  "SaaS Platforms",
  "AI WhatsApp Agents",
  "AI Voice Agents",
  "CRM Automation",
  "E-commerce Builds",
  "Lead Generation",
  "3D Web Experiences",
];

const PILLARS = [
  {
    n: "01",
    href: "/software",
    title: "Custom Software & SaaS",
    cta: "Explore software",
    icon: "deployed_code",
    desc: "Web apps, SaaS platforms, dashboards and premium storefronts — engineered around how your business actually works.",
    points: ["SaaS & dashboards", "E-commerce", "3D websites"],
  },
  {
    n: "02",
    href: "/ai-agents",
    title: "AI Chat & Voice Agents",
    cta: "Explore AI agents",
    icon: "graphic_eq",
    desc: "WhatsApp, website and voice agents that answer, qualify and book around the clock — in Hindi, English, Arabic and more.",
    points: ["WhatsApp AI", "Voice calling", "Website chatbot"],
  },
  {
    n: "03",
    href: "/automation",
    title: "Business Automation",
    cta: "Explore automation",
    icon: "account_tree",
    desc: "Follow-ups, CRM sync, onboarding, lead pipelines and reporting — the busywork, handled by systems instead of people.",
    points: ["CRM & pipelines", "Lead gen", "AI content"],
  },
];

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
    q: "Do you offer website design and software development in Kanpur?",
    a: "Yes. Vaslix is based in Kanpur, Uttar Pradesh and builds business websites, e-commerce stores, custom software and AI automation. We also work remotely with businesses elsewhere in Uttar Pradesh and across India.",
  },
  {
    q: "What does Vaslix build for businesses?",
    a: "Vaslix builds custom websites, SaaS platforms, e-commerce stores, AI chat and voice agents, and business automations. Each project is scoped around your workflows and the tools your team uses.",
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

const PROMISES = [
  { big: "13+", label: "Products & experiences shipped for clients" },
  { big: "7", label: "Industries served — SaaS, retail, finance, health, education & more" },
  { big: "24/7", label: "AI agents that never miss a lead or a customer" },
  { big: "3+", label: "Languages our agents speak — Hindi, English, Arabic" },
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
    name: "Custom Software & AI Automation",
    serviceType: "AI agency",
    areaServed: ["Kanpur", "Uttar Pradesh", "India", "Worldwide"],
    description: "Website design, custom software, SaaS platforms and AI automation from Kanpur-based Vaslix, serving Uttar Pradesh and worldwide.",
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* ─────────── Hero ─────────── */}
      <section className="relative isolate pt-32 sm:pt-36 lg:min-h-[100svh] lg:pt-28">
        <div aria-hidden="true" className="lux-halo -z-10" />
        <div aria-hidden="true" className="lux-grid -z-10" />

        <div className="mx-auto grid max-w-6xl items-center gap-6 px-6 sm:px-8 lg:min-h-[calc(100svh-7rem)] lg:grid-cols-12">
          <div className="lg:col-span-6">
            <FadeIn hero>
              <GlobalHello />
            </FadeIn>
            <RevealLines
              hero
              as="h1"
              className="display mt-7 text-[clamp(44px,6.2vw,84px)] font-bold"
              delay={0.1}
              lines={[
                <span key="loc" className="mb-4 block text-[15px] font-semibold tracking-[0.02em] text-violet sm:text-[16px]">
                  Custom software · Websites · AI automation
                </span>,
                "Custom software",
                "& AI that runs",
                <span key="a" className="serif-accent text-[1.08em]">while you sleep.</span>,
              ]}
            />
            <FadeIn hero delay={450}>
              <p className="mt-6 max-w-lg text-[18px] leading-[1.65] text-ink-soft">
                Vaslix builds websites, SaaS platforms and AI systems around how your business works.
                From your first storefront to agents that answer, qualify and book — we turn ambitious
                ideas into products your team and customers can use.
              </p>
            </FadeIn>
            <FadeIn hero delay={550} className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Magnetic>
                <a href={CALENDLY} target="_blank" rel="noopener noreferrer" className="lux-btn lux-btn-primary w-full sm:w-auto">
                  Book a discovery call
                  <span className="material-symbols-outlined arrow text-[18px]" aria-hidden="true">arrow_forward</span>
                </a>
              </Magnetic>
              <Link href="/work" className="lux-btn lux-btn-ghost">
                View our work
              </Link>
            </FadeIn>
            <FadeIn hero delay={650} className="mt-10">
              <p className="text-[12px] font-bold uppercase tracking-[0.18em] text-ink-mute">Trusted by founders &amp; brands</p>
              <ul className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2">
                {TRUSTED.map((n) => (
                  <li key={n} className="text-[16px] font-bold tracking-[-0.02em] text-ink/70 transition-colors hover:text-violet">
                    {n}
                  </li>
                ))}
              </ul>
            </FadeIn>
          </div>

          <div className="relative order-first -mb-4 h-[300px] sm:h-[420px] lg:order-none lg:col-span-6 lg:mb-0 lg:h-[640px]">
            <Stage3D
              scene="hero"
              shape="knot"
              className="absolute inset-0 lg:-left-10 lg:-right-10"
              label="Iridescent glass sculpture with orbiting spheres representing AI agents"
            />
            <FadeIn hero delay={900} className="absolute left-0 top-10 hidden sm:block">
              <div className="lux-glass flex items-center gap-3 rounded-2xl px-4 py-3">
                <span className="lux-icon !h-10 !w-10 !rounded-xl">
                  <span className="material-symbols-outlined text-[20px]" aria-hidden="true">bolt</span>
                </span>
                <div>
                  <div className="text-[13px] text-ink-mute">New lead</div>
                  <div className="text-[15px] font-semibold">Qualified &amp; booked</div>
                </div>
              </div>
            </FadeIn>
            <FadeIn hero delay={1050} className="absolute bottom-12 right-2 hidden sm:block">
              <div className="lux-glass flex items-center gap-3 rounded-2xl px-4 py-3">
              
  <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-violet opacity-60" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-violet" />
                </span>
                <div className="text-[14px] font-semibold">Voice agent · live call</div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ─────────── Capability marquee ─────────── */}
      <section aria-label="Capabilities" className="border-y border-line bg-paper/60 py-7">
        <div className="lux-marquee">
          {[0, 1].map((k) => (
            <ul key={k} className="lux-marquee-track" aria-hidden={k === 1}>
              {CAPABILITIES.map((c) => (
                <li key={c} className="flex items-center gap-4 whitespace-nowrap text-[17px] font-semibold tracking-[-0.01em] text-ink-soft">
                  <span className="text-violet" aria-hidden="true">✦</span>
                  {c}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </section>

      {/* ─────────── Showreel ─────────── */}
      <Showreel />

      <section aria-labelledby="local-services" className="mx-auto max-w-6xl px-6 pt-20 sm:px-8">
        <p className="lux-eyebrow">Based in Kanpur · Serving Uttar Pradesh</p>
        <h2 id="local-services" className="mt-4 text-[clamp(28px,3.5vw,44px)] font-bold tracking-tight">An IT partner for your website and business software.</h2>
        <p className="mt-5 max-w-3xl leading-relaxed text-ink-soft">From a shop taking its first enquiries online to a business replacing spreadsheets with custom software, we scope the build around how your team works. Start with a website, then connect payments, your CRM or AI follow-ups when you need them.</p>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {[
            { href: "/website-design-kanpur", title: "Website designer in Kanpur", text: "Business websites, storefronts and enquiry flows, built by a Kanpur-based studio." },
            { href: "/software", title: "Software development in Kanpur", text: "Custom SaaS, dashboards and CRM systems for your business workflows." },
            { href: "/website-design-uttar-pradesh", title: "Website design across Uttar Pradesh", text: "Remote discovery, design reviews and launches from our Kanpur base." },
          ].map((service) => <Link key={service.href} href={service.href} className="lux-card p-6 transition-colors hover:border-violet"><h3 className="text-lg font-semibold">{service.title}</h3><p className="mt-3 leading-relaxed text-ink-mute">{service.text}</p><span className="mt-4 block font-semibold text-violet">Explore service →</span></Link>)}
        </div>
      </section>

      {/* ─────────── What we do ─────────── */}
      <section id="services" className="mx-auto max-w-6xl scroll-mt-28 px-6 py-28 sm:px-8 lg:py-36">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <SectionHead eyebrow="What we do" lines={["One studio.", <>Three ways we <span key="a" className="serif-accent">multiply</span> you.</>]} />
          </div>
          <FadeIn delay={100} className="lg:col-span-5">
            <p className="text-[18px] leading-[1.65] text-ink-soft">
              We build systems that save time, increase revenue and automate operations — engineered for
              your workflows, never templates.
            </p>
          </FadeIn>
        </div>

        <ul className="mt-16 grid gap-6 md:grid-cols-3">
          {PILLARS.map((s, i) => (
            <FadeIn as="li" key={s.title} delay={i * 80} className="h-full">
              <TiltCard max={5} className="lux-card group flex h-full flex-col p-8 sm:p-9">
                <div className="flex items-start justify-between">
                  <span className="lux-icon">
                    <span className="material-symbols-outlined text-[28px]" aria-hidden="true">{s.icon}</span>
                  </span>
                  <span className="font-serif text-[28px] italic text-ink-mute/70">{s.n}</span>
                </div>
                <h3 className="mt-10 text-[24px] font-bold tracking-[-0.02em]">{s.title}</h3>
                <p className="mt-3 flex-1 leading-[1.65] text-ink-mute">{s.desc}</p>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {s.points.map((pt) => (
                    <li key={pt} className="rounded-full bg-pearl px-3 py-1 text-[12px] font-medium text-ink-soft">{pt}</li>
                  ))}
                </ul>
                <Link href={s.href} className="mt-8 inline-flex items-center gap-2 text-[15px] font-semibold text-violet">
                  {s.cta}
                  <span className="material-symbols-outlined text-[18px] transition-transform group-hover:translate-x-1" aria-hidden="true">arrow_forward</span>
                </Link>
              </TiltCard>
            </FadeIn>
          ))}
        </ul>
      </section>

      {/* ─────────── Work (pinned horizontal rail) ─────────── */}
      <WorkShowcase />

      {/* ─────────── Promises strip ─────────── */}
      <section aria-label="What you can expect" className="mx-auto max-w-6xl px-6 py-24 sm:px-8">
        <ul className="grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-4">
          {PROMISES.map((p, i) => (
            <FadeIn as="li" key={p.big} delay={i * 70} className="border-l border-line pl-6">
              <div className="display text-[clamp(40px,4.5vw,60px)] font-bold text-ink"><CountUp value={p.big} /></div>
              <p className="mt-3 max-w-[220px] text-[15px] leading-[1.55] text-ink-mute">{p.label}</p>
            </FadeIn>
          ))}
        </ul>
      </section>

      <Worldwide />

      <KineticBand words={["Design", "Build", "Automate", "Scale"]} />

      {/* ─────────── Client stories ─────────── */}
      <ClientStories />

      {/* ─────────── Process ─────────── */}
      <section className="mx-auto max-w-6xl px-6 pt-28 sm:px-8 lg:pt-36">
        <SectionHead eyebrow="How we work" lines={["From first call", <>to <span key="a" className="serif-accent">live product.</span></>]} />
        <FadeIn className="mt-14">
          <StepTabs steps={PROCESS} />
        </FadeIn>
      </section>

      {/* ─────────── Local + product band ─────────── */}
      <section className="mx-auto grid max-w-6xl gap-6 px-6 pt-28 sm:px-8 lg:pt-36">
        <FadeIn>
          <Link href="/work" className="lux-card group flex h-full flex-col p-8 sm:p-10">
            <span className="lux-icon">
              <span className="material-symbols-outlined text-[28px]" aria-hidden="true">rocket_launch</span>
            </span>
            <p className="lux-eyebrow mt-8">Proof, not promises</p>
            <h2 className="mt-3 text-[26px] font-bold tracking-[-0.02em]">Every product we build is live</h2>
            <p className="mt-3 flex-1 leading-[1.65] text-ink-mute">
              SaaS platforms, marketplaces, storefronts and AI agents — see what we&apos;ve shipped for founders and brands.
            </p>
            <span className="mt-6 inline-flex items-center gap-2 font-semibold text-violet">
              View our work
              <span className="material-symbols-outlined text-[18px] transition-transform group-hover:translate-x-1" aria-hidden="true">arrow_forward</span>
            </span>
          </Link>
        </FadeIn>
      </section>

      {/* ─────────── Free tools ─────────── */}
      <section id="free-tools" className="mx-auto max-w-6xl px-6 pt-28 sm:px-8 lg:pt-36">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <SectionHead eyebrow="Free tools" lines={["Free tools,", <>no <span key="a" className="serif-accent">sign-up.</span></>]} />
          </div>
          <FadeIn delay={100} className="lg:col-span-5">
            <p className="text-[18px] leading-[1.65] text-ink-soft">
              Small utilities we built and run ourselves. Free, no account, and we do not store what you type.
            </p>
          </FadeIn>
        </div>
        <ul className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FREE_TOOLS.map((tool, i) => (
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
      </section>

      <CtaBand />

      <section className="mx-auto max-w-6xl px-6 pb-20 sm:px-8"><div className="lux-card p-8 sm:p-10"><p className="lux-eyebrow">Free tools by Vaslix</p><h2 className="mt-4 text-[30px] font-bold tracking-tight">Try a tool before your next project.</h2><p className="mt-4 max-w-3xl leading-relaxed text-ink-soft">Build a resume, check an article, prepare an invoice or draft your next customer reply. Pick the tool for the task and review the result before sharing it.</p><Link href="/tools" className="lux-btn lux-btn-ghost mt-6">Explore the toolkit →</Link></div></section>

      <section id="faq" aria-labelledby="faq-heading" className="mx-auto max-w-6xl px-6 pb-28 sm:px-8 lg:pb-36">
        <p className="lux-eyebrow">Frequently asked questions</p>
        <h2 id="faq-heading" className="display mt-4 text-[clamp(32px,4vw,52px)] font-bold">What should you know before we build?</h2>
        <p className="mt-4 text-[14px] text-ink-mute">
          Last updated: <time dateTime="2026-11-21">21 November 2026</time>
        </p>
        <div className="mt-10 divide-y divide-line border-y border-line">
          {FAQS.map((faq) => (
            <article key={faq.q} className="py-7">
              <h3 className="text-[20px] font-semibold tracking-[-0.02em]">{faq.q}</h3>
              <p className="mt-3 max-w-3xl leading-[1.7] text-ink-mute">{faq.a}</p>
            </article>
          ))}
        </div>
      </section>

      {/* ─────────── Contact ─────────── */}
      <section id="contact" className="mx-auto max-w-6xl scroll-mt-28 px-6 pb-28 sm:px-8 lg:pb-36">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-20">
          <div className="lg:col-span-5">
            <SectionHead
              eyebrow="Contact"
              lines={["Let's build your", <span key="a" className="serif-accent">unfair advantage.</span>]}
              sub="Ready to transform your business with custom software and AI? Let's discuss your roadmap."
            />
            <ContactLinks />
          </div>
          <FadeIn delay={100} className="lg:col-span-7">
            <ContactForm />
          </FadeIn>
        </div>
      </section>
    </>
  );
}


