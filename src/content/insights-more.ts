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
];
