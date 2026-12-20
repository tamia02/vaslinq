"use client";

import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { LogoMark, Wordmark } from "./Logo";
import { WORDMARK_PATH, WORDMARK_VIEWBOX } from "./brandPaths";
import Magnetic from "./motion/Magnetic";
import { CALENDLY, EMAIL, WHATSAPP } from "./links";
import { addressLine, BUSINESS } from "@/lib/site";
import { COUNTRIES } from "./countries";

const COLUMNS = [
  {
    title: "Services",
    links: [
      { href: "/software", label: "Custom software" },
      { href: "/software/erp-development", label: "ERP development" },
      { href: "/software/custom-crm", label: "CRM development" },
      { href: "/software/mobile-app-development", label: "Business apps" },
      { href: "/website-design-kanpur", label: "Website Design in Kanpur" },
      { href: "/website-design-uttar-pradesh", label: "Website Design in Uttar Pradesh" },
      { href: "/ai-agents", label: "AI Chat & Voice Agents" },
      { href: "/automation", label: "Business Automation" },
    ],
  },
  {
    title: "Studio",
    links: [
      { href: "/work", label: "Work" },
      { href: "/tools", label: "Free Tools" },
      { href: "/about", label: "About" },
      { href: "/insights", label: "Insights" },
      { href: "/ai-updates", label: "AI Updates & Newsletter" },
      { href: "/contact", label: "Contact" },
      { href: "/privacy-policy", label: "Privacy Policy" },
      { href: "/terms", label: "Terms & Conditions" },

    ],
  },
  {
    title: "Connect",
    links: [
      { href: WHATSAPP, label: "WhatsApp" },
      { href: CALENDLY, label: "Book a call" },
      { href: "https://www.linkedin.com/company/vaslix", label: "LinkedIn" },
      { href: "https://clutch.co/profile/vaslix", label: "Clutch" },
    ],
  },
];

function IndiaClock() {
  const [now, setNow] = useState<string | null>(null);
  useEffect(() => {
    const fmt = () =>
      new Intl.DateTimeFormat("en-IN", { hour: "2-digit", minute: "2-digit", hour12: true, timeZone: "Asia/Kolkata" }).format(new Date());
    setNow(fmt());
    const t = setInterval(() => setNow(fmt()), 30_000);
    return () => clearInterval(t);
  }, []);
  return <span className="tabular-nums">{now ?? "--:--"} IST</span>;
}

/* Directory badges: plain followed links, only for listings that exist or are submitted. */
const LISTED_ON: { name: string; href: string; src: string; alt: string; w: number; h: number; srcSet?: string }[] = [
  { name: "Best-AI.org", href: "https://best-ai.org", src: "https://best-ai.org/images/badge-best-ai-org.png", srcSet: "https://best-ai.org/images/badge-best-ai-org.png 1x, https://best-ai.org/images/badge-best-ai-org@2x.png 2x", alt: "Listed on Best-AI.org", w: 200, h: 48 },
  { name: "TechBehemoths", href: "https://techbehemoths.com/company/vaslix", src: "https://cdn.techbehemoths.com/public/static/validation/tb-verified-logo.svg", alt: "Vaslix on TechBehemoths", w: 150, h: 40 },
  { name: "ToolPilot", href: "https://www.toolpilot.ai", src: "https://www.toolpilot.ai/cdn/shop/files/f-w.png", alt: "Featured on ToolPilot", w: 182, h: 40 },
  { name: "Dang.ai", href: "https://dang.ai", src: "https://assets.dang.ai/badges/dang-verified-light.png", alt: "Verified on DANG!", w: 111, h: 40 },
  { name: "Fazier", href: "https://fazier.com", src: "https://fazier.com/api/v1//public/badges/launch_badges.svg?badge_type=featured&theme=light", alt: "Featured on Fazier", w: 169, h: 40 },
];

