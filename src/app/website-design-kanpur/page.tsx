import type { Metadata } from "next";
import LocalServicePage, { type LocalServiceContent } from "@/components/lux/LocalServicePage";
import { SITE_URL } from "@/lib/site";

const title = "Website Designer in Kanpur";
const description = "Looking for a website designer in Kanpur? Vaslix builds custom business websites, e-commerce stores and enquiry flows. See our work and request a proposal.";
export const metadata: Metadata = {
  title, description, alternates: { canonical: `${SITE_URL}/website-design-kanpur` },
  openGraph: { title: `${title} | Vaslix`, description, url: `${SITE_URL}/website-design-kanpur`, images: ["/og.png"] },
};
const content: LocalServiceContent = {
  path: "/website-design-kanpur", title, area: "Kanpur",
  intro: "Vaslix designs and develops custom websites from Kanpur, Uttar Pradesh. We help shops, service businesses, schools and growing brands explain what they offer, receive enquiries and manage the next step with customers.",
  sections: [
    { title: "A business website your customers can use", text: "Your website should make it easy to understand your services and get in touch from a phone. We plan the pages, navigation and contact journey around your business: a retailer may need product categories and WhatsApp enquiries, while a school may need admissions information and a clinic may need service details and booking links. Before design starts, we agree what each page needs to do and which content you will provide." },
    { title: "Website design, e-commerce or custom development?", text: "A service website is often enough when the goal is calls or enquiries. A storefront adds product browsing, customer accounts and checkout when online purchasing is part of the scope. If your team needs staff logins, approvals, reports or CRM integration, we can scope a custom web application alongside the public website. We explain these choices before recommending a build, so you can start with the features you actually need." },
    { title: "From a Kanpur discovery call to launch", text: "We begin by understanding your customers, existing website and enquiry process. Next, we map the pages and share designs for feedback before development. The agreed build is checked on mobile and desktop, with forms, contact links and key integrations reviewed before launch. We confirm responsibility for your domain, hosting, content and future updates in the proposal rather than leaving those decisions until handover." },
    { title: "Search foundations included in the scope", text: "We plan descriptive page titles, readable headings, meaningful image descriptions and internal links, with a sitemap and crawlable pages. For a local business, consistent contact details and a clear description of where you operate help visitors understand your service. Search performance also depends on competition, reputation and ongoing content; a new website or technical setup alone does not guarantee a position in Google." },
  ],
  projectSlugs: ["aandreamelie", "gharleads"],
  faqs: [
    { q: "Are you based in Kanpur, and can I visit an office?", a: "Vaslix is an online business led by Tasmiya Siddiqui from Kanpur, Uttar Pradesh. We do not operate a walk-in office; discovery calls, design reviews and project delivery take place remotely." },
    { q: "How much does website design in Kanpur cost?", a: "The price depends on pages, design complexity, content, payments and integrations. We provide a project-specific proposal and separate recurring items such as hosting or third-party subscriptions where they apply." },
    { q: "Can you redesign my existing website?", a: "Yes, we can review the current pages, content and enquiry flow before proposing a redesign. If URLs change, we plan redirects and check important search and contact elements as part of the agreed migration scope." },
    { q: "Can I work with a local website designer remotely?", a: "Yes, discovery, feedback and demonstrations can take place over calls and shared previews. You can work with our Kanpur-based studio without needing to visit for each design review." },
  ],
  related: { href: "/website-design-uttar-pradesh", label: "Website design services across Uttar Pradesh" },
};
export default function Page() { return <LocalServicePage content={content} />; }
