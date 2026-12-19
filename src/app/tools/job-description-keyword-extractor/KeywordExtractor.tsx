"use client";

import { useMemo, useState } from "react";

const STOP = new Set(
  `a about above after again against all am an and any are as at be because been before being below between both but by
  can cannot could did do does doing down during each few for from further had has have having he her here hers herself him
  himself his how i if in into is it its itself just me more most my myself no nor not now of off on once only or other our
  ours ourselves out over own same she should so some such than that the their theirs them themselves then there these they
  this those through to too under until up very was we were what when where which while who whom why will with would you your
  yours yourself yourselves also across within without among per via etc eg ie ability able across ideal preferred plus
  role roles team teams work working works job jobs position candidate candidates applicant applicants company companies
  experience experienced year years month months looking join joining help helping including include includes well strong
  excellent good great must required require requirements responsibility responsibilities duties skills skill knowledge
  understanding familiarity familiar plus bonus nice benefits salary apply application applications please contact email
  day days week weeks time times new using use used us let lets will would like such need needs needed ensure ensuring`
    .split(/\s+/)
    .filter(Boolean)
);

const PHRASE_STOP = new Set(["the", "and", "for", "with", "you", "our", "your", "will", "that", "this", "are", "have", "from", "not"]);

// Short technical tokens that the length filter would otherwise drop. Only counted when
// the posting writes them capitalised (C, R, Go, C#), so ordinary prose does not leak in.
const TECH_SHORT = new Set(["c", "r", "go", "c#", "c++"]);

function typedTokens(text: string): Set<string> {
  const out = new Set<string>();
  for (const raw of text.split(/[\s,;:()\[\]"']+/)) {
    const t = raw.replace(/^[.\-]+|[.,;:!?)\]]+$/g, "");
    if (!t) continue;
    if (/[A-Z]/.test(t)) out.add(t.toLowerCase());
  }
  return out;
}

type Row = { term: string; count: number };

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9+#./\s-]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .split(" ")
    .map((w) => w.replace(/^-+|-+$/g, "").replace(/\.+$/, ""))
    .filter((w) => w.length > 1 || TECH_SHORT.has(w));
}

function extract(text: string): { phrases: Row[]; words: Row[]; totalWords: number; droppedSingles: number } {
  const words = tokenize(text);
  const typed = typedTokens(text);
  const totalWords = words.length;

  const uni = new Map<string, number>();
  const bi = new Map<string, number>();
  const tri = new Map<string, number>();

  for (let i = 0; i < words.length; i++) {
    const w = words[i];
    if (!STOP.has(w) && (w.length > 2 || (TECH_SHORT.has(w) && typed.has(w)))) uni.set(w, (uni.get(w) ?? 0) + 1);

    if (i + 1 < words.length) {
      const a = words[i];
      const b = words[i + 1];
      if (!STOP.has(a) && !STOP.has(b)) {
        const key = `${a} ${b}`;
        bi.set(key, (bi.get(key) ?? 0) + 1);
      }
    }
    if (i + 2 < words.length) {
      const a = words[i];
      const b = words[i + 1];
      const c = words[i + 2];
      if (!PHRASE_STOP.has(a) && !PHRASE_STOP.has(b) && !PHRASE_STOP.has(c)) {
        const key = `${a} ${b} ${c}`;
        tri.set(key, (tri.get(key) ?? 0) + 1);
      }
    }
  }

  const singles = [...uni.values()].filter((n) => n === 1).length;

  const phraseRows: Row[] = [...tri.entries(), ...bi.entries()]
    .filter(([term, n]) => n >= 2 && term.split(" ").every((p) => !STOP.has(p)))
    .map(([term, count]) => ({ term, count }));

  // drop a phrase that only exists because its words always sit inside a longer repeated phrase
  const kept = phraseRows.filter((row) => {
    if (row.term.split(" ").length !== 2) return true;
    return !phraseRows.some((other) => other.term.split(" ").length === 3 && other.term.includes(row.term) && other.count >= row.count);
  });

  kept.sort((a, b) => b.count - a.count || b.term.length - a.term.length || a.term.localeCompare(b.term));

  const wordRows: Row[] = [...uni.entries()]
    .filter(([, n]) => n >= 2)
    .map(([term, count]) => ({ term, count }))
    .sort((a, b) => b.count - a.count || a.term.localeCompare(b.term))
    .slice(0, 30);

  return { phrases: kept.slice(0, 25), words: wordRows, totalWords, droppedSingles: singles };
}

