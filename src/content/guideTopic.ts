export function guideTopic(slug: string) {
  if (/resume|job-description|job-advert|cover-letter/.test(slug)) return "Careers";
  if (slug.includes("automation") || slug.startsWith("ai-")) return "AI & automation";
  return "Business";
}
