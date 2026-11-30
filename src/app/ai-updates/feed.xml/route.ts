import { AI_UPDATES } from "@/content/ai-updates";
import { SITE_URL } from "@/lib/site";
export const dynamic = "force-static";
const xml = (s: string) => s.replace(/[<>&"']/g, (c) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", '"': "&quot;", "'": "&apos;" }[c]!));
export function GET() {
  const items = AI_UPDATES.map((u) => `<item><title>${xml(u.title)}</title><link>${xml(`${SITE_URL}/ai-updates#${u.slug}`)}</link><guid isPermaLink="true">${xml(`${SITE_URL}/ai-updates#${u.slug}`)}</guid><pubDate>${new Date(`${u.date}T00:00:00Z`).toUTCString()}</pubDate><description>${xml(`${u.summary} ${u.takeaway} Original source: ${u.url}`)}</description></item>`).join("");
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>Vaslix AI Updates</title><link>${SITE_URL}/ai-updates</link><description>Curated AI announcements and practical business notes.</description><language>en-IN</language>${items}</channel></rss>`, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
