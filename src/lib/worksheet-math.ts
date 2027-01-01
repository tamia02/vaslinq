import type { Field } from "@/content/worksheets";

export type Line = { name: string; unit: string; qty: string; rate: string };
export const samples: Line[] = [
  { name: "Floor tiles", unit: "m²", qty: "1000", rate: "800" },
  { name: "Skirting", unit: "m", qty: "200", rate: "150" },
];
const round = (n: number) =>
  (Math.sign(n) * Math.round((Math.abs(n) + Math.abs(n) * Number.EPSILON) * 100)) / 100;
export const format = (n: number) => n.toLocaleString("en-IN", { maximumFractionDigits: 3 });
const rupees = (n: number) => "₹" + format(round(n));
export function parseField(
  raw: string,
  [label, , max = 10000000, places = label.includes("₹") ? 2 : 3]: Field,
) {
  if (!/^\d+(?:\.\d+)?$/.test(raw) || (raw.split(".")[1]?.length ?? 0) > places || Number(raw) > max)
    return NaN;
  return Number(raw);
}
type Result = { error: string } | { values: [string, string][]; rows?: string[][] };
export function calculate(slug: string, inputs: number[], lines: Line[]): Result {
  if (!inputs.every(Number.isFinite))
    return { error: "Check each highlighted value. Enter zero for an unused amount." };
  const [a, b, c, d, e, f] = inputs;
  switch (slug) {
    case "contractor-billing-calculator": {
      if (b > a) return { error: "Verified quantity exceeds the BOQ. Check approved variations." };
      if (c > b)
        return { error: "Previously billed quantity exceeds verified work. Review the earlier bill." };
      const qty = Number((b - c).toFixed(3));
      const gross = round(qty * d),
        held = round((gross * e) / 100);
      return {
        values: [
          ["New quantity", format(qty)],
          ["Gross value", rupees(gross)],
          ["Retention", rupees(held)],
          ["After retention", rupees(gross - held)],
        ],
      };
    }
    case "boq-generator": {
      let total = 0;
      const rows = [["Item", "Unit", "Quantity", "Rate (INR)", "Amount (INR)"]];
      for (const [i, l] of lines.entries()) {
        const qty = parseField(l.qty, ["", 0, 1000000]),
          rate = parseField(l.rate, ["", 0, 1000000, 2]);
        if (!l.name.trim() || !l.unit.trim() || !(qty > 0) || !Number.isFinite(rate))
          return {
            error:
              "Check row " +
              (i + 1) +
              ". Enter an item, unit, positive quantity and non-negative rate up to 10,00,000. Use up to 3 quantity decimals and 2 rate decimals.",
          };
        const amount = round(qty * rate);
        total += amount;
        rows.push([l.name.trim(), l.unit.trim(), l.qty, l.rate, amount.toFixed(2)]);
      }
      rows.push(["Total", "", "", "", round(total).toFixed(2)]);
      return { rows, values: [["BOQ total", rupees(total)]] };
    }
    case "construction-cost-calculator": {
      const base = round(a * b),
        extra = round(((base + c) * d) / 100);
      return {
        values: [
          ["Building work", rupees(base)],
          ["Fixed extras", rupees(c)],
          ["Contingency", rupees(extra)],
          ["Estimated budget", rupees(base + c + extra)],
        ],
      };
    }
    case "erp-cost-calculator": {
      const monthly = round(c * d + e);
      return {
        values: [
          ["One-time costs", rupees(a + b)],
          ["Monthly costs", rupees(monthly)],
          ["Annual recurring", rupees(monthly * 12)],
          ["First year", rupees(a + b + monthly * 12)],
        ],
      };
    }
    case "manufacturing-inventory-calculator": {
      if (d > c) return { error: "Reserved stock cannot exceed usable stock." };
      const need = a * b,
        stock = c - d + e;
      return {
        values: [
          ["Production need", format(need)],
          ["Available by start", format(stock)],
          ["Buffer", format(f)],
          ["Order quantity", format(Math.max(0, need + f - stock))],
        ],
      };
    }
    case "crm-roi-calculator": {
      const sales = (a * (c - b)) / 100,
        profit = round(sales * d),
        cost = e + 12 * f,
        net = round(12 * profit - cost);
      return {
        values: [
          ["Extra sales / month", format(sales)],
          ["First-year cost", rupees(cost)],
          ["Net gain in year one", rupees(net)],
          [
            "Setup payback",
            profit > f ? (e ? format(Math.ceil(e / (profit - f))) + " months" : "Immediate") : "No surplus",
          ],
          ["First-year ROI", cost ? format(round((net / cost) * 100)) + "%" : "No cost entered"],
        ],
      };
    }
    default:
      throw new Error("Unknown calculator");
  }
}

export function csv(rows: string[][]) {
  // Quoting alone does not prevent spreadsheet formulas in user-entered descriptions.
  return (
    "\uFEFF" +
    rows
      .map((row) =>
        row
          .map((cell) => {
            const safe = /^[\s\uFEFF]*[=+@-]/.test(cell) ? "'" + cell : cell;
            return '"' + safe.replaceAll('"', '""') + '"';
          })
          .join(","),
      )
      .join("\r\n")
  );
}
