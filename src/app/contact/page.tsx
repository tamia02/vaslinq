import { Metadata } from "next";
import { LogoMark } from "@/components/lux/Logo";
import { EMAIL, CALENDLY } from "@/components/lux/links";
import SectionHead from "@/components/lux/sections/SectionHead";
import ContactLinks from "@/components/lux/sections/ContactLinks";
import Faq, { type QA } from "@/components/lux/sections/Faq";
import ContactForm from "@/components/lux/ContactForm";
import FadeIn from "@/components/lux/FadeIn";

export const metadata: Metadata = {
  title: "Contact Vaslix in Kanpur, Uttar Pradesh",
  description: "Contact Kanpur-based Vaslix for website design, custom software and AI automation. Call +91 92367 93349 or book a discovery call to discuss your project.",
  alternates: { canonical: "https://www.vaslix.com/contact" },
};

const FAQS: QA[] = [
  {
    q: "How is a project priced?",
    a: "Every build is scoped individually. After a short discovery call we send a clear proposal with fixed deliverables and timeline — no hidden fees.",
  },
  {
    q: "Do you build custom software, or only AI bots?",
    a: "Both. Alongside AI agents and automation we design and build SaaS platforms, e-commerce stores, dashboards and interactive websites — see our Work page for live examples.",
  },
  {
    q: "Which languages can the AI agents speak?",
    a: "Our voice and chat agents support English, Hindi, Arabic and regional languages, and handle mixed-language (Hinglish) conversations naturally.",
  },
  {
    q: "Can it connect to the tools we already use?",
    a: "Yes. We integrate with your CRM, calendar, email, WhatsApp Business and other tools so leads and bookings land exactly where your team already works.",
  },
  {
    q: "How long does a project take?",
    a: "Most automation and AI agent projects go live in a matter of weeks. Larger custom software builds are scoped with a clear timeline in your discovery call.",
  },
];

export default function ContactPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="letter-room">
        <div className="studio-frame letter-layout">
          <div className="letter-copy">
            <p className="lux-eyebrow">Contact Vaslix</p>
            <h1>Let’s <span className="serif-accent">talk.</span></h1>
            <p>What would you like to build?</p>
            <div className="envelope-board" aria-hidden="true">
              <div className="envelope">
                <div className="letter"><LogoMark size={54} /><span>Hello!</span></div>
                <div className="folds" />
                <div className="stamp">↗</div>
              </div>
            </div>
            <div className="letter-direct">
              <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
              <a href={CALENDLY} target="_blank" rel="noopener noreferrer">Book a call ↗</a>
            </div>
          </div>
          <ContactForm />
        </div>
      </section>
      <section className="studio-frame contact-directory">
        <h2 className="display">Other ways to <span className="serif-accent">reach us.</span></h2>
        <ContactLinks />
      </section>

      <section className="mx-auto grid max-w-6xl gap-12 px-6 pb-28 sm:px-8 lg:grid-cols-12 lg:pb-36">
        <div className="lg:col-span-4">
          <SectionHead eyebrow="FAQ" lines={["Questions,", <span key="a" className="serif-accent">answered.</span>]} />
        </div>
        <FadeIn className="lg:col-span-8">
          <Faq items={FAQS} />
        </FadeIn>
      </section>
    </>
  );
}
