"use client";

import { useState } from "react";
import { worksheets } from "@/content/worksheets";
import { calculate, csv, format, parseField, samples, type Line } from "@/lib/worksheet-math";

const box =
  "mt-2 block w-full min-w-0 rounded-xl border border-line bg-white px-3 py-3 text-base font-medium text-ink focus:outline-2 focus:outline-violet aria-invalid:border-red-600";
const keys = ["name", "unit", "qty", "rate"] as const;
export default function Worksheet({ slug }: { slug: string }) {
  const tool = worksheets.find((t) => t.slug === slug)!;
  const initial = () => tool.fields.map((field) => String(field[1]));
  const [raw, setRaw] = useState(initial);
  const [lines, setLines] = useState(samples);
  const parsed = raw.map((s, i) => parseField(s, tool.fields[i]));
  const result = calculate(slug, parsed, lines);
  function updateLine(index: number, key: keyof Line, value: string) {
    setLines((old) => old.map((line, i) => (i === index ? { ...line, [key]: value } : line)));
  }
  function download() {
    if ("error" in result) return;
    const rows = result.rows ?? [
      ["Input", "Value"],
      ...tool.fields.map(([label], i) => [label, raw[i]]),
      ["Result", "Value"],
      ...result.values,
    ];
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([csv(rows)], { type: "text/csv;charset=utf-8" }));
    a.download = slug + ".csv";
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 30000);
  }
  return (
    <section id="worksheet" className="lux-card scroll-mt-28 p-5 sm:p-8" aria-label={tool.name}>
      <div className="mb-3 flex items-center justify-between gap-3 sm:mb-6">
        <h2 className="text-xl font-bold sm:text-2xl">
          {slug === "boq-generator" ? "Your bill of quantities" : tool.name}
        </h2>
        <button
          type="button"
          className="cursor-pointer py-2 text-sm font-semibold sm:text-base text-violet underline underline-offset-4"
          onClick={() => {
            setRaw(initial());
            setLines(samples);
          }}
        >
          Reset example
        </button>
      </div>
      <p className="mb-5 text-sm text-ink-soft sm:text-base">Edit the sample values. Your entries stay in this browser.</p>
      {slug === "boq-generator" ? (
        <>
          {lines.map((l, i) => (
            <fieldset
              key={i}
              className="mb-4 grid min-w-0 grid-cols-2 gap-3 border-t border-line pt-4 sm:grid-cols-[2fr_1fr_1fr_1fr_auto] sm:items-end"
            >
              <legend className="text-sm font-bold text-violet">Item {i + 1}</legend>
              {keys.map((key, k) => (
                <label key={key} className="min-w-0 text-sm font-semibold">
                  {["Description", "Unit", "Quantity", "Rate (₹)"][k]}
                  <input
                    className={box}
                    maxLength={k ? 16 : 100}
                    value={l[key]}
                    inputMode={k > 1 ? "decimal" : "text"}
                    onChange={(ev) => updateLine(i, key, ev.target.value)}
                  />
                </label>
              ))}
              <button
                type="button"
                className="min-h-12 cursor-pointer text-sm font-semibold text-violet disabled:text-ink-mute"
                disabled={lines.length === 1}
                onClick={() => setLines(lines.filter((_, n) => n !== i))}
              >
                Remove
              </button>
              {"rows" in result && result.rows && (
                <p className="self-center text-right font-bold sm:col-span-full">
                  ₹{format(Number(result.rows[i + 1][4]))}
                </p>
              )}
            </fieldset>
          ))}
          <button
            type="button"
            className="lux-btn lux-btn-ghost"
            disabled={lines.length >= 50}
            onClick={() => setLines([...lines, { name: "", unit: "m²", qty: "1", rate: "0" }])}
          >
            {lines.length >= 50 ? "50 items maximum" : "+ Add item"}
          </button>
        </>
      ) : (
        <div className="grid grid-cols-2 gap-x-3 gap-y-4 sm:gap-5 lg:grid-cols-3">
          {tool.fields.map(([label, , max = 10000000, places = label.includes("₹") ? 2 : 3], i) => (
            <label key={label} className="flex min-w-0 flex-col text-sm font-semibold">
              <span className="mb-auto">{label}</span>
              <input
                className={box}
                value={raw[i]}
                inputMode={places ? "decimal" : "numeric"}
                aria-invalid={!Number.isFinite(parsed[i])}
                onChange={(ev) => setRaw(raw.map((v, n) => (n === i ? ev.target.value : v)))}
              />
              {!Number.isFinite(parsed[i]) && (
                <span className="mt-1 block text-red-800">
                  Enter 0 to {format(max)} without commas
                  {places ? ", up to " + places + " decimals" : ", whole numbers only"}.
                </span>
              )}
            </label>
          ))}
        </div>
      )}
      <div aria-live="polite" className="mt-5 rounded-2xl bg-lilac p-4 sm:mt-7 sm:p-6">
        {"error" in result ? (
          <p className="font-medium text-red-900">{result.error}</p>
        ) : (
          <dl className="grid gap-4 min-[350px]:grid-cols-2 sm:flex sm:flex-wrap sm:justify-between">
            {result.values.map(([k, v]) => (
              <div key={k} className="max-w-full last:text-violet">
                <dt className="text-sm font-semibold">{k}</dt>
                <dd className="mt-1 text-lg font-bold tabular-nums [overflow-wrap:anywhere] sm:text-2xl">
                  {v}
                </dd>
              </div>
            ))}
          </dl>
        )}
      </div>
      <div className="mt-6 flex flex-wrap items-center gap-5">
        <button
          type="button"
          className="lux-btn lux-btn-primary disabled:opacity-50"
          disabled={"error" in result}
          onClick={download}
        >
          Download CSV ↓
        </button>
        <p className="max-w-xl flex-1 basis-64 text-sm leading-relaxed text-ink-soft">{tool.check}</p>
      </div>
    </section>
  );
}
