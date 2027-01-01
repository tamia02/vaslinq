import type { Article, Section } from "./insights";

function section(id: string, heading: string, ...paragraphs: string[]): Section {
  return { id, heading, paragraphs };
}
function guide(
  slug: string,
  title: string,
  excerpt: string,
  category: string,
  service: string,
  label: string,
  takeaways: string[],
  sections: Section[],
): Article {
  return {
    slug,
    title,
    excerpt,
    description: excerpt,
    category,
    icon: "article",
    published: "2027-01-01",
    readMins: 2,
    takeaways,
    sections,
    cta: { label, href: "/software/" + service },
  };
}

export const businessGuides: Article[] = [
  guide(
    "boq-ra-billing-contractors",
    "BOQ and RA billing for contractors in India",
    "Work through a sample flooring bill, separate verified work from rework and download a running account calculation with retention.",
    "Construction ERP",
    "construction-erp",
    "Explore construction ERP",
    [
      "Use cumulative quantities from the signed measurement sheet.",
      "Subtract work already billed before applying the rate.",
      "Track rework separately until the engineer approves it.",
    ],
    [
      section(
        "measure",
        "Which quantity goes on this month’s bill?",
        "Imagine a school flooring contract for 1,000 m². The contractor reports 420 m² laid to date. The site engineer accepts 400 m² and marks 20 m² for rework. The previous running account (RA) bill already covered 250 m². This month’s new quantity is 400 minus 250, or 150 m².",
        "Give the flooring line a stable bill of quantities (BOQ) reference, such as FL-01. Keep that reference on the measurement record, previous bill and current bill. A second floor with a different tile or rate needs its own line. Start with the [free BOQ generator](https://www.vaslix.com/tools/boq-generator).",
      ),
      section(
        "value",
        "How much is the new work worth?",
        "At a sample rate of ₹800 per m², 150 m² earns ₹1,20,000 before adjustments. If the contract holds back 5% of that gross amount, retention is ₹6,000. The balance is ₹1,14,000 before applicable taxes, recoveries or advances. Replace the sample rate and retention in the [contractor billing calculator](https://www.vaslix.com/tools/contractor-billing-calculator).",
        "Reconcile the cumulative gross amount as a second check. The earlier 250 m² was worth ₹2,00,000 at the same rate. Add this month’s ₹1,20,000 and the result agrees with 400 verified m² at ₹800.",
      ),
      section(
        "next",
        "What happens when rework passes inspection?",
        "If only those 20 m² pass next month, verified progress rises to 420. Once the current bill is approved, the next opening billed quantity is 400. The next bill covers 20 m². Record the new inspection date and keep the original rejection visible.",
        "Ask a software supplier to demonstrate this exact sequence. Check whether the site engineer can change last month’s approved measurement and whether the accounts team can trace a correction to the person who authorised it.",
      ),
    ],
  ),
  guide(
    "construction-erp-cost-india",
    "What does construction ERP cost in India?",
    "Download a free Excel comparison of two sample construction ERP quotes in India. See how adding ten users changes the first-year cost by ₹30,000.",
    "Pricing & ROI",
    "construction-erp",
    "Plan a construction ERP pilot",
    [
      "Compare first-year totals over the same scope.",
      "Separate migration from monthly charges.",
      "Ask how the price changes when a new site opens.",
    ],
    [
      section(
        "scope",
        "What should a contractor include in a quote?",
        "Start with one complete transaction. A supervisor records verified quantities against the BOQ, the project manager approves them and accounts prepares the running bill. Ask for a price that includes those three roles, a revision trail and an export your accounts team can open.",
        "List site count, users and historical records on the same page. Specify whether field staff need offline entry, photo uploads or shared devices. Ask the supplier to identify assumptions about data clean-up and who pays for extra storage.",
      ),
      section(
        "compare",
        "What would 20 users cost in year one?",
        "Here is a budgeting exercise using fictional bids. Proposal A includes ₹3,00,000 for setup and ₹50,000 for migration and training. Twenty users at ₹500 per month plus ₹5,000 monthly hosting and support add ₹1,80,000 a year. Total before tax is ₹5,30,000.",
        "Proposal B includes migration in a ₹4,00,000 setup fee and charges a flat ₹12,000 a month for up to 30 users. At ₹5,44,000 in year one it costs ₹14,000 more. Add ten users for the last six months and A rises by ₹30,000 to ₹5,60,000. B stays at ₹5,44,000 if the extra site is included. Confirm that condition in writing.",
        "When does B become cheaper? Each month with ten extra users adds ₹5,000 to A. Two months still leave A cheaper by ₹4,000. At three months B costs ₹1,000 less. [Download the Excel quote comparison](https://www.vaslix.com/downloads/vaslix-erp-quote-comparison.xlsx) and change the months in cell B6 to test your opening date.",
      ),
      section(
        "pilot",
        "Which costs can wait?",
        "Ask both teams to price a pilot using one completed bill and one correction. Leave older projects read-only until you know which records the team actually needs. Record who will validate migrated balances and what a second import costs. Use the [construction ERP demo checklist (TXT)](https://www.vaslix.com/downloads/vaslix-construction-erp-demo-checklist.txt) to record which billing tests each supplier passes.",
        "Run each bid through the [ERP cost calculator](https://www.vaslix.com/tools/erp-cost-calculator) and save the assumptions. For physical building work, use a separate [construction cost estimate](https://www.vaslix.com/tools/construction-cost-calculator). These examples are planning inputs, not supplier quotes.",
      ),
    ],
  ),
  guide(
    "erp-small-manufacturers-india",
    "Choosing ERP for a small factory in India",
    "Use one delayed factory order to compare ERP systems. Test stock reservations, partial receipts, substitutions and the final dispatch record.",
    "Manufacturing",
    "manufacturing-erp",
    "Explore manufacturing ERP",
    [
      "Compare suppliers using the same order.",
      "Ask a storekeeper to run the test.",
      "Check the effect of shortages on promised dispatch dates.",
    ],
    [
      section(
        "order",
        "Which ERP fits your factory?",
        "Choose the system your team can use to explain a late order without a second spreadsheet. Take a real order with names removed. Give each supplier the same bill of materials, opening balances and delivery date. Keep one unexpected change for the live demonstration.",
        "For a trial order of 120 pairs needing two soles each, the factory needs 240 soles. Stores holds 180, of which 20 are reserved. Another 30 should arrive before cutting starts. Available stock is 190, leaving a shortfall of 50. A ten-piece buffer increases the purchase request to 60.",
      ),
      section(
        "surprise",
        "What if the truck is late?",
        "Move the receipt past the production date. The order suggestion should rise to 90 with the same buffer. Ask the buyer to view the delayed supplier order before placing anything new. A rescheduled delivery could leave surplus stock. Use the [inventory calculator](https://www.vaslix.com/tools/manufacturing-inventory-calculator) to check both scenarios.",
        "Next offer a substitute sole in the wrong size. Check that approval is required and the wrong size stays out of available stock. Have a storekeeper reverse the entry and print a shortage report.",
      ),
      section(
        "score",
        "How should you score each demonstration?",
        "Give two points for a task the operator completes alone, one for a task that needs support and zero for a separate spreadsheet. Score reservations, receipt changes, substitutions, reversals and dispatch. Agree in advance which failures rule a product out regardless of total points.",
        "A cheaper package may cover every essential step. Compare training, data export and support before ordering custom work. For an accounting-led workflow, try this [TallyPrime comparison](https://www.vaslix.com/insights/custom-erp-vs-tally-manufacturing).",
      ),
    ],
  ),
  guide(
    "manufacturing-erp-kanpur-job-work",
    "Manufacturing ERP in Kanpur for job work",
    "Follow a sample footwear order from issue to return. Reconcile 120 pairs by size, identify eight pending pairs and plan a Kanpur factory pilot.",
    "Manufacturing",
    "manufacturing-erp",
    "Discuss a factory pilot",
    [
      "Use a separate job reference for each outside operation.",
      "Split returns into accepted and rejected quantities.",
      "Keep a size-wise balance with the job worker.",
    ],
    [
      section(
        "issue",
        "Where did the last eight pairs go?",
        "Consider a Kanpur footwear workshop sending 120 pairs of uppers for stitching. On Monday it sends 70 pairs in size 8 and 50 in size 9. On Thursday the worker returns 68 and 44 respectively. The outstanding balance is two pairs in size 8 and six in size 9.",
        "Use one row per size. Record the issue date, job number, worker, style, size, unit, quantity issued, quantity returned and evidence of receipt. If one worker handles several jobs for the same style, match the return to the job number before updating balances.",
      ),
      section(
        "return",
        "Can all 112 returned pairs be dispatched?",
        "Suppose three size 9 pairs need stitching corrections. Stores has received 112 pairs but only 109 passed inspection. Keep three on quality hold and eight outstanding with the worker. That reconciles to the 120 issued.",
        "If the three go out for repair, create a linked rework issue. Move them off the internal hold balance at the same time. An outstanding count of 11 should then show eight original pairs and three rework pairs.",
      ),
      section(
        "pilot",
        "How do you check a first software trial?",
        "Pick one worker and one order from a closed week. Enter the actual issue and return slips in sequence. Ask the supervisor to list the missing sizes and the buyer to explain the next material order. Compare both answers with the signed register.",
        "Use the [production inventory worksheet](https://www.vaslix.com/tools/manufacturing-inventory-calculator) for the next batch. Count only accepted pairs as usable stock. Keep the pending list visible until the last item comes back.",
      ),
    ],
  ),
  guide(
    "custom-erp-vs-tally-manufacturing",
    "Custom ERP vs TallyPrime for manufacturing",
    "Test job work, stock movements and accounts in TallyPrime before choosing a custom ERP. Use a sample return to decide which system owns each record.",
    "Comparison",
    "erp-development",
    "Discuss ERP integration",
    [
      "Try your current package with a real production exception.",
      "Decide which system owns stock and which posts financial entries.",
      "Reconcile a small pilot before moving historical records.",
    ],
    [
      section(
        "baseline",
        "What can you try in TallyPrime first?",
        "Start with the features your team already has. Tally documents [job work setup](https://help.tallysolutions.com/job-work-setup/) and [manufacturing journals](https://help.tallysolutions.com/manufacturing-journal/). Ask your implementer to show the configuration in your release with a copy of your own product list.",
        "Run one ordinary production order and then one exception. Record where staff re-enter a quantity, wait for approval or switch to a phone message to identify the right batch. If training or configuration removes the extra step, include that option in the comparison.",
      ),
      section(
        "trial",
        "When is a separate production app useful?",
        "Imagine an inspector receiving 50 units. She accepts 47 and photographs three defects. The supervisor needs to release the accepted units immediately and assign the others to rework. Ask the operator to complete this from the shop floor, including the photo and correction history.",
        "If the operator still needs a second register, price a small inspection app. Compare that with replacing the entire production process. A custom ERP becomes easier to justify when purchasing, planning and dispatch all rely on the same missing record.",
      ),
      section(
        "boundary",
        "How can two systems stay in sync?",
        "Write down a single owner for every field. For a trial, the workshop might own inspection status while accounts owns invoice numbers. Give every transfer a unique reference and resend one file deliberately in a test environment. A repeated file should leave the totals unchanged.",
        "Reconcile accepted quantity, value and exceptions at the end of a shift. Confirm available import formats and permissions before promising an integration. Put setup and maintenance for both options in the [ERP budget worksheet](https://www.vaslix.com/tools/erp-cost-calculator).",
      ),
    ],
  ),
  guide(
    "cold-storage-management-software-india",
    "Cold storage software for stock and rent",
    "Reconcile two chambers, a partial dispatch and a customer’s storage bill using a sample lot ledger for an Indian cold store.",
    "Cold storage",
    "cold-storage-erp",
    "Plan a cold storage pilot",
    [
      "Keep the customer and lot attached to every transfer.",
      "Balance the chamber and the whole store separately.",
      "Agree on the daily billing cut-off before calculating rent.",
    ],
    [
      section(
        "ledger",
        "Is a transfer the same as a dispatch?",
        "A customer brings 400 boxes into chamber 3. On day four the store moves 40 boxes into chamber 2. Chamber 3 now has 360 and chamber 2 has 40. The customer still has 400 boxes on site. Two linked entries for the movement make this easy to check.",
        "On day six the customer collects 100 boxes from chamber 3. The closing quantities are 260 and 40. A receipt for the dispatch should explain the reduction to 300. Without a receipt the supervisor needs a discrepancy report before closing the shift.",
      ),
      section(
        "rent",
        "How many box-days should appear on the bill?",
        "Assume an illustrative agreement that charges the closing count each day, with no minimum period. Over ten days the first five closes contain 400 boxes each and the next five contain 300. That gives 2,000 plus 1,500 box-days. At an example ₹2 per box-day the storage charge is ₹7,000.",
        "If the agreement also charges for boxes leaving on dispatch day, the same records give 100 additional box-days. That changes this bill by ₹200. Record the actual contract rule beside the calculation. Handling fees and temperature-based surcharges need separate entries.",
      ),
      section(
        "check",
        "What should a pilot prove?",
        "Choose one customer with a transfer, a partial withdrawal and a corrected gate pass. Ask the team to reproduce a closed bill from the register and list every movement behind one charge. Then reverse a duplicate transfer and compare both chamber balances again.",
        "Allow for barcode labels, device setup and opening stock checks in the [ERP budget](https://www.vaslix.com/tools/erp-cost-calculator). If a sensor feed is part of the scope, agree how staff will record gaps in its history.",
      ),
    ],
  ),
  guide(
    "crm-development-cost-india",
    "What does custom CRM development cost in India?",
    "Price a first CRM release for a sales team and test how many extra wins would cover setup and support with a free ROI worksheet.",
    "Pricing & ROI",
    "custom-crm",
    "Explore custom CRM development",
    [
      "Price one working lead journey first.",
      "Use gross profit per sale in your return estimate.",
      "Check how a slower rollout changes the first year.",
    ],
    [
      section(
        "scope",
        "What goes into a first CRM proposal?",
        "Take an enquiry that landed on a Friday evening. Who sees it on Monday? What if the customer calls twice? Ask for a demo of lead capture, duplicate checking, assignment, follow-up and reporting. Specify who can reassign a lead and who can export customer records.",
        "Separate build cost, contact migration and training from monthly hosting, messaging and support. Ask which integrations have usage charges. When comparing bids, give each team the same contact count, sales roles and sample import file.",
      ),
      section(
        "break-even",
        "What improvement covers the cost?",
        "Use illustrative inputs of ₹90,000 for setup and ₹5,000 a month for operation. The first year costs ₹1,50,000. At ₹5,000 gross profit per completed sale, recovering that amount takes 30 extra sales in the year.",
        "With 200 leads a month and conversion rising from 5% to 7%, expected sales rise from 10 to 14 a month. If that holds all year, the extra 48 sales add ₹2,40,000 in gross profit. Subtract ₹1,50,000 to get ₹90,000, or a 60% first-year return. Change the assumptions in the [CRM ROI calculator](https://www.vaslix.com/tools/crm-roi-calculator).",
      ),
      section(
        "adoption",
        "What if training takes three months?",
        "If improvement starts in month four, only nine months deliver extra sales. That means 36 more sales, or ₹1,80,000 in added gross profit. With the same full-year costs the return falls to 20%. Flat conversion would leave the entire cost to recover elsewhere.",
        "Track qualified leads and wins by source before rollout. Have a team leader review missed follow-ups weekly. A shift toward higher-intent leads can change conversion even if staff use exactly the same process.",
      ),
    ],
  ),
];
