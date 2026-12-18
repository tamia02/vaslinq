import { Metadata } from "next";
import PageHero from "@/components/lux/sections/PageHero";
import CtaBand from "@/components/lux/sections/CtaBand";
import { SITE_URL } from "@/lib/site";
import KeywordExtractor from "./KeywordExtractor";

export const metadata: Metadata = {
  title: "Job Description Keyword Extractor (Free, In Your Browser)",
  description:
    "Paste a job description and see the skills and requirements that repeat, ranked. Single mentions are left out. Runs in your browser, nothing you paste is sent anywhere.",
  alternates: { canonical: `${SITE_URL}/tools/job-description-keyword-extractor` },
};

export default function KeywordExtractorPage() {
  return (
    <>
      <PageHero
        eyebrow="Free browser tool"
        lines={["Which words does this job", <span key="a" className="serif-accent">actually ask for?</span>]}
        sub="Paste a job description. See the skills, tools and requirements that repeat, ranked by how often the posting mentions them. Anything mentioned only once is left out."
      />

      <section className="mx-auto max-w-6xl px-6 pt-10 sm:px-8">
        <KeywordExtractor />
      </section>

      <section className="mx-auto max-w-3xl px-6 pt-10 sm:px-8">
        <p className="text-[16px] leading-[1.7] text-ink-mute">
          Once you have the list, put those words into a resume you can actually download. The{" "}
          <a className="underline decoration-1 underline-offset-2" href="https://resume.vaslix.com/">
            Vaslix resume maker
          </a>{" "}
          is free, needs no sign-up and keeps your details in your browser. Students can start from the{" "}
          <a className="underline decoration-1 underline-offset-2" href="https://resume.vaslix.com/resume-builder-for-students/">
            student resume builder
          </a>
          .
        </p>
      </section>

      <section className="mx-auto max-w-3xl px-6 pt-16 sm:px-8">
        <h2 className="display text-[clamp(24px,2.6vw,32px)] font-bold">What this page does, and what it does not</h2>
        <div className="mt-6 space-y-4 text-[16px] leading-[1.7] text-ink-mute">
          <p>
            A job posting tells you what the employer wants if you read it twice. Once for meaning, and once for the
            words that keep coming back. The second reading is the one most people skip, and it is the one this page
            does for you: it counts the terms a posting repeats and puts the most repeated at the top.
          </p>
          <p>
            Repetition is a signal, not a rule. A term that appears four times is usually a real requirement. A term
            that appears once, in a list of nice-to-haves, usually is not, which is why single mentions are filtered
            out. Read the posting yourself before you change a resume on the strength of a word count.
          </p>
          <p>
            Nothing you paste leaves your browser. There is no account, no upload, no server-side processing: the
            counting happens in this page, on your machine.
          </p>
        </div>

        <h2 className="display mt-14 text-[clamp(24px,2.6vw,32px)] font-bold">How to use the list</h2>
        <ul className="mt-6 space-y-3 text-[16px] leading-[1.7] text-ink-mute">
          <li>
            Put the terms you genuinely have near the top of your resume, in your own words, and show them with
            evidence rather than a bare list.
          </li>
          <li>
            Leave out anything you cannot back up in an interview. A keyword you cannot defend costs more than the
            keyword earns.
          </li>
          <li>
            Check the posting for the same requirement said two ways. If it says &ldquo;stakeholder management&rdquo;
            in one place and &ldquo;working with clients&rdquo; in another, both are real, and one sentence can cover
            both.
          </li>
        </ul>
      </section>

      <div className="max-sm:[&_p]:pr-14">
        <CtaBand
          title={<>Tailor the resume, then <span className="font-serif font-normal italic">check it reads well.</span></>}
          sub="The Vaslix resume maker builds a resume you can download as a PDF, and the guide explains what to change when a posting asks for something you only half have."
        />
      </div>
    </>
  );
}
