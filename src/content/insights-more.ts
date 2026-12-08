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
  {
    slug: "how-long-should-a-resume-be",
    title: "How long should a resume be? The one-page rule and when to break it",
    category: "Careers",
    excerpt: "One page fits most resumes. Here is the simple rule for freshers and experienced professionals, what to cut when you run over, and what deserves the space.",
    description:
      "How long a resume should be: the one-page rule for freshers, when two pages make sense, what to cut, what to keep, and a free resume maker with 10 templates and no sign-up.",
    published: "2026-12-06",
    readMins: 4,
    icon: "description",
    takeaways: [
      "One page fits most people with under ten years of experience. Freshers almost always need only one page.",
      "Two pages are fine for long careers when every line is recent, relevant and provable.",
      "No length rule wins an interview. Relevance decides; length only keeps the resume readable.",
    ],
    sections: [
      {
        id: "why-length",
        heading: "Why length matters at all",
        paragraphs: [
          "A recruiter gives a resume a short first look, often well under a minute. A tight page makes the best lines easy to find. A long, padded resume buries them.",
          "Screening software does not reject a resume for being two pages. Length is a human problem: it decides how quickly a person can see why you fit the role.",
        ],
      },
      {
        id: "the-rule",
        heading: "The simple rule",
        paragraphs: [
          "If you are a fresher or have under ten years of experience, aim for one page. Most resumes fit this group, and one page forces you to keep only what helps this application.",
          "Use two pages only when the career is long and the second page is as strong as the first: leadership roles, a long project list, or publications the job actually asks for. If page two holds filler, cut the filler instead.",
        ],
      },
      {
        id: "what-to-cut",
        heading: "What to cut when you run over",
        paragraphs: ["These take space and rarely help:"],
        bullets: [
          "Roles or projects from many years ago that no longer match the work you want.",
          "The line about references being available on request. It is assumed.",
          "An objective paragraph that only says you are hardworking and motivated.",
          "Your full postal address. City and email are enough.",
          "School marks once you have a degree and real work to show.",
          "Duties repeated under every role. Say each thing once, where it fits best.",
        ],
      },
      {
        id: "what-to-keep",
        heading: "What earns its space",
        paragraphs: [
          "Keep recent and relevant work, and say what changed because you were there. Numbers help: sales closed, tickets resolved, money saved, time cut.",
          "Keep the skills the job post asks for that are true for you. The Vaslix resume maker has a keyword finder: paste the job post and it lists the skills and repeated terms in it, so you can check your resume mentions the ones you genuinely have.",
        ],
      },
      {
        id: "free-tool",
        heading: "Rebuild it tight, free",
        paragraphs: [
          "The Vaslix resume maker has 10 single-column templates with standard fonts and real, selectable text, so a one-page layout stays clean instead of cramped. It is free, needs no sign-up, and what you type is saved only in your browser.",
          "What it does not do: it cannot decide what matters in your career, and no template or length can promise an interview. Cut honestly, keep only what you can back up, and read every line before you send it.",
        ],
      },
    ],
    cta: { label: "Make your resume free", href: "https://resume.vaslix.com/" },
  },
  {
    slug: "find-keywords-in-job-description",
    title: "How to find the keywords in a job description (and use them honestly)",
    category: "Free tools",
    excerpt: "Job posts hide the exact words screeners and software look for. Here is how to pull them out in minutes and check your resume against them, free.",
    description:
      "How to find the keywords in a job description: read for must-haves, repeated terms and tool names, or paste the post into a free keyword finder and check your resume against the list.",
    published: "2026-12-07",
    readMins: 4,
    icon: "manage_search",
    takeaways: [
      "The skills and repeated terms in a job post are the keywords your resume gets checked against, by software and by busy recruiters.",
      "You can find them by reading closely, or paste the whole post into a keyword finder and get the list in seconds.",
      "Use only the keywords that are true for you, in your own sentences. Copy-pasting the job post backfires.",
    ],
    sections: [
      {
        id: "why-keywords",
        heading: "Software and recruiters scan for the same words",
        paragraphs: [
          "Most companies that collect applications online use software to sort them, and the people who read resumes after that spend seconds on the first pass. Both are looking for the same thing: does this resume mention the skills, tools and experience the job post asks for?",
          "That is what people mean by resume keywords. They are not magic. They are simply the words of the job post: the skills it lists, the tools it names, the qualifications it repeats. If those words are true for you and your resume never says them, you can be filtered out before anyone reads a line.",
        ],
      },
      {
        id: "find-by-hand",
        heading: "How to spot the keywords by reading",
        paragraphs: [
          "You can do this with a careful read. Open the job post and look for:",
        ],
        bullets: [
          "The must-haves. Words near \"required\", \"must have\" or \"minimum\" carry the most weight.",
          "Repeated terms. A skill mentioned three times matters more than one mentioned once.",
          "Named tools, languages and certifications. These are exact-match words, so use the same spelling the post uses.",
          "The job title itself and its close synonyms. If the post says \"customer support associate\" and your resume only says \"client servicing\", both of you mean the same thing and neither of you can tell.",
          "The nice-to-haves. Words near \"preferred\" or \"a plus\" are worth including only if they are true for you.",
        ],
      },
      {
        id: "faster-way",
        heading: "The faster way: paste the post into a keyword finder",
        paragraphs: [
          "Reading by hand works, but it is slow when you apply to many jobs. The Vaslix resume maker has a keyword finder built in: paste the full job post and it lists the skills and repeated terms it finds, so you can see at a glance what the post emphasizes.",
          "It runs entirely in your browser, it is free, and it needs no sign-up. The job post you paste is not uploaded anywhere.",
        ],
      },
      {
        id: "use-honestly",
        heading: "Use the keywords without stuffing",
        paragraphs: [
          "Take the list and check it against your resume. Where a keyword is true for you, make sure it appears in your own sentences: in your summary, your skills list, or next to the role where you actually used it. Same meaning, same words.",
          "Two things not to do. First, never claim a skill you do not have; a keyword that gets you an interview you cannot survive costs more than it earns. Second, skip the old tricks, like pasting the whole job post into the resume in white text. Modern screening software strips formatting, recruiters have seen it for years, and it reads exactly like what it is.",
        ],
      },
      {
        id: "limits",
        heading: "What keywords cannot do",
        paragraphs: [
          "Keywords get your resume read. They do not get you the job. Once a person opens it, the substance has to hold: what you did, where, and what changed because you were there.",
          "So match honestly, then spend your real effort on the lines that prove the keywords true. No tool, including ours, can promise an interview, and you should be suspicious of any that does.",
        ],
      },
    ],
    cta: { label: "Try the keyword finder free", href: "https://resume.vaslix.com/" },
  },
  {
    slug: "free-resume-builders-2027-what-free-means",
    title: "Free resume builders in 2027: what \"free\" actually means",
    category: "Free tools",
    excerpt: "Some resume builders are free to start, free with a watermark, or free until the download button. Here is how to tell which is which before you spend an hour in one.",
    description:
      "Free resume builder can mean four different things: free to start, free with a watermark, free with an account, or fully free. A short checklist to tell them apart in 2027, and where Vaslix fits.",
    published: "2026-12-08",
    readMins: 4,
    icon: "description",
    takeaways: [
      "\u201cFree resume builder\u201d covers everything from fully free tools to trials that renew at $25.95 every four weeks. The pricing page, not the homepage, tells you which one you are on.",
      "Before you spend an hour building, check three things: can you download without paying, is there a watermark, and do you need an account.",
      "Vaslix Resume Maker is fully free with no sign-up at any step; your information stays in your browser.",
    ],
    sections: [
      {
        id: "four-kinds-of-free",
        heading: "\u201cFree\u201d means at least four different things",
        paragraphs: [
          "Search for a free resume builder and you will find tools using the word for very different deals. Some are free to start: you can type your whole resume in, and the paywall appears at the download button. Some are free with a catch: the PDF carries the builder\u2019s logo or watermark. Some are free with an account: genuinely no charge, but you register first, and the free tier keeps one resume while paid plans keep several. And a few are simply free.",
          "None of these are scams, except the ones that hide it. But they cost you different things: money, a branded resume, your email address, or nothing at all. Knowing which deal you are taking before you invest an hour is the whole game.",
        ],
      },
      {
        id: "check-before-you-build",
        heading: "Three things to check before you spend an hour",
        paragraphs: [
          "You can find all three answers on the builder\u2019s pricing page in about a minute. It is worth the minute.",
        ],
        bullets: [
          "Can you download the PDF without paying? Look for the words on the pricing page, not the homepage. \u201cStart for free\u201d often means the download is paid. As of December 2026, one well-known builder shows a 14-day trial at $5.95 that renews at $25.95 every four weeks.",
          "Is there a watermark? Some free tiers stamp the builder\u2019s brand on the file you send to employers.",
          "Do you need an account, and at which step? Some tools let you build first and ask at download. A very few ask for nothing at all.",
        ],
      },
      {
        id: "where-vaslix-fits",
        heading: "Where our own tool fits",
        paragraphs: [
          "Full disclosure: we make one of these tools, so read this paragraph the way you would read any maker talking about itself. The Vaslix resume maker is free, all of it, with no sign-up at any step including the PDF download. It offers ten single-column templates, exports a PDF with real selectable text, and includes a keyword finder that reads a pasted job post. Your information stays in your browser; it is not uploaded to a server.",
          "If you want to check us against others, we published a short comparative review of five free resume builders on Zenodo, the CERN research repository, with the method and sources listed: doi.org/10.5281/zenodo.24948859. It covers what each tool\u2019s own site says about its free tier, and it names its conflict of interest on the first page.",
        ],
      },
      {
        id: "which-one-to-pick",
        heading: "Picking the right kind of free for you",
        paragraphs: [
          "If you prefer open-source software, Reactive Resume is free and open source with PDF and Word export. If you are comfortable registering and want a polished editor, FlowCV\u2019s free plan keeps one resume forever with no watermark. If you want to build and download without creating any account, that is the gap our tool was built to fill.",
          "Whatever you pick, the builder only formats the document. What gets you the interview is still the substance: what you did, where, and what changed because you were there.",
        ],
      },
    ],
    cta: { label: "Build your resume free", href: "https://resume.vaslix.com/" },
  },
];
