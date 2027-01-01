import { ImageResponse } from "next/og";
import { AI_UPDATES } from "@/content/ai-updates";
import { businessGuides } from "@/content/business-guides";
import { worksheets } from "@/content/worksheets";

export const dynamic = "force-static";
export const dynamicParams = false;
const cards = [
  ...businessGuides.map((a) => ({ title: a.title, label: a.category, slug: a.slug })),
  ...worksheets.map((t) => ({ title: t.title, label: "Free worksheet", slug: t.slug })),
  ...AI_UPDATES.map((u) => ({ title: u.title, label: "AI updates", slug: u.slug })),
];
export function generateStaticParams() {
  return cards.map((card) => ({ file: card.slug + ".png" }));
}

export async function GET(_request: Request, { params }: { params: Promise<{ file: string }> }) {
  const { file } = await params;
  const card = cards.find((a) => a.slug + ".png" === file);
  if (!card) return new Response(null, { status: 404 });
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        width: "100%",
        height: "100%",
        background: "#16122d",
        color: "white",
        padding: 70,
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontSize: 48, fontWeight: 700 }}>Vaslix</span>
        <span style={{ fontSize: 30, color: "#73e4ce" }}>{card.label}</span>
      </div>
      <div
        style={{
          fontSize: card.title.length > 96 ? 52 : 64,
          lineHeight: 1.14,
          letterSpacing: "-2px",
          width: "100%",
        }}
      >
        {card.title}
      </div>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          fontSize: 26,
          color: "#d6caff",
        }}
      >
        <span>vaslix.com</span>
        <div style={{ display: "flex", alignItems: "flex-end" }}>
          {[30, 52, 38, 66, 92, 74, 45, 61, 35, 20].map((height, i) => (
            <span
              key={i}
              style={{
                width: 16,
                height,
                marginLeft: 8,
                borderRadius: 8,
                background: i < 5 ? "#9874ff" : "#54d6bf",
              }}
            />
          ))}
        </div>
      </div>
    </div>,
    { width: 1200, height: 630 },
  );
}
