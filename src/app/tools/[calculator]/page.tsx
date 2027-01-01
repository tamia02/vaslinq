import { notFound } from "next/navigation";
import Link from "next/link";
import { SITE_URL } from "@/lib/site";
import ErpDownloads from "@/components/ErpDownloads";
import Worksheet from "@/components/Worksheet";
import { worksheets } from "@/content/worksheets";
import { businessGuides } from "@/content/business-guides";
import { solutions } from "@/content/solutions";

export const dynamicParams = false;
export function generateStaticParams() {
  return worksheets.map(({ slug }) => ({ calculator: slug }));
}
type Props = { params: Promise<{ calculator: string }> };
async function lookup({ params }: Props) {
  const { calculator } = await params;
  const tool = worksheets.find((t) => t.slug === calculator);
  if (!tool) notFound();
  return { tool, url: SITE_URL + "/tools/" + tool.slug };
}

export async function generateMetadata(props: Props) {
  const { tool, url } = await lookup(props);
  const image = "/previews/" + tool.slug + ".png";
  return {
    title: tool.title,
    description: tool.description,
    alternates: { canonical: url },
    openGraph: { title: tool.title + " | Vaslix", description: tool.description, url, images: [image] },
    twitter: { card: "summary_large_image", images: [image] },
  };
}

export default async function CalculatorPage(props: Props) {
  const { tool, url } = await lookup(props);
  const guide = businessGuides.find((a) => a.slug === tool.guide)!;
  const service = solutions.find((s) => s.slug === tool.service)!;
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        name: tool.name,
        url,
        description: tool.description,
        applicationCategory: "BusinessApplication",
        operatingSystem: "Any",
        isAccessibleForFree: true,
        offers: { "@type": "Offer", price: 0, priceCurrency: "INR" },
        publisher: { "@id": SITE_URL + "/#organization" },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          ["Home", "/"],
          ["Free tools", "/tools"],
          [tool.name, "/tools/" + tool.slug],
        ].map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: SITE_URL + path })),
      },
    ],
  };
  return (
    <div className="mx-auto max-w-6xl px-5 pb-20 pt-28 sm:px-8 sm:pt-36">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <nav aria-label="Breadcrumb" className="mb-6 text-sm text-ink-mute">
        <Link href="/">Home</Link> /{" "}
        <Link href="/tools" className="underline">
          Free tools
        </Link>{" "}
        / {tool.name}
      </nav>
      <h1 className="display max-w-4xl text-[clamp(34px,5vw,64px)] font-bold">{tool.title}</h1>
      <p className="mb-9 mt-5 max-w-2xl text-lg leading-relaxed text-ink-soft">{tool.description}</p>
      <Worksheet slug={tool.slug} />
      {tool.slug === "erp-cost-calculator" && <ErpDownloads />}
      <section className="my-12 max-w-3xl">
        <h2 className="display text-3xl font-bold">How the example works</h2>
        <p className="mt-4 leading-relaxed text-ink-soft">{tool.method}</p>
        <Link
          className="mt-6 inline-block font-semibold text-violet underline"
          href={"/insights/" + guide.slug}
        >
          {guide.title} ↗
        </Link>
      </section>
      <div className="flex flex-wrap gap-4">
        <Link className="lux-btn lux-btn-primary" href={"/software/" + tool.service}>
          {service.name} ↗
        </Link>
        <Link className="lux-btn lux-btn-ghost" href="/tools">
          More free tools ↗
        </Link>
      </div>
    </div>
  );
}
