import { buildSync } from "esbuild";
import assert from "node:assert/strict";
import { test } from "node:test";

const loaded = buildSync({
  stdin: {
    contents:
      'export * from "./src/lib/worksheet-math"; export {worksheets} from "./src/content/worksheets"',
    resolveDir: process.cwd(),
  },
  bundle: true,
  write: false,
  format: "esm",
  platform: "node",
});
const { worksheets, samples, calculate, csv, parseField } = await import(
  "data:text/javascript;base64," + Buffer.from(loaded.outputFiles[0].contents).toString("base64")
);
const check = (slug, ns) => calculate(slug, ns, samples);
test("the six worked examples agree with the tools", () => {
  const examples = ["₹1,14,000", "₹8,30,000", "₹30,80,000", "₹5,30,000", "60", "60%"];
  assert.equal(worksheets.length, examples.length);
  worksheets.forEach(({ slug, fields }, i) => {
    const r = check(
      slug,
      fields.map((field) => parseField(String(field[1]), field)),
    );
    assert.equal(r.values.at(-1)[1], examples[i], slug);
  });
});
test("rounding, zero, over-billing and over-allocation", () => {
  const bill = (a, b, c, d, e) => check("contractor-billing-calculator", [a, b, c, d, e]);
  assert.ok(bill(1000, 200, 220, 80, 5).error);
  assert.ok(bill(1000, 1200, 20, 80, 5).error);
  assert.equal(bill(1000, 220, 220, 80, 5).values.at(-1)[1], "₹0");
  assert.equal(bill(5, 1.105, 0.1, 1, 0).values.at(-1)[1], "₹1.01");
  assert.ok(check("manufacturing-inventory-calculator", [1, 2, 3, 4, 0, 0]).error);
  assert.equal(check("manufacturing-inventory-calculator", [1, 2, 4, 0, 0, 0]).values.at(-1)[1], "0");
  assert.equal(check("crm-roi-calculator", [200, 5, 5, 5000, 90000, 5000]).values.at(-1)[1], "-100%");
  assert.equal(check("crm-roi-calculator", [200, 5, 7, 5000, 0, 0]).values.at(-1)[1], "No cost entered");
});
test("reject invalid numbers and protect spreadsheet descriptions", () => {
  for (const s of ["", "-3", "Infinity", "0.001", "101", "1e3", "1,000"])
    assert.ok(Number.isNaN(parseField(s, ["percent", 5, 100, 2])));
  assert.ok(calculate("boq-generator", [], [{ ...samples[0], qty: "0" }]).error);
  assert.equal(csv([["=A3", "@demo", 'part "A"']]), '\uFEFF"\'=A3","\'@demo","part ""A"""');
});
