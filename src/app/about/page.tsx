import { Metadata } from "next";
import KineticBand from "@/components/lux/motion/KineticBand";
import Link from "next/link";
import PrismStage from "@/components/lux/PrismStage";
import CtaBand from "@/components/lux/sections/CtaBand";
import { BUSINESS } from "@/lib/site";

export const metadata: Metadata = {
  title: "About — AI & Software Studio",
  description:
    "Vaslix is an AI agency and software studio founded by Tasmiya Siddiqui, building AI and automation for businesses in India and worldwide.",
  alternates: { canonical: "https://www.vaslix.com/about" },
};

const values = [
  { title: "Design", href: "/software", text: "We sketch the steps a visitor takes from the first click to a purchase or enquiry.", shape:"block" },
  { title: "Conversation", href: "/ai-agents", text: "We build voice and chat agents around the questions your customers actually ask.", shape:"crystal" },
  { title: "Automation", href: "/automation", text: "We connect your inbox, calendar and CRM so a new lead gets a follow-up.", shape:"ring" },
];

export default function AboutPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Tasmiya Siddiqui",
    jobTitle: "Founder & AI Strategist",
    worksFor: { "@type": "Organization", name: "Vaslix" },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="studio-story">
        <div className="studio-frame">
          <div className="about-intro">
            <p className="lux-eyebrow">About Vaslix</p>
            <h1>Made in Kanpur.<br /><span className="serif-accent">Built for you.</span></h1>
            <p>We’re an online design and development studio building websites, custom software and AI agents for teams around the world.</p>
            <Link className="lux-btn lux-btn-primary" href="/work">Explore our work ↗</Link>
          </div>
          <div className="inner-art"><PrismStage shape="mark" /></div>
        </div>
      </section>
      <section className="studio-frame founder-story">
        <div>
          <p className="lux-eyebrow">Meet the founder</p>
          <h2 className="display">{BUSINESS.founder}</h2>
          <p className="text-ink-mute mt-3">Founder &amp; AI strategist</p>
        </div>
        <div>
          <p>Tasmiya founded Vaslix to help small teams spend less time on repetitive work. She starts each project by asking <em>“Where does your team lose time?”</em></p>
          <p>For a property broker, that might mean answering a midnight enquiry. For a school, it could mean keeping track of admissions. The answer shapes what we build.</p>
          <small>MSME registered · {BUSINESS.udyamRegistration}</small>
        </div>
      </section>
      <section className="studio-frame studio-values" aria-label="What we do">
        {values.map(v => (
          <Link key={v.title} href={v.href}>
            <img src={`/3d/vaslix-${v.shape}.webp`} alt="" loading="lazy" width="250" height="250" />
            <h2>{v.title} ↗</h2>
            <p>{v.text}</p>
          </Link>
        ))}
      </section>
      <KineticBand words={["Design", "Build", "Automate", "Worldwide"]} />
      <CtaBand title={<>What could we <span className="font-serif font-normal italic">build together?</span></>} />
    </>
  );
}
