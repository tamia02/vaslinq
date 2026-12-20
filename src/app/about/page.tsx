import { Metadata } from "next";
import KineticBand from "@/components/lux/motion/KineticBand";
import Link from "next/link";
import PrismStage from "@/components/lux/PrismStage";
import CtaBand from "@/components/lux/sections/CtaBand";
import { BUSINESS } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Our Custom Software Company in Kanpur",
  description:
    "Founded by Tasmiya Siddiqui in Kanpur, Vaslix develops ERP, CRM and business apps for manufacturing, construction and service teams across India.",
  alternates: { canonical: "https://www.vaslix.com/about" },
};

const values = [
  { title: "Operations", href: "/software/erp-development", text: "We map stock movements, approvals and costs before building your ERP.", shape:"block" },
  { title: "Sales", href: "/software/custom-crm", text: "We design a CRM around how your team handles leads and quotations.", shape:"crystal" },
  { title: "Field work", href: "/software/mobile-app-development", text: "We build apps for staff who need to log orders and updates on the move.", shape:"ring" },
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
            <p>We’re a custom software company building ERP systems, CRMs and apps for businesses across India. We also design websites and integrate AI tools.</p>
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
          <p>For a factory, that might mean tracing material sent out for job work. For a contractor, it could mean reconciling site measurements before billing. The answer shapes what we build.</p>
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
