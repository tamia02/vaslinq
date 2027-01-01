export type Field = [label: string, sample: number, max?: number, decimals?: number];
type Worksheet = {
  slug: string;
  name: string;
  title: string;
  service: string;
  guide: string;
  description: string;
  fields: Field[];
  method: string;
  check: string;
};

export const worksheets: Worksheet[] = [
  {
    slug: "contractor-billing-calculator",
    name: "Contractor RA bill calculator",
    title: "Free RA Bill Calculator for Contractors in India",
    service: "construction-erp",
    guide: "boq-ra-billing-contractors",
    description:
      "Subtract previously billed work from verified progress, apply your BOQ rate and check retention on a running account bill. Export a CSV.",
    fields: [
      ["Approved BOQ quantity", 1000],
      ["Verified to date", 400],
      ["Previously billed quantity", 250],
      ["Rate per unit (₹)", 800],
      ["Retention on this bill (%)", 5, 100, 2],
    ],
    method:
      "Use the same unit throughout. For 400 m² verified less 250 m² billed earlier, 150 m² is new. At ₹800 per m² the gross value is ₹1,20,000. With 5% retention, ₹1,14,000 remains. If the engineer accepts another 20 m² before billing, change verified work to 420 m². The amount after retention rises to ₹1,29,200.",
    check:
      "Exclude unverified work. Use a separate line for approved changes. This single-item estimate excludes tax, advances, earlier retention releases and other contract adjustments.",
  },
  {
    slug: "boq-generator",
    name: "BOQ generator",
    title: "Free BOQ Generator with CSV Download",
    service: "construction-erp",
    guide: "boq-ra-billing-contractors",
    description:
      "Create a bill of quantities with item descriptions, units, quantities and rates. Add rows, review the total and download your BOQ as a spreadsheet-ready CSV.",
    fields: [],
    method:
      "Multiply the measured quantity on each line by its rate. Add the rounded line amounts. For example, 1,000 m² at ₹800 plus 200 metres at ₹150 gives a total of ₹8,30,000. If skirting falls to 180 metres, change only that quantity. The revised total is ₹8,27,000 and the floor area stays the same.",
    check:
      "Keep metres and square metres separate. Use a distinct line for each specification. Rates should use the same basis throughout. No taxes or overheads are added automatically.",
  },
  {
    slug: "construction-cost-calculator",
    name: "Construction cost calculator",
    title: "Construction Cost Calculator in Square Feet",
    service: "construction-erp",
    guide: "construction-erp-cost-india",
    description:
      "Estimate a building budget in rupees from floor area, a local rate per square foot, extras and contingency. Download an editable cost breakdown.",
    fields: [
      ["Total built-up area (sq ft)", 1500],
      ["Rate per sq ft (₹)", 1800],
      ["Additional fixed costs (₹)", 100000],
      ["Contingency (%)", 10, 100, 2],
    ],
    method:
      "Multiply built-up area across all floors by your quoted rate. Add fixed extras, then apply the contingency to that subtotal. For 1,500 sq ft at ₹1,800, ₹1 lakh in extras and a 10% contingency bring the budget to ₹30.8 lakh. If the quote already covers those extras, enter zero there. The revised estimate is ₹29.7 lakh.",
    check:
      "Enter a rate from your own estimate. Check whether finishes, services and site preparation are included before adding them again. Land and taxes are excluded unless you enter them.",
  },
  {
    slug: "erp-cost-calculator",
    name: "ERP cost calculator",
    title: "ERP Cost Calculator for Implementation and Support",
    service: "erp-development",
    guide: "construction-erp-cost-india",
    description:
      "Compare ERP proposals in INR. Include implementation, migration, training, licences and recurring support in your first-year and ongoing budgets.",
    fields: [
      ["Implementation (₹)", 300000],
      ["Migration and training (₹)", 50000],
      ["Users", 20, 100000, 0],
      ["Monthly licence per user (₹)", 500],
      ["Monthly hosting and support (₹)", 5000],
    ],
    method:
      "Add the two one-time charges to twelve months of licence and operating costs. Here ₹3,50,000 upfront plus ₹15,000 per month makes ₹5,30,000 for year one. Try 30 users instead of 20 at ₹500 each per month. The extra ten seats add ₹60,000 a year, bringing the first year to ₹5,90,000.",
    check:
      "For a fixed licence, enter zero per user and include any monthly fee under support. Check upgrades, tax, additional integrations and later price changes separately. The sample figures are for planning only. Request a quote for your project.",
  },
  {
    slug: "manufacturing-inventory-calculator",
    name: "Manufacturing inventory calculator",
    title: "Manufacturing Inventory and Reorder Calculator",
    service: "manufacturing-erp",
    guide: "manufacturing-erp-kanpur-job-work",
    description:
      "Find the material shortage for a production order using stock on hand, confirmed receipts, reservations, units per product and a safety buffer.",
    fields: [
      ["Products to make", 120, 1000000, 0],
      ["Material per product", 2],
      ["Usable stock", 180],
      ["Reserved for other orders", 20],
      ["Confirmed receipts before start", 30],
      ["Safety stock", 10],
    ],
    method:
      "120 pairs at two components each require 240 pieces. From 180 in stores, set aside 20 reserved pieces and add 30 arriving in time. With a buffer of 10, the shortage is 60 pieces. If the delivery slips past production day, set confirmed receipts to zero. You now need 90 pieces.",
    check:
      "Use one material and one unit at a time. Exclude quarantined stock. Enter zero for uncertain deliveries and round the suggested order up to the supplier’s pack size.",
  },
  {
    slug: "crm-roi-calculator",
    name: "CRM ROI calculator",
    title: "CRM ROI Calculator for Sales Teams in India",
    service: "custom-crm",
    guide: "crm-development-cost-india",
    description:
      "Model a change in sales conversion, compare added gross profit with CRM costs and check the first-year return and break-even point.",
    fields: [
      ["Monthly leads", 200, 1000000, 0],
      ["Current conversion (%)", 5, 100, 2],
      ["Expected conversion (%)", 7, 100, 2],
      ["Gross profit per sale (₹)", 5000],
      ["Setup and training (₹)", 90000],
      ["Monthly CRM cost (₹)", 5000],
    ],
    method:
      "A change from 5% to 7% on 200 leads means four more sales per month. At ₹5,000 gross profit each, added annual gross profit is ₹2,40,000. After ₹1,50,000 in first-year costs the model returns 60%. Try 6% conversion instead of 7%. Two additional sales a month generate ₹1,20,000 a year in gross profit. With the same costs, the first year loses ₹30,000 and ROI falls to −20%.",
    check:
      "ROI is net incremental profit divided by first-year cost. Payback uses setup divided by added monthly profit after recurring cost. Assume stable lead volume and immediate adoption. Test a flat conversion rate too.",
  },
];
