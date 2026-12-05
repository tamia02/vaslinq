import type { Article } from "./insights";

export const MORE_ARTICLES: Article[] = [
  {
    slug: "freelancer-invoice-india-gst-fields",
    title: "A freelancer invoice for India: the fields to fill, GST or not",
    category: "Free tools",
    excerpt: "What goes on a freelance invoice in India, which GST fields are optional, and how to make a clean PDF for free without signing up.",
    description:
      "What to put on a freelancer invoice in India: invoice number, dates, GSTIN, place of supply, HSN or SAC code and UPI details. Make a clean PDF with a free invoice generator and no sign-up.",
    published: "2026-12-02",
    readMins: 5,
    icon: "receipt_long",
    takeaways: [
      "A clear invoice needs your details, the client's details, a number, dates, line items, the total and how to pay you.",
      "GST fields only matter if you are registered. If you are, you choose the tax type yourself and confirm it with your accountant.",
      "A free invoice generator can lay the invoice out for you, but it does not decide your tax. That part stays with you.",
    ],
    sections: [
      {
        id: "basic-fields",
        heading: "Start with the basics every invoice needs",
        paragraphs: [
          "A late payment often starts with an unclear invoice. The client cannot tell what they are paying for, who to pay or by when. Fix that first, before you think about tax.",
          "Whatever you charge, put these on the page:",
        ],
        bullets: [
          "Your name or business name, email and address if you want it shown.",
          "The client's name or company, and their email or address if you have it.",
          "A unique invoice number, such as INV-0001, so both sides can find it later.",
          "The issue date and the due date.",
          "Each item with a short description, quantity, rate and amount.",
          "The subtotal, any discount, any tax, and the total, in the currency you agreed.",
          "Notes on how to pay and what happens if payment is late.",
        ],
      },
      {
        id: "gst-fields",
        heading: "The GST fields, and when you can skip them",
        paragraphs: [
          "If you are not registered for GST, you can leave the GST fields empty and, if you need to, add one plain tax percentage. If you are registered, an invoice usually carries a few more details.",
          "The Vaslix invoice generator has optional fields for these: GST type (CGST plus SGST, or IGST), your GSTIN, the client's GSTIN, place of supply, an HSN or SAC code, and whether tax is payable on reverse charge.",
          "One thing to be clear about. You pick the GST type yourself. The tool does not work out which one applies, and it does not check rates or state rules. Which type applies depends on where you and the client are and on the place of supply, so confirm it with your accountant or the official GST rules.",
        ],
      },
      {
        id: "get-paid",
        heading: "Make it easy to get paid",
        paragraphs: [
          "Add your UPI ID if you take UPI. The generator shows a Pay by UPI line on the invoice when you fill it in. Put the due date where the client will see it, and keep your payment terms short and plain.",
          "Pick the currency you actually bill in. The tool offers USD, INR, EUR and GBP.",
        ],
      },
      {
        id: "free-tool",
        heading: "Make the PDF for free",
        paragraphs: [
          "Open the free invoice generator, fill in your details, add your items and choose a template: Classic, Minimal or Bold. Then use Download or Print PDF and save it as a PDF from your browser's print window.",
          "There is no sign-up. Your entries and logo are saved only in your browser on your device, and the tool does not upload them. On a shared computer, use Clear saved data when you finish.",
          "Invoices made this way are for your own records. Tax and invoicing rules differ by country, so check with an accountant if you are unsure.",
        ],
      },
    ],
    cta: { label: "Try the free invoice generator", href: "https://invoice.vaslix.com/" },
  },
  {
    slug: "can-ai-search-read-your-website-robots-txt",
    title: "Can AI search read your website? Check robots.txt and a few basics",
    category: "Free tools",
    excerpt: "Which AI crawlers your robots.txt lets in, what a page needs so a machine can read it, and a free check that shows both in a few seconds.",
    description:
      "Can AI crawlers from OpenAI, Google, Anthropic and Perplexity read your site? Check your robots.txt rules and a few on-page basics with a free AI search visibility checker. No sign-up.",
    published: "2026-12-03",
    readMins: 5,
    icon: "travel_explore",
    takeaways: [
      "A robots.txt rule can block an AI crawler from your pages without you noticing.",
      "Readable page text, clear headings and structured data make a page easier for a machine to read.",
      "No tool can promise an AI will mention you. A check can only show what stands in the way of reading your page.",
    ],
    sections: [
      {
        id: "robots-first",
        heading: "Start with robots.txt",
        paragraphs: [
          "Your robots.txt file tells crawlers which parts of your site they may fetch. It sits at the root of your domain, for example yoursite.com/robots.txt. If a crawler is blocked there, it is not expected to read your pages at all.",
          "Many sites block a crawler by accident, for example with a broad rule copied from a template. It is worth a two minute look.",
        ],
      },
      {
        id: "two-kinds-of-bots",
        heading: "Search bots and training bots are different choices",
        paragraphs: [
          "Some crawlers fetch pages so an AI search tool can show or cite them. Others collect text to train models. You can allow one kind and block the other.",
          "Training bots are your call. Blocking a search bot means that tool is not expected to show your pages. Also keep in mind that allowed in robots.txt does not prove a bot can actually reach your site. A firewall or login wall can still stop it.",
        ],
      },
      {
        id: "page-basics",
        heading: "What a page needs to be readable",
        paragraphs: ["Once crawlers are allowed in, the page itself has to make sense to a machine. A few plain things help:"],
        bullets: [
          "Real text in the page, not only text inside images.",
          "Headings that say what each section covers.",
          "Structured data where it fits, such as article or organization details.",
          "A page that loads without needing a login.",
        ],
      },
      {
        id: "free-check",
        heading: "Run a free check",
        paragraphs: [
          "The Vaslix AI search visibility checker does this in a few seconds. Paste the address of a public page. It fetches that page once, reads your robots.txt, and runs a checklist on the page text, headings, structured data and crawler rules.",
          "You get a score, a view of which crawlers from OpenAI, Google, Anthropic and Perplexity your robots.txt allows or blocks, and a short list of fixes in priority order. Nothing you enter is stored by Vaslix.",
          "Be clear about what the score is. It is Vaslix's own checklist weighting, a rough guide to technical readiness. It does not measure traffic, rankings or backlinks, does not test how an AI answers questions, and does not change your site. Fixing the issues is up to you.",
        ],
      },
    ],
    cta: { label: "Try the free AI search visibility checker", href: "https://aeo.vaslix.com/" },
  },
  {
    slug: "save-resume-as-pdf-ats-readable",
    title: "How to save your resume as a PDF that screening software can read",
    category: "Careers",
    excerpt: "A resume can look fine and still be hard for software to read. Here is how to save a PDF with real text, and a short check to run before you apply.",
    description:
      "How to save a resume as a PDF with real, selectable text. Plain steps for the print box settings, what to avoid in the layout, and a free resume maker with 10 single-column templates. No sign-up.",
    published: "2026-12-05",
    readMins: 5,
    icon: "picture_as_pdf",
    takeaways: [
      "Save the PDF from text, not from a picture of text, so the words can be selected and copied.",
      "A plain single-column layout is the easiest kind for screening software to read.",
      "No format can promise to pass an employer's screening. Each employer sets up their own software.",
    ],
    sections: [
      {
        id: "why-pdf-text",
        heading: "Why the text inside the PDF matters",
        paragraphs: [
          "Many employers run resumes through software before a person reads them. That software needs to pull the words out of your file. A PDF that holds real text works. A PDF that is only a scan or a screenshot holds a picture, and the words may not be read at all.",
          "A quick test: open your PDF, try to select a line with your mouse and paste it into a notes app. If the words come out, the text is real.",
        ],
      },
      {
        id: "layout",
        heading: "Keep the layout simple",
        paragraphs: ["Layout choices that make a resume harder for software to read:"],
        bullets: [
          "Tables and text boxes that split your content into pieces.",
          "Two or three columns, which can scramble the reading order.",
          "Photos, icons and graphics that carry information.",
          "Unusual fonts that may not embed properly.",
        ],
      },
      {
        id: "save-steps",
        heading: "Save the PDF from the print box",
        paragraphs: [
          "If you build your resume in a browser, the print box is a simple way to get a PDF with real text. The steps in the Vaslix resume maker are:",
        ],
        bullets: [
          "Press Download PDF so your browser opens its print box.",
          "Choose Save as PDF as the printer.",
          "Set Margins to None.",
          "Untick Headers and footers, so no date, page title or web address prints on your resume.",
        ],
      },
      {
        id: "check",
        heading: "A short check before you apply",
        paragraphs: ["Run these four checks on the saved file:"],
        bullets: [
          "Select and copy a few lines. Do the words come out in the right order?",
          "Is your name and contact line plain text near the top?",
          "Does every section have a clear heading, such as Experience and Education?",
          "Are the keywords from the job post that are true for you actually in the resume?",
        ],
      },
      {
        id: "free-tool",
        heading: "Build and save it free",
        paragraphs: [
          "The Vaslix resume maker has 10 templates. All of them are single column, use standard fonts and real text, with no tables, photos or graphics. It also has a keyword finder: paste a job post and it lists the skills and repeated terms the post asks for, so you can check that the ones true for you appear in your resume.",
          "It is free, with no sign-up. What you type is saved only in your browser. The keyword finder catches common skill words and can miss niche ones, so read the job post yourself too.",
          "Be clear about what it cannot do. No template can guarantee passing any employer's screening, and the tool does not promise interviews or job offers. Only add skills you really have, and read every line before you send it.",
        ],
      },
    ],
    cta: { label: "Make your resume free", href: "https://resume.vaslix.com/" },
  },
];
