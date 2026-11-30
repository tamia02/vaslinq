import type { Metadata } from "next";
import LocalServicePage, { type LocalServiceContent } from "@/components/lux/LocalServicePage";
import { SITE_URL } from "@/lib/site";

const title = "Website Design in Uttar Pradesh";
const description = "Website design and development for businesses across Uttar Pradesh. Work remotely with Kanpur-based Vaslix on business sites, e-commerce and custom integrations.";
export const metadata: Metadata = {
  title, description, alternates: { canonical: `${SITE_URL}/website-design-uttar-pradesh` },
  openGraph: { title: `${title} | Vaslix`, description, url: `${SITE_URL}/website-design-uttar-pradesh`, images: ["/og.png"] },
};
const content: LocalServiceContent = {
  path: "/website-design-uttar-pradesh", title, area: "Uttar Pradesh",
  intro: "Work with Vaslix in Kanpur to design and develop a website for your business anywhere in Uttar Pradesh. We coordinate discovery, content, design reviews and launch remotely, with one agreed scope and a clear point of contact.",
  sections: [
    { title: "One Kanpur base, projects across the state", text: "You do not need a developer in every city to manage a website project. We work from Kanpur and offer remote services to businesses elsewhere in Uttar Pradesh, including Lucknow, Unnao, Prayagraj and Varanasi. These are service areas, not additional offices. Start by telling us your location, customers and goals so we can agree whether the work can be delivered remotely and what coordination it needs." },
    { title: "Plan a website for the market you serve", text: "A business serving one neighbourhood needs a different site structure from a brand taking orders across the state. We help separate the information customers need: service coverage, products, enquiry options and any delivery or booking restrictions. English, Hindi or bilingual content can be discussed during scoping, including who supplies and approves translations. We describe actual coverage instead of publishing identical pages for cities where the business has no meaningful presence." },
    { title: "A remote delivery process with review milestones", text: "The project starts with a call and a written scope. We collect brand materials and approved content, agree the page structure, then share a design preview before development proceeds. Reviews happen through calls and shared links so feedback stays attached to a specific milestone. Before launch, we check the agreed journeys and document domain access, hosting responsibilities, training and any maintenance arrangement." },
    { title: "Connect enquiries with the rest of your business", text: "For a business operating across Uttar Pradesh, collecting an enquiry is only the beginning. We can scope routing to a CRM, WhatsApp follow-ups, appointment calendars or customer dashboards alongside the website. A travel service may need trip enquiry forms, while a digital marketplace may need accounts and payment workflows. We confirm each integration's access requirements, ongoing costs and limitations before committing to delivery." },
  ],
  projectSlugs: ["volvoro-travel", "pool-softwarehub"],
  faqs: [
    { q: "Do you have offices across Uttar Pradesh?", a: "Our stated base is Kanpur, Uttar Pradesh. We serve businesses in other cities remotely and do not claim separate branches in those cities." },
    { q: "What should we prepare before requesting a website proposal?", a: "Share your business description, target customers, example websites and the actions you want visitors to take. If you already own a domain or website, include that information along with required integrations and a preferred launch date." },
    { q: "Can you build a website that receives enquiries from several cities?", a: "Yes, the scope can include clear service coverage, relevant content and enquiry routing for the areas you genuinely serve. Appearing in local search results still depends on the searcher's location, competition and the business's online presence." },
    { q: "Are hosting and maintenance included?", a: "Hosting, domain renewals and maintenance depend on the proposal you accept. We set out recurring charges, account ownership and support responsibilities so you can compare the full cost before work starts." },
  ],
  related: { href: "/website-design-kanpur", label: "Meet your website design studio in Kanpur" },
};
export default function Page() { return <LocalServicePage content={content} />; }
