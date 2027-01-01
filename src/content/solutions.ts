export type Solution = {
  slug: string;
  name: string;
  title: string;
  description: string;
  heading: [string, string];
  intro: string;
  shape: "block" | "crystal" | "ring" | "knot";
  situation: string;
  stages: [string, string][];
  pilot: string;
  questions: [string, string][];
  related: string[];
};

export const solutions: Solution[] = [
  {
    slug: "erp-development",
    name: "Custom ERP development",
    title: "Custom ERP Software Development in India",
    description: "Plan a custom ERP for purchasing, stock, production and project costing. Vaslix builds connected business software from Kanpur for teams across India.",
    heading: ["Custom ERP", "development in India"],
    intro: "Give purchasing, stores and finance one view of an order. We build ERP software around the way your teams request materials, approve spending and reconcile deliveries.",
    shape: "block",
    situation: "What happens when only part of an order arrives?",
    stages: [
      ["Purchase request", "A buyer requests 100 cartons. The manager approves a supplier, unit rate and delivery date. The approved order becomes the reference for stores and finance."],
      ["Goods receipt", "Stores receives 80 cartons and flags five for inspection. The stock view shows 75 available, five on hold and 20 still due from the supplier."],
      ["Invoice review", "If the supplier bills for all 100, accounts can see the difference before authorising payment. A second delivery or a credit note closes the outstanding quantity."],
    ],
    pilot: "Start with one store and one supplier. Bring a blank purchase order, a receipt format and your approval rules. We can prototype partial deliveries and returns before migrating opening balances.",
    questions: [
      ["Do we need custom ERP or an existing package?", "If a standard package already handles your process, configuration may be enough. A custom build is worth exploring when exceptions, approval limits or integrations repeatedly force people back into spreadsheets."],
      ["Can we keep our accounting software?", "Often, yes. We first check supported exports, API access and which system owns each record. A reconciliation report can help the accounts team compare totals before a wider rollout."],
      ["What affects ERP development cost?", "Compare the same modules, users, sites and integrations over twelve months. In our ERP calculator example, ₹3.5 lakh upfront plus ₹15,000 monthly comes to ₹5.3 lakh in year one. Ask which data migration, training and support costs are included. This example is for comparison, not a quote."],
    ],
    related: ["manufacturing-erp", "construction-erp", "cold-storage-erp", "uttar-pradesh"],
  },
  {
    slug: "cold-storage-erp",
    name: "Cold storage ERP",
    title: "Cold Storage ERP Software Development in India",
    description: "Track lots across cold storage chambers, reconcile dispatches and calculate rent by customer. Explore a sample ERP workflow for Indian cold stores.",
    heading: ["Cold storage", "ERP software"],
    intro: "Run the store on one record: what is in which chamber, whose it is, how long it has been there, and what left with proof. We build it around the register your floor already keeps.",
    shape: "ring",
    situation: "A client says 40 boxes are missing from chamber 3. Where do you look first?",
    stages: [
      ["Inbound lot", "A truck arrives with 400 boxes for two clients. Receiving records the client, the lot, the chamber, the quantity and the entry temperature. The chamber view shows the space left before the next truck is promised."],
      ["Storage and movement", "Boxes move between chambers when one is defrosted or a client consolidates. Each movement keeps the lot intact, so the client balance follows the stock instead of living in a separate register."],
      ["Outbound and billing", "Dispatch records what left, when, and who signed for it. Billing then works from movements and days in storage, not from a month-end reconstruction of paper slips."],
    ],
    pilot: "Start with one chamber and one client. Bring a day of gate entries, a temperature log sheet and last month's bill. We rebuild that month from the records and check whether the total matches what you actually charged.",
    questions: [
      ["Can it handle storage rent and equipment service together?", "Yes. Storage is billed on quantity and days held; service work is billed per visit or per job card. The two ledgers stay separate and both roll into one statement per client."],
      ["Do we have to replace our accounting software?", "Usually not. The cold store system owns stock, movements and job cards; accounting keeps the ledgers and tax filings. We agree which system is the source for each number and reconcile the totals before go-live."],
      ["Can we bring data across from Zoho or spreadsheets?", "Often, yes. We list the fields that actually matter, export what exists, and map them before importing. Anything that will not map cleanly is flagged for your team to decide, not guessed at."],
    ],
    related: ["manufacturing-erp", "erp-development"],
  },
  {
    slug: "manufacturing-erp",
    name: "Manufacturing ERP",
    title: "Manufacturing ERP Software Development in India",
    description: "Custom manufacturing ERP for factories in Kanpur, Uttar Pradesh and across India. Plan material needs, job work, stock, quality checks and dispatch.",
    heading: ["Manufacturing", "ERP software"],
    intro: "Track a customer order from the bill of materials to dispatch. Vaslix builds software for Indian manufacturers who need to see stock, production and outsourced job work together.",
    shape: "crystal",
    situation: "Can a footwear unit ship 240 pairs on Friday?",
    stages: [
      ["Check materials", "A Kanpur factory receives an order for 240 pairs across four sizes. The planner compares the size breakdown with soles in stock. Twenty missing pairs of size 8 soles trigger a purchase request."],
      ["Follow job work", "The supervisor issues 120 pairs of uppers for stitching. The contractor returns 112. The job card keeps eight outstanding and records the next promised date."],
      ["Release finished stock", "Quality control separates passed pairs from rework by size. Dispatch sees the quantity ready to pack against the original order and can flag a short shipment before printing the packing list."],
    ],
    pilot: "Pick one product family. Share a sample bill of materials, a job card and a stock ledger with private data removed. Test an order with scrap, rework and a partial dispatch against the numbers your team already trusts.",
    questions: [
      ["Can we test a Kanpur job-work order first?", "Yes. Pick one style, one vendor and a closed week of issue and return slips. We can check the outstanding balance by size and compare accepted pairs with your dispatch sheet before adding another department."],
      ["Can the ERP handle size, colour and batch variants?", "We can model stock by variant, location and batch. In a demo, reserve 20 size-eight soles for another job and check that the new order can only allocate the remaining size-eight stock. We agree which combinations need labels, separate costs or traceability before designing the item master."],
      ["How do we account for outsourced production?", "An issue register can track material sent to each vendor, the quantity returned, accepted wastage and outstanding work. Your team decides who can close a discrepancy."],
      ["Can we migrate from Zoho or a set of spreadsheets?", "Often. We start by listing the records that matter, item master, open orders, stock and outstanding job work, then map and import them. Differences are listed for your team rather than silently merged."],
      ["Can a factory start without barcode scanners?", "Yes. We can start with manual entries on a phone or workstation and assess barcode labels later. The pilot should test connectivity on the shop floor and the devices operators actually use."],
    ],
    related: ["erp-development", "cold-storage-erp", "mobile-app-development", "uttar-pradesh"],
  },
  {
    slug: "construction-erp",
    name: "Construction ERP",
    title: "Construction ERP Software India | BOQ & RA Billing",
    description: "See a sample RA bill for 150 m² of flooring. Check BOQ quantities and contractor bills with a free calculator, then plan a custom ERP for your sites.",
    heading: ["Construction ERP", "for contractors"],
    intro: "Track site costs, materials and contractor bills across India. Try a running account (RA) bill with your own quantities, then plan a custom ERP with our team in Kanpur.",
    shape: "block",
    situation: "How much work is ready to bill this month?",
    stages: [
      ["Set the BOQ", "A contractor has 1,000 square metres of flooring in the bill of quantities (BOQ). The project manager assigns an approved rate, a subcontractor and a site budget."],
      ["Record progress", "The site engineer records 420 square metres completed to date. A supervisor verifies 400 and flags 20 for rework. Material receipts and transfers stay attached to the site."],
      ["Check the running bill", "The previous running account bill covered 250 square metres. That leaves 150 newly verified square metres for this bill. Accounts checks the agreed rate, retention and approved variations before sign-off."],
    ],
    pilot: "Start with one active project and one subcontract. Bring a redacted BOQ, a measurement sheet and a previous bill. Compare a trial running bill with the calculation approved by your accounts team.",
    questions: [
      ["What should I check before buying construction ERP software?", "Try one closed project with your own BOQ, a disputed measurement and a partial payment. Check that the site engineer can record progress, the manager can return a line for correction and accounts can export the approved bill with its revision history."],
      ["How do I compare the cost of two proposals?", "Ask each supplier to quote the same number of users and sites. Add setup, migration and training to a full year of licences, hosting and support. Check what changes if you add a site mid-year."],
      ["Can we track transfers between construction sites?", "We can record the issuing site, receiving site, item, quantity and acknowledgement. Unconfirmed deliveries can stay in transit until the receiving store verifies them."],
      ["Can work continue when a site has poor internet?", "An offline-capable site app can queue selected records and photos. We define what staff can edit offline and how conflicting changes should be reviewed after synchronisation."],
      ["Can the system handle different contract terms?", "We scope retention, variations, approval limits and measurement units by contract. Your authorised reviewer checks the billing rules and exceptions before production use."],
    ],
    related: ["mobile-app-development", "erp-development", "custom-crm"],
  },
  {
    slug: "custom-crm",
    name: "Custom CRM development",
    title: "Custom CRM Software Development Company in India",
    description: "Build a CRM for sales enquiries, lead assignment, quotations and follow-ups. Vaslix connects websites, WhatsApp and business software from Kanpur, India.",
    heading: ["Custom CRM", "for sales teams"],
    intro: "Give every enquiry an owner and a next step. We build CRM software for teams that manage customer conversations across forms, calls, email and WhatsApp.",
    shape: "ring",
    situation: "Who follows up when a customer asks for a revised quote?",
    stages: [
      ["Match the enquiry", "A distributor receives a website enquiry and a second message from the same buyer. The CRM suggests a possible match so a salesperson can check the details before merging records."],
      ["Assign the quote", "The account owner records quantities, attaches a quote and sets a follow-up date. A pricing exception goes to a manager with the previous version visible for comparison."],
      ["Review next actions", "A team lead can see overdue quotes grouped by owner. A won deal can create a sales order in the ERP once the customer and final amounts are confirmed."],
    ],
    pilot: "Choose one sales pipeline. Bring your stage names, a blank quotation and two anonymised examples of missed follow-ups. Test reassignment, duplicates and a revised quote before importing a full customer list.",
    questions: [
      ["Can the CRM connect to WhatsApp Business?", "We can scope an approved WhatsApp Business integration after checking account access, message permissions and provider fees. The sales team can review a draft before it is sent."],
      ["Can we migrate leads from Excel?", "We can map columns, flag missing owners and check duplicates in a test import. Your team verifies a sample and the record counts before the final transfer."],
      ["How is CRM different from ERP?", "A CRM handles customer relationships, enquiries and sales activity. ERP handles fulfilment, purchasing and operations. The handover between them is often an approved order."],
    ],
    related: ["erp-development", "mobile-app-development", "uttar-pradesh"],
  },
  {
    slug: "mobile-app-development",
    name: "Business app development",
    title: "Custom Business App Development in India",
    description: "Vaslix develops mobile and web apps for field sales, site reporting and service teams. Plan offline forms, approvals and ERP or CRM integrations.",
    heading: ["Business apps", "for field teams"],
    intro: "Let staff enter orders, photos and service notes where the work happens. We build mobile and web apps that connect field teams to the office.",
    shape: "knot",
    situation: "What happens when a sales rep loses signal?",
    stages: [
      ["Capture the order", "A rep visiting a retailer records items and quantities from a saved catalogue. The app marks the order as a draft on the device so the rep knows it has not reached the office."],
      ["Sync once", "When connectivity returns, the app checks for duplicate submissions and price changes. A changed price goes back for review before the order is accepted."],
      ["Confirm fulfilment", "The office approves the order in the connected ERP. The rep sees a reference number and can confirm the expected delivery with the retailer."],
    ],
    pilot: "Choose one task that currently depends on a phone call or spreadsheet. Test it on a real field device with weak connectivity, an interrupted upload and a second sync attempt.",
    questions: [
      ["Do we need an Android app, an iPhone app or a web app?", "A mobile web app can work well for connected teams using different devices. We assess Android and iOS builds when offline use, notifications or device features are important."],
      ["Can an app use our existing ERP or CRM?", "We check available interfaces and permissions first. Where a direct API is unavailable, a scheduled file exchange may suit workflows that do not require instant updates."],
      ["Who looks after the app after launch?", "The proposal can define source-code handover, store accounts, release responsibilities and ongoing support. We agree those details before the build starts."],
    ],
    related: ["construction-erp", "custom-crm", "manufacturing-erp"],
  },
  {
    slug: "uttar-pradesh",
    name: "Software in Uttar Pradesh",
    title: "Custom Software Development in Uttar Pradesh",
    description: "Kanpur-based Vaslix builds ERP, CRM and field apps for businesses in Uttar Pradesh. Explore a phased rollout across a factory, site or branch office.",
    heading: ["Custom software", "in Uttar Pradesh"],
    intro: "Vaslix is based in Kanpur and works online across Uttar Pradesh. We plan ERP, CRM and app projects around the records that move between your branches, factories and field teams.",
    shape: "ring",
    situation: "How can two branches move off separate spreadsheets?",
    stages: [
      ["Agree on shared records", "Suppose a Kanpur warehouse supplies a sales team in Lucknow. Both branches use different item names. The first step is a shared item list, units and branch codes that both managers approve."],
      ["Pilot one transfer", "The warehouse records a dispatch and the receiving branch confirms the quantity. A shortage stays open with an assigned reviewer. Each team sees its own actions and the same order reference."],
      ["Expand in stages", "Compare opening and closing balances for a sample period. Once both branches sign off, repeat the import with the next location and use the same checklist for staff training."],
    ],
    pilot: "For a remote planning session, bring a blank order form, the report you use at month end and the roles that approve changes. We can review a shared prototype and agree where Hindi or English labels will help operators.",
    questions: [
      ["How do we review a project outside Kanpur?", "Our team works online. We share screen recordings or a test link, review one workflow at a time and collect sign-off from the people who will use it."],
      ["Can a small business start with a single module?", "Yes. Start with a clear bottleneck such as pending purchase approvals or overdue quotations. Other modules can follow once the first one is working for your team."],
      ["What should a software proposal include?", "Ask for the first release, exclusions, migration plan, test cases, hosting arrangements and support terms in writing. Identify the person responsible for each approval."],
    ],
    related: ["manufacturing-erp", "construction-erp", "cold-storage-erp", "custom-crm"],
  },
];
