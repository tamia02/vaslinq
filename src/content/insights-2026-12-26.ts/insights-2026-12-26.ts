export const LATEST_ARTICLES = [
  {
    slug: "student-resume-format-2027",
    title: "Student resume format 2027: the section order that gets the rest read",
    category: "Resume & Job Search",
    excerpt: "Most student resumes are not rejected for what they say. They are rejected because the top third of the page shows a photo, an objective line and no projects. Here is the order that works, and the formatting that survives screening software.",
    description: "Student resume format for 2027: which section goes first, how long the page should be, the margins and type that survive screening software, what to cut, and three checks before you send it.",
    published: "2026-12-26",
    readMins: 6,
    icon: "assignment",
    takeaways: [
      "Put education and projects in the top third. Whatever sits there is what the first glance reads.",
      "One page, one column, real text. Two-column layouts and text inside images are what screening software drops.",
      "Every bullet ends with something checkable: a number, a tool, or a named outcome.",
      "Cut the photo, the objective line and the references sentence. None of them earn the space.",
    ],
    sections: [
      {
        id: "first-screen",
        heading: "What the first screen actually shows",
        paragraphs: [
          "A resume is read twice before anyone decides anything: once by a person glancing at the top of the page, and once by screening software parsing the whole file into fields. Format decides both outcomes, which is why section order matters more than most students expect.",
          "On a phone, the reader sees the name, one line of contact, and whatever section you put first. If that section is an objective statement saying you are seeking a challenging role in a growth-oriented organisation, the top third of the page has said nothing about you. If it is education plus two projects, the top third has already said what you can do.",
          "The parser reads differently but punishes the same mistakes. It walks the page looking for headings it recognises, then pulls the lines under them into education, experience and skills fields. A layout that looks tidy to a person can hand the parser a mess of interleaved dates and section names.",
        ],
      },
      {
        id: "the-order",
        heading: "The order that works",
        paragraphs: [
          "For a student or a recent graduate, this order does the most work in the least space:",
        ],
        bullets: [
          "Education: degree, institution, years, and one detail that matters, such as relevant modules or a first division.",
          "Projects: two or three, each two lines, each with a tool and an outcome. Coursework counts.",
          "Experience: internships, part-time work, freelance work, campus roles. Short entries are fine.",
          "Skills: the tools and methods the job post names, and only the ones you can defend in an interview.",
          "Certifications: issuer and year, if they are current.",
        ],
      },
      {
        id: "when-to-swap",
        heading: "When to swap the first two",
        paragraphs: [
          "If you have a substantial internship in the field you are applying to, put experience above projects. If you are applying for a master's programme or a research role, keep education first and turn the thesis or final-year project into a project entry with a result attached.",
          "The rule underneath the order is simple: whatever proves you can do the work goes as high as it can go.",
        ],
      },
      {
        id: "length-and-type",
        heading: "Length, margins and type",
        paragraphs: [
          "One page until you have roughly five years of work behind you. Body text at 10.5 to 11.5 point, line spacing around 1.15 to 1.3, and margins of 1.5 to 2 cm. A4 for India, the UK and most of Europe; Letter if the employer is in the United States. Margins under a centimetre look cramped in print even when they look fine on a laptop screen.",
          "One font family in two weights. Bold for headings and job titles, regular for body text. Keep everything near-black; one accent colour on your name is plenty, and colour carries no meaning to a parser.",
        ],
      },
      {
        id: "what-breaks-parsing",
        heading: "What breaks the parse",
        paragraphs: [
          "Single column, always. Screening software reads left to right down the page, so a two-column layout can interleave your dates with your skills and produce nonsense in both fields.",
          "No tables used for layout, no text baked into images, and no contact details parked in a page header or footer, because many parsers drop both. Icons in place of words fail the same way: a small telephone glyph is not a phone number to a machine.",
          "Export as a PDF with selectable text, from a word processor or a browser print dialog. A scan, or a PDF exported from a screenshot, gives the parser nothing to read at all.",
        ],
      },
      {
        id: "what-to-cut",
        heading: "What to cut",
        paragraphs: [
          "A photo, unless the employer explicitly asks for one. Date of birth, marital status and father's name: not needed, and increasingly discouraged on application forms. An objective statement, which says the same thing on every resume sent to every employer.",
          "\"References available upon request\", which everyone assumes anyway. And a skills list of twenty items, half of which you would not want to be asked about in an interview.",
        ],
      },
      {
        id: "checks-before-send",
        heading: "Three checks before you send",
        paragraphs: [
          "Before the file leaves your laptop:",
        ],
        bullets: [
          "Do the dates add up? Month and year on every entry, and no unexplained gap.",
          "Does each bullet contain something checkable, a number, a tool, or a named outcome?",
          "Can you select the words in the PDF? If you cannot highlight the text, the parser cannot read it either.",
        ],
      },
      {
        id: "format-is-the-easy-part",
        heading: "The format is the easy part",
        paragraphs: [
          "A clean page does not rescue an empty one. If the projects section has nothing in it, the fix is to build one small thing and describe it honestly, not to rearrange the page again.",
          "The student page carries three worked examples and a sample PDF you can look at first. If you want to start from a clean single-column layout, the builder runs in your browser, needs no account, and adds no watermark.",
        ],
      },
    ],
    cta: { label: "Build a student resume free", href: "/tools/free-resume-builder-for-students" },
  },
];
