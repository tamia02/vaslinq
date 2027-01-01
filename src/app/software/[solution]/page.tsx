import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ErpDownloads from "@/components/ErpDownloads";
import Worksheet from "@/components/Worksheet";
import { worksheets } from "@/content/worksheets";
import { businessGuides } from "@/content/business-guides";
import PageHero from "@/components/lux/sections/PageHero";
import FadeIn from "@/components/lux/FadeIn";
import { solutions } from "@/content/solutions";
import { SITE_URL } from "@/lib/site";

export const dynamicParams = false;
export function generateStaticParams() {
  return solutions.map(item => ({ solution: item.slug }));
}

type Props = { params: Promise<{ solution: string }> };
async function getPage({ params }: Props) {
  const { solution } = await params;
  const page = solutions.find(x => x.slug === solution);
  if (!page) notFound();
  return { page, url: SITE_URL + "/software/" + page.slug };
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { page, url } = await getPage(props);
  return {
    title: page.title,
    description: page.description,
    alternates: { canonical: url },
    openGraph: { title: page.title + " | Vaslix", description: page.description, url, images: [page.slug === "construction-erp" ? "/previews/boq-ra-billing-contractors.png" : "/og.png"] },
  };
}

export default async function SolutionPage(props: Props) {
  const { page, url } = await getPage(props);
  const construction = page.slug === "construction-erp";
  const resources = [...worksheets.filter(t => t.service === page.slug || (construction && t.slug === "erp-cost-calculator")).map(t => ({href: "/tools/"+t.slug, label:t.name})), ...businessGuides.filter(a => a.cta.href === "/software/"+page.slug).map(a => ({href:"/insights/"+a.slug,label:a.title}))];
  const related = page.related.map(slug => solutions.find(item => item.slug === slug)!);
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service", "@id": url + "#service", name: page.title, serviceType: page.name,
        url, description: page.description, provider: { "@id": SITE_URL + "/#organization" },
        areaServed: [
          { "@type": "Country", name: "India" },
          { "@type": "AdministrativeArea", name: "Uttar Pradesh" },
          { "@type": "City", name: "Kanpur" },
        ],
      },
      {
        "@type": "FAQPage", "@id": url + "#faq", url,
        about: { "@id": url + "#service" },
        mainEntity: page.questions.map(([name, text]) => ({
          "@type": "Question", name, acceptedAnswer: { "@type": "Answer", text },
        })),
      },
      { "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL + "/" },
        { "@type": "ListItem", position: 2, name: "Software", item: SITE_URL + "/software" },
        { "@type": "ListItem", position: 3, name: page.name, item: url },
      ] },
    ],
  };
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    <PageHero eyebrow="Vaslix · Kanpur, India" shape={page.shape}
      lines={[page.heading[0], <span key="focus" className="serif-accent">{page.heading[1]}</span>]} sub={page.intro}>
      <div className="flex flex-wrap gap-3">
        <Link href="/contact" className="lux-btn lux-btn-primary">Discuss your project ↗</Link>
        <a href={construction ? "#worksheet" : "#example"} className="lux-btn lux-btn-ghost">{construction ? "See a sample RA bill ↓" : "See an example ↓"}</a>
      </div>
    </PageHero>
    <div className="mx-auto max-w-6xl px-6 pb-24 sm:px-8">
      <nav aria-label="Breadcrumb" className="flex flex-wrap gap-2 pt-8 text-sm text-ink-mute">
        <Link className="underline" href="/">Home</Link> / <Link className="underline" href="/software">Software</Link> / {page.name}
      </nav>
      <section id="example" className="scroll-mt-24 py-16 sm:py-20">
        <p className="lux-eyebrow">Example workflow</p>
        <h2 className="display mt-4 max-w-3xl text-[clamp(30px,4vw,54px)] font-bold">{page.situation}</h2>
        <ol className="mt-9 grid gap-5 md:grid-cols-3">
          {page.stages.map(([title,text],i) => <FadeIn key={title} as="li" delay={i*70} className="h-full">
            <article className="lux-card h-full p-6 sm:p-8">
              <span className="serif-accent text-4xl">0{i+1}</span>
              <h3 className="mt-5 text-xl font-semibold">{title}</h3>
              <p className="mt-3 leading-relaxed text-ink-soft">{text}</p>
            </article>
          </FadeIn>)}
        </ol>
        {construction && <div className="mt-8"><Worksheet slug="contractor-billing-calculator" /></div>}
      </section>
      <section className="rounded-[28px] bg-lilac p-7 sm:p-12">
        <h2 className="display text-3xl font-semibold">What would a first pilot include?</h2>
        <p className="mt-4 max-w-3xl text-lg leading-relaxed text-ink-soft">{page.pilot}</p>
        {(construction || page.slug === "erp-development") && <ErpDownloads construction={construction} />}
        <Link className="lux-btn lux-btn-primary mt-6" href={construction ? "/contact" : "/#contact"}>{construction ? "Discuss my billing workflow ↗" : "Request a project plan ↗"}</Link>
      </section>
      <section id="faq" className="my-16 grid gap-9 lg:grid-cols-[1fr_2fr]">
        <h2 className="display text-3xl font-semibold">Planning questions</h2>
        <div className="divide-y divide-line border-y border-line">{page.questions.map(([q,a]) =>
          <details key={q} className="group py-5">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold">{q}<span aria-hidden="true" className="text-xl text-violet group-open:rotate-45">+</span></summary>
            <p className="mt-3 leading-relaxed text-ink-soft">{a}</p>
          </details>)}</div>
      </section>
      {resources.length > 0 && <nav aria-label="Project resources" className="mb-14">
        <h2 className="lux-eyebrow">Free tools and guides</h2>
        <ul className="mt-4 grid gap-x-10 sm:grid-cols-2">
          {resources.map(r => <li className="border-b border-line" key={r.href}>
            <Link href={r.href} className="block py-4 font-semibold hover:text-violet">{r.label} ↗</Link>
          </li>)}
        </ul>
      </nav>}
      <nav aria-label="Related services">
        <h2 className="lux-eyebrow">Related services</h2>
        <div className="mt-5 flex flex-wrap gap-3">{related.map(x =>
          <Link key={x.slug} href={"/software/" + x.slug} className="lux-btn lux-btn-ghost">{x.name} ↗</Link>)}</div>
      </nav>
    </div>
  </>;
}