export default function KeywordExtractor() {
  const [text, setText] = useState("");
  const [submitted, setSubmitted] = useState("");
  const [copied, setCopied] = useState(false);

  const result = useMemo(() => (submitted.trim().length > 0 ? extract(submitted) : null), [submitted]);

  const nothingRepeated = result !== null && result.phrases.length === 0 && result.words.length === 0;

  return (
    <div className="lux-card p-6 sm:p-8">
      <label htmlFor="jd" className="text-[15px] font-semibold">
        Paste the job description
      </label>
      <p className="mt-1 text-[14px] leading-[1.6] text-ink-mute">
        The whole posting is fine, including the about-us section. Nothing you paste is sent anywhere: the counting
        happens in this page.
      </p>
      <textarea
        id="jd"
        value={text}
        onChange={(e) => setText(e.target.value)}
        rows={10}
        placeholder="Paste the full job posting here…"
        className="mt-4 w-full rounded-xl border border-black/10 bg-white/70 p-4 text-[15px] leading-[1.6] outline-none focus:border-violet"
      />

      <div className="mt-4 flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={() => {
            setSubmitted(text);
            setCopied(false);
          }}
          className="rounded-full bg-ink px-6 py-3 text-[14px] font-semibold text-white transition-opacity hover:opacity-90"
        >
          Find the repeated terms
        </button>
        {text.length > 0 && (
          <button
            type="button"
            onClick={() => {
              setText("");
              setSubmitted("");
            }}
            className="text-[14px] font-semibold text-ink-mute underline underline-offset-4"
          >
            Clear
          </button>
        )}
        <span className="text-[13px] text-ink-mute">
          {text.trim() ? `${text.trim().split(/\s+/).length} words pasted` : "Nothing pasted yet"}
        </span>
      </div>

      {result && (
        <div className="mt-8 border-t border-black/10 pt-8">
          {nothingRepeated ? (
            <>
            <p className="text-[15px] leading-[1.7] text-ink-mute">
              Nothing repeats in this posting. That usually means it is short, or written loosely. Read it twice and
              pick the three requirements you can actually evidence.
            </p>
            <p className="mt-4 text-[15px] leading-[1.7]">
              When you have them, put them on a resume:{" "}
              <a
                href="https://resume.vaslix.com/"
                target="_blank"
                rel="noopener"
                className="font-semibold text-violet underline underline-offset-4"
              >
                open the Vaslix resume maker
              </a>
              .
            </p>
            </>
          ) : (
            <>
              <p className="text-[14px] text-ink-mute">
                {result.totalWords} words read. {result.droppedSingles} terms mentioned only once were left out.
              </p>

              {result.phrases.length > 0 && (
                <>
                  <h3 className="mt-6 text-[17px] font-bold">Phrases that repeat</h3>
                  <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                    {result.phrases.map((r) => (
                      <li key={r.term} className="flex items-baseline justify-between gap-3 rounded-lg bg-black/[0.03] px-4 py-2">
                        <span className="text-[15px]">{r.term}</span>
                        <span className="text-[13px] font-semibold text-violet">{r.count}×</span>
                      </li>
                    ))}
                  </ul>
                </>
              )}

              {result.words.length > 0 && (
                <>
                  <h3 className="mt-8 text-[17px] font-bold">Single words that repeat</h3>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {result.words.map((r) => (
                      <li key={r.term} className="rounded-full border border-black/10 px-3 py-1 text-[14px]">
                        {r.term} <span className="text-[12px] font-semibold text-violet">{r.count}</span>
                      </li>
                    ))}
                  </ul>
                </>
              )}

              <button
                type="button"
                onClick={async () => {
                  const lines = [
                    ...result.phrases.map((r) => `${r.term} (${r.count})`),
                    ...result.words.map((r) => `${r.term} (${r.count})`),
                  ].join("\n");
                  try {
                    await navigator.clipboard.writeText(lines);
                    setCopied(true);
                  } catch {
                    setCopied(false);
                  }
                }}
                className="mt-8 text-[14px] font-semibold text-violet underline underline-offset-4"
              >
                {copied ? "Copied" : "Copy the list"}
              </button>

              <p className="mt-6 text-[13px] leading-[1.6] text-ink-mute">
                Repetition is a signal, not a rule. Check each term against the posting before you put it on a resume.
              </p>
              <p className="mt-6 text-[15px] leading-[1.7]">
                Now put those words on a resume that passes the filter:{" "}
                <a
                  href="https://resume.vaslix.com/"
                  target="_blank"
                  rel="noopener"
                  className="font-semibold text-violet underline underline-offset-4"
                >
                  build it in the Vaslix resume maker
                </a>
                . Free, no sign-up.
              </p>

            </>
          )}
        </div>
      )}
    </div>
  );
}
