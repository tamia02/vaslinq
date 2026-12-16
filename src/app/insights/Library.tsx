"use client";

import { useState, type ReactNode } from "react";

import { guideTopic } from "@/content/guideTopic";

type Guide = { slug: string; title: string; card: ReactNode };

export default function Library({ guides }: { guides: Guide[] }) {
  const [filter,setFilter] = useState("All guides");
  const [search,setSearch] = useState("");
  const shown = guides.filter((g,i) =>
    (i > 0 || filter !== "All guides" || search.trim()) &&
    (filter === "All guides" || filter === guideTopic(g.slug)) &&
    (g.title+" "+g.slug).toLowerCase().includes(search.trim().toLowerCase()));
  return (
    <section aria-label="Guide library" className="guide-library">
      <div className="journal-controls">
        <div>{["All guides", "AI & automation", "Business", "Careers"].map(t =>
          <button key={t} type="button" aria-pressed={filter === t} onClick={() => setFilter(t)}>{t}</button>)}
        </div>
        <label>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="M15 15l6 6"/></svg>
          <input type="search" value={search} onChange={e => setSearch(e.target.value)} placeholder="Search guides" aria-label="Search guides" />
        </label>
      </div>
      <p className="sr-only" role="status">{shown.length} guides</p>
      <ul className="journal-grid">{shown.map(g => <li className="journal-card" key={g.slug}>{g.card}</li>)}</ul>
      {!shown.length && <p className="py-8">No guides found. <button type="button" className="underline cursor-pointer" onClick={() => {setSearch("");setFilter("All guides");}}>Show all guides</button></p>}
    </section>
  );
}
