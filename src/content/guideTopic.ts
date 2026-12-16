export function guideTopic(slug: string) {
  if (slug.includes("resume") || slug.includes("job-description")) return "Careers";
  if (slug.includes("automation") || slug.includes("ai-")) return "AI & automation";
  return "Business";
}
