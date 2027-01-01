import "@/app/journal.css";
import type { CSSProperties } from "react";
import { LogoMark } from "./Logo";

// Each cover pairs a physical object with a smaller, related detail.
const editions: Record<string, [string, string, string, string]> = {
  "boq-ra-billing-contractors": ["#c3bcff","#5432cb","bill","₹"],
  "construction-erp-cost-india": ["#b4eddd","#087e71","chart","₹"],
  "erp-small-manufacturers-india": ["#ffd899","#c66b12","folder","✓"],
  "manufacturing-erp-kanpur-job-work": ["#c1ddfe","#325abd","pages","8"],
  "custom-erp-vs-tally-manufacturing": ["#fccdde","#a82270","browser","vs"],
  "cold-storage-management-software-india": ["#bbebfa","#1969bb","crystal","°C"],
  "crm-development-cost-india": ["#b6eed7","#118860","chart","%"],
  "ai-whatsapp-chatbot-cost-india": ["#b4efd7","#00a76a","chat","₹"],
  "ai-voice-agent-vs-human-receptionist": ["#c9c1ff","#6545f8","crystal","mic"],
  "how-long-does-automation-setup-take": ["#b9defa","#2971db","ring","clock"],
  "tailor-resume-to-job-post-worked-example": ["#f8c6b2","#dc5832","doc","check"],
  "resume-for-freshers-no-work-experience": ["#fae398","#df8a15","folder","CV"],
  "cold-email-that-gets-a-reply": ["#bdd2ff","#3861d8","email","@"],
  "freelancer-invoice-india-gst-fields": ["#b4edde","#007e79","bill","₹"],
  "can-ai-search-read-your-website-robots-txt": ["#f8c8de","#b8357d","browser","</>"],
  "save-resume-as-pdf-ats-readable": ["#ffc8c8","#df394e","doc","PDF"],
  "how-long-should-a-resume-be": ["#cbc4fe","#6140c4","pages","1–2"],
  "find-keywords-in-job-description": ["#b8ecfa","#1882bb","search","Aa"],
  "free-resume-builders-2027-what-free-means": ["#fcdf95","#cc771a","browser","₹0"],
  "resume-hiring-job-market-statistics-2027": ["#b4eedb","#198373","chart","%"],
  "what-to-put-on-a-resume-with-no-experience": ["#e2bdfa","#9848c8","doc","+"],
  "how-to-list-college-projects-on-resume": ["#ffcbb3","#db6139","folder","</>"],
  "website-design-proposal-template": ["#c4cbff","#3d47cb","browser","↗"],
  "should-a-resume-have-a-photo": ["#ffd3dd","#b14469","photo","?"],
  "chatgpt-tailor-resume-job-description": ["#a9e0c9","#126b58","gpt","CV"],
  "employment-gap-resume-what-to-write": ["#f8d2a6","#cb6119","calendar","clock"],
  "resume-summary-no-experience-what-to-write": ["#c9cdf7","#6348e8","pages","“ ”"],
};

function ObjectArt({ kind }: { kind: string }) {
  if (kind === "crystal" || kind === "ring") return <img width={950} height={950} style={{height:"auto"}} className="cover-glass" src={`/3d/vaslix-${kind}.webp`} alt="" />;
  if (kind === "chat") return <div className="chat-logo">
    <svg viewBox="0 0 64 64" fill="white">
      <path d="M10 55l3-12A23 23 0 1 1 21 52Z" stroke="white" strokeWidth="4" fill="none"/>
      <path d="M22 19q-7 5 0 15t17 10q7-1 6-7l-7-4-4 4q-6-3-8-8l3-4-3-6Z"/>
    </svg>
  </div>;
  if (kind === "gpt") return <div className="gpt-tile"><img width={48} height={48} style={{height:"auto"}} src="/news-brands/openai.ico" alt="" /></div>;
  if (kind === "chart") return <div className="art-chart"><i/><i/><i/><i/></div>;
  return <div className={`paper-object paper-${kind}`}>
    <div className="sheet"><b/><i/><i/><i/><i/><i/><i/></div>
  </div>;
}

export default function GuideCover({ slug }: { slug: string }) {
  const [paper,ink,kind,detail] = editions[slug] ?? ["#dbd2ff","#5432cb","pages","↗"];
  return (
    <div className="guide-cover" aria-hidden="true" style={{"--paper":paper,"--ink":ink} as CSSProperties}>
      <LogoMark size={36} tile />
      <div className="cover-model">
        <span className="art-orbit" />
        <ObjectArt kind={kind} />
        <span className="art-detail">
          {detail === "clock" ? <svg viewBox="0 0 32 32"><circle cx="16" cy="16" r="12"/><path d="M16 8v8l6 3"/></svg>
           : detail === "mic" ? <svg viewBox="0 0 32 32"><rect x="12" y="4" width="8" height="16" rx="4"/><path d="M7 14a9 9 0 0 0 18 0M16 23v5m-5 0h10"/></svg>
           : detail === "check" ? "✓" : detail}
        </span>
      </div>
    </div>
  );
}
