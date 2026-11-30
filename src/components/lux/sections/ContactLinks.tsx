import FadeIn from "../FadeIn";
import { CALENDLY, EMAIL, PERSONAL_EMAIL, WHATSAPP } from "../links";
import { addressLine, BUSINESS } from "@/lib/site";

export default function ContactLinks() {
  return (
    <ul className="mt-10 space-y-3">
      {[
        { icon: "mail", k: "Email us", v: EMAIL, href: `mailto:${EMAIL}` },
        { icon: "alternate_email", k: "Founder email", v: PERSONAL_EMAIL, href: `mailto:${PERSONAL_EMAIL}` },
        { icon: "call", k: "Call us", v: BUSINESS.phoneDisplay, href: `tel:${BUSINESS.phone.replace(/-/g, "")}` },
        { icon: "calendar_month", k: "Schedule a call", v: "Quick discovery call", href: CALENDLY },
        { icon: "chat", k: "WhatsApp", v: "+91 94532 83929", href: WHATSAPP },
      ].map((c, i) => (
        <FadeIn as="li" key={c.k} delay={i * 80}>
          <a
            href={c.href}
            {...(c.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className="group flex items-center gap-5 rounded-2xl border border-transparent p-3 transition-colors hover:border-line hover:bg-paper"
          >
            <span className="lux-icon !h-12 !w-12 !rounded-2xl">
              <span className="material-symbols-outlined text-[22px]" aria-hidden="true">{c.icon}</span>
            </span>
            <span>
              <span className="block text-[12px] font-bold uppercase tracking-[0.14em] text-ink-mute">{c.k}</span>
              <span className="block break-all text-[16px] font-semibold sm:text-[18px]">{c.v}</span>
            </span>
          </a>
        </FadeIn>
      ))}
      <li className="px-3 pt-4 text-[15px] leading-relaxed text-ink-soft">
        <p className="font-semibold">Founder: {BUSINESS.founder}</p>
        <address className="mt-2 not-italic">{addressLine()}</address>
        <p className="mt-2 text-sm text-ink-mute">Online services only · No walk-in office</p>
        <p className="mt-3 font-semibold">MSME / Udyam Registered</p>
        <p>{BUSINESS.udyamRegistration}</p>
      </li>
    </ul>
  );
}
