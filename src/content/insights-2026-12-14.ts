export const LATEST_ARTICLES = [
  {
    slug: "chatgpt-tailor-resume-job-description",
    title: "You asked ChatGPT to tailor your resume. Here is what it cannot see",
    category: "Resume & Job Search",
    excerpt:
      "ChatGPT is good at rewriting a bullet you already know is true. It cannot tell you which words the job ad actually repeats, because it does not count them for you.",
    description:
      "ChatGPT can rewrite resume bullets, but it cannot count what a job ad repeats. Here is what it can and cannot do when tailoring a resume to a job description, and how to get the word list yourself in a minute.",
    published: "2026-12-14",
    readMins: 7,
    icon: "psychology",
    takeaways: [
      "ChatGPT rewrites well and counts badly: ask it how often a job ad repeats a word and the number is usually approximate or invented.",
      "The words an advert repeats are the ones worth checking against your resume, because repetition is the closest thing an advert has to emphasis.",
      "You can get the real count yourself in about a minute, and the free tool that does it runs inside your browser.",
      "A word you cannot defend in an interview is worse than a missing word.",
    ],
    sections: [
      {
        id: "what-it-is-good-at",
        heading: "What it is genuinely good at",
        paragraphs: [
          "If you paste a job advert and your resume into ChatGPT and ask it to rewrite three bullets so they sound closer to the advert, it usually does a decent job. It is good with phrasing, it knows what a tidy sentence looks like, and it can explain jargon you have never met.",
          "That is real help, and it is the part worth keeping. The trouble starts when people ask it a counting question instead of a writing question.",
        ],
      },
      {
        id: "what-it-cannot-see",
        heading: "The part it cannot see",
        paragraphs: [
          "Ask a chat model which words a job advert repeats, and how often, and you will usually get a confident list with numbers attached. Those numbers are not a count. The model is producing text that looks like a count, and it can be wrong in both directions: inventing emphasis that is not there, and missing a phrase the advert uses five times.",
          "It also cannot see what you actually did at your last job. It can only rearrange the facts you gave it. When it adds a skill the advert asks for and you do not have, it has written a sentence you will have to defend in an interview, and that is the sentence that costs you the job.",
          "And it cannot see your whole resume against the advert at once in a reliable way. It will happily tell you the resume is well tailored because the tone matches, while three of the advert's most repeated terms never appear in it.",
        ],
      },
      {
        id: "why-repetition-matters",
        heading: "Why repetition is the thing worth counting",
        paragraphs: [
          "A job advert is short, so employers spend their words on what matters to them. If a phrase appears once, in a list of nice-to-haves, it is probably a nice-to-have. If it appears four or five times, across the responsibilities and the requirements, it is closer to the centre of the job.",
          "That is a signal, not a rule. It tells you where to look, and it is the one thing a chat model cannot give you honestly, because it is arithmetic.",
        ],
      },
      {
        id: "how-to-count-it",
        heading: "How to get the real list in a minute",
        paragraphs: [
          "Paste the whole advert into the free [Vaslix Job Description Keyword Extractor](https://www.vaslix.com/tools/job-description-keyword-extractor) and press the button. It shows the phrases that repeat, then the single words that repeat, with how many times each appears, and it tells you how many terms it dropped because they appeared only once.",
          "The counting happens inside the page. Nothing you paste is sent anywhere, there is no account, and there is no upload. That matters when the advert is a confidential internal posting, which happens more often than people expect.",
          "Use ChatGPT after that, not before. Take the list of repeated terms, check which of them you can honestly claim, and ask it to help you write one sentence that covers them using your real experience. That order plays to what each tool is good at.",
        ],
      },
      {
        id: "what-to-do-with-the-list",
        heading: "What to do with the list once you have it",
        paragraphs: [
          "Cross out every term you cannot back up with something you did. A keyword you cannot defend costs more than the keyword earns, because the interview question that follows it is the one you will remember afterwards.",
          "Watch for the same requirement said two ways. An advert might ask for stakeholder management in one line and working with clients in another; both are real, and one honest sentence can cover both without sounding stuffed.",
          "Then check the resume reads well out loud. A resume that passes a word count but sounds like a word count still loses to one that reads like a person wrote it.",
        ],
      },
      {
        id: "before-you-send",
        heading: "Before you send it",
        paragraphs: [
          "Save as a PDF, keep it to one page if you have under ten years of experience, and use one column with a plain font so the text stays readable to whatever parses it.",
          "If you are a student or a fresher with no work history, start from the [student resume builder](https://resume.vaslix.com/resume-builder-for-students/) instead: it shows worked student examples, a sample PDF and an editable template.",
          "None of this guarantees an interview. What it does is stop you sending a resume that never mentioned the words the advert kept repeating.",
        ],
      },
    ],
    cta: {
      label: "Count the words in the job ad",
      href: "https://www.vaslix.com/tools/job-description-keyword-extractor",
    },
  },
];