export default function LuxFooter() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const [copied, setCopied] = useState(false);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const markY = useTransform(scrollYProgress, [0.3, 1], ["40%", "0%"]);
  const glow = useTransform(scrollYProgress, [0.2, 1], [0.2, 1]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <footer ref={ref} className="relative isolate overflow-hidden border-t border-line bg-paper">
      {/* aurora glow rising from the bottom */}
      <motion.div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 -z-10 h-[70%]"
        style={{
          opacity: reduced ? 1 : glow,
          background:
            "radial-gradient(60% 70% at 50% 100%, rgba(91,61,245,0.28), transparent 70%), radial-gradient(35% 50% at 15% 100%, rgba(167,139,250,0.3), transparent 70%), radial-gradient(35% 50% at 85% 100%, rgba(58,34,199,0.22), transparent 70%)",
        }}
      />
      <div aria-hidden="true" className="lux-grid -z-10 opacity-70" />

      {/* Big CTA */}
      <div className="mx-auto max-w-6xl px-6 pt-24 sm:px-8 lg:pt-32">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="lux-eyebrow">Start a project</p>
            <h2 className="display mt-5 text-[clamp(44px,7vw,104px)] font-bold">
              Have an idea?
              <br />
              <span className="serif-accent">Let&apos;s build it.</span>
            </h2>
          </div>
          <Magnetic strength={0.4}>
            <a
              href={CALENDLY}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative grid h-40 w-40 shrink-0 place-items-center rounded-full bg-ink text-center text-[15px] font-semibold text-white shadow-[0_30px_60px_-20px_rgba(17,14,36,0.6)] transition-colors duration-500 hover:bg-violet sm:h-48 sm:w-48"
            >
              <span className="relative z-10 flex flex-col items-center gap-2">
                <span className="material-symbols-outlined text-[28px] transition-transform duration-500 group-hover:-rotate-45" aria-hidden="true">arrow_forward</span>
                <span className="max-w-28 leading-tight sm:max-w-none">Book a discovery call</span>
              </span>
            </a>
          </Magnetic>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-y border-line py-7 sm:flex-row sm:items-center sm:justify-between">
          <button
            type="button"
            onClick={copy}
            className="group flex items-center gap-3 text-left text-[clamp(20px,2.4vw,30px)] font-semibold tracking-[-0.02em] transition-colors hover:text-violet"
            aria-label={`Copy ${EMAIL}`}
          >
            {EMAIL}
            <span className="grid h-10 w-10 place-items-center rounded-full border border-line text-ink-mute transition-colors group-hover:border-violet group-hover:text-violet">
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">{copied ? "check" : "content_copy"}</span>
            </span>
            <span className={`text-[14px] font-medium text-violet transition-opacity ${copied ? "opacity-100" : "opacity-0"}`} aria-live="polite">
              {copied ? "Copied" : ""}
            </span>
          </button>
          <div className="flex items-center gap-5 text-[14px] text-ink-mute">
            <span className="flex items-center gap-2 rounded-full border border-line bg-paper/80 px-4 py-2 font-medium text-ink">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#22c55e] opacity-60" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#22c55e]" />
              </span>
              Available for new projects
            </span>
            <span className="hidden sm:inline">
              India · <IndiaClock />
            </span>
          </div>
        </div>
      </div>

      {/* Links */}
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-16 sm:px-8 md:grid-cols-[1.4fr_repeat(3,1fr)]">
        <div>
          <Link href="/" className="inline-flex items-center gap-2.5" aria-label="Vaslix home">
            <LogoMark size={38} />
            <Wordmark className="text-[25px] text-ink" />
          </Link>
          <p className="mt-5 max-w-xs leading-relaxed text-ink-mute">
            Custom ERP, CRM and business apps. Built in Kanpur for teams across India.
          </p>
          <ul className="mt-6 flex items-center gap-2" aria-label="Countries we serve">
            {COUNTRIES.map((c) => (
              <li key={c.code}>
                <img
                  loading="lazy"
                  src={`/flags/${c.code}.svg`}
                  alt={c.name}
                  title={c.name}
                  width={28}
                  height={21}
                  className="h-[21px] w-7 rounded-[4px] object-cover shadow-[0_0_0_1px_rgba(17,14,36,0.08)] transition-transform hover:-translate-y-0.5"
                />
              </li>
            ))}
          </ul>
          <address className="mt-5 space-y-1 text-[14px] not-italic leading-relaxed text-ink-soft">
            <p>{addressLine()}</p>
            <p>Online services only · No walk-in office</p>
            <p>Founder: {BUSINESS.founder}</p>
            <p className="pt-2 font-semibold">MSME / Udyam Registered</p>
            <p>{BUSINESS.udyamRegistration}</p>
            <a href={`mailto:${BUSINESS.email}`} className="block break-all hover:text-violet">{BUSINESS.email}</a>
            <a href={`mailto:${BUSINESS.personalEmail}`} className="block break-all hover:text-violet">{BUSINESS.personalEmail}</a>
            <a href={`tel:${BUSINESS.phone.replace(/-/g, "")}`} className="flex items-center gap-2 hover:text-violet">
              <span className="material-symbols-outlined text-[18px] text-violet" aria-hidden="true">call</span>
              {BUSINESS.phoneDisplay}
            </a>
          </address>
        </div>
        {COLUMNS.map((col) => (
          <nav key={col.title} aria-label={col.title}>
            <h3 className="text-[12px] font-bold uppercase tracking-[0.16em] text-ink-mute">{col.title}</h3>
            <ul className="mt-5 space-y-3">
              {col.links.map((l) => {
                const cls = "group inline-flex items-center gap-1.5 text-[15px] font-medium text-ink transition-colors hover:text-violet";
                const inner = (
                  <>
                    <span className="relative">
                      {l.label}
                      <span className="absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-violet transition-transform duration-300 group-hover:scale-x-100" />
                    </span>
                  </>
                );
                return (
                  <li key={l.label}>
                    {l.href.startsWith("/") ? (
                      <Link href={l.href} className={cls}>{inner}</Link>
                    ) : (
                      <a href={l.href} target="_blank" rel="noopener noreferrer" className={cls}>
                        {inner}
                        <span className="material-symbols-outlined text-[14px] opacity-0 transition-opacity group-hover:opacity-100" aria-hidden="true">north_east</span>
                      </a>
                    )}
                  </li>
                );
              })}
            </ul>
          </nav>
        ))}
      </div>

      {/* Listed on / Featured on */}
      <section aria-labelledby="listed-on-heading" className="relative mx-auto max-w-6xl px-6 pb-12 sm:px-8">
        <div className="border-t border-line pt-8">
          <h3 id="listed-on-heading" className="text-[12px] font-bold uppercase tracking-[0.16em] text-ink-mute">
            Listed on / Featured on
          </h3>
          <ul className="mt-5 flex flex-wrap items-center gap-x-8 gap-y-5">
            {LISTED_ON.map((b) => (
              <li key={b.name}>
                <a href={b.href} target="_blank" rel="noopener" className="inline-flex items-center opacity-90 transition-opacity hover:opacity-100">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={b.src} srcSet={b.srcSet} alt={b.alt} width={b.w} height={b.h} loading="lazy" className="h-10 w-auto" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Giant wordmark rising on scroll */}
      <div className="relative overflow-hidden">
        <motion.div
          aria-hidden="true"
          className="select-none px-4 pt-6 will-change-transform"
          style={reduced ? undefined : { y: markY }}
        >
          <svg viewBox={WORDMARK_VIEWBOX} className="mx-auto block w-full max-w-[1400px]" aria-hidden="true">
            <defs>
              <linearGradient id="ft-wm" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#5B3DF5" stopOpacity="0.26" />
                <stop offset="0.9" stopColor="#5B3DF5" stopOpacity="0.02" />
              </linearGradient>
            </defs>
            <path d={WORDMARK_PATH} fill="url(#ft-wm)" />
          </svg>
        </motion.div>
      </div>

      <div className="relative mx-auto flex max-w-6xl flex-col gap-3 px-6 pb-8 text-[13px] text-ink-mute sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <span>© {new Date().getFullYear()} Vaslix. All rights reserved.</span>
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="inline-flex items-center gap-2 self-start font-medium text-ink transition-colors hover:text-violet sm:self-auto"
        >
          Back to top
          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">arrow_upward</span>
        </button>
      </div>
    </footer>
  );
}

