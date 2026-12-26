import { Metadata } from "next";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Free Resume Builder Without Signup",
  description:
    "Build a resume without an account: ten single-column templates, a PDF download, and nothing stored on our servers. No signup, no email, no card.",
  alternates: { canonical: `${SITE_URL}/tools/free-resume-builder-without-signup` },
};

export default function Page() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-16 sm:px-8">
      <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-violet">
        Free browser tool
      </p>
      <h1 className="mt-4 text-[34px] font-semibold leading-[1.15] tracking-tight text-ink sm:text-[44px]">
        Free Resume Builder Without Signup
      </h1>
      <p className="mt-6 text-[17px] leading-[1.7] text-ink-mute">
        Most free resume builders ask for an email before they show you a template. This one does
        not. Open the page, type your details, pick a template, download the PDF. There is no
        account to create, no confirmation mail to wait for, and no card at any point.
      </p>
      <p className="mt-4 text-[17px] leading-[1.7] text-ink-mute">
        <a
          className="underline decoration-1 underline-offset-2"
          href="https://resume.vaslix.com/"
        >
          Open the free resume builder
        </a>{" "}
        — it runs in your browser and needs nothing from you but the details you type.
      </p>

      <h2 className="mt-12 text-[22px] font-semibold tracking-tight text-ink">
        What &ldquo;without signup&rdquo; means here
      </h2>
      <ul className="mt-4 space-y-3 text-[16px] leading-[1.7] text-ink-mute">
        <li>No account, no email address, no password.</li>
        <li>
          What you type is saved in your own browser&rsquo;s local storage, so a refresh does not
          lose it. Nothing is stored on our servers.
        </li>
        <li>&ldquo;Clear my details&rdquo; removes everything you typed from that browser.</li>
        <li>
          One exception, stated plainly: if you press &ldquo;Rewrite weak bullets&rdquo;, the bullet
          lines it picks (up to five) go to Cloudflare&rsquo;s AI service. Nothing else you typed is
          sent, and you do not have to use that button.
        </li>
      </ul>

      <h2 className="mt-12 text-[22px] font-semibold tracking-tight text-ink">
        What you get for free
      </h2>
      <ul className="mt-4 space-y-3 text-[16px] leading-[1.7] text-ink-mute">
        <li>Ten single-column templates, all free, none behind a paywall.</li>
        <li>
          A PDF download through your browser&rsquo;s own print-to-PDF. No watermark is added, and
          the text stays selectable, so screening software can read it.
        </li>
        <li>A keyword finder for the job post you are applying to.</li>
        <li>A match check between your resume and that job post.</li>
      </ul>

      <h2 className="mt-12 text-[22px] font-semibold tracking-tight text-ink">
        How it works, in three steps
      </h2>
      <ol className="mt-4 space-y-3 text-[16px] leading-[1.7] text-ink-mute">
        <li>
          <strong className="text-ink">1.</strong> Paste the job post and press &ldquo;Find
          keywords&rdquo;. The tool lists the skills and tools it asks for, so you can make sure the
          ones that are true for you appear in your resume.
        </li>
        <li>
          <strong className="text-ink">2.</strong> Fill in the builder: name, title, contact,
          summary, experience, education, skills, extras. Ten templates, switchable at any time.
        </li>
        <li>
          <strong className="text-ink">3.</strong> Press &ldquo;Download PDF&rdquo;. Your browser
          opens its print dialog; choose &ldquo;Save as PDF&rdquo;. That file is your resume.
        </li>
      </ol>

      <h2 className="mt-12 text-[22px] font-semibold tracking-tight text-ink">
        What this tool does not do
      </h2>
      <ul className="mt-4 space-y-3 text-[16px] leading-[1.7] text-ink-mute">
        <li>
          It does not store your resume on a server, so there is no account to log back into on
          another device. Your data lives in that browser only.
        </li>
        <li>
          It does not write your resume for you. The AI rewrite only rephrases bullet lines you have
          already written.
        </li>
        <li>It does not invent achievements. Anything on the page is what you typed.</li>
      </ul>

      <h2 className="mt-12 text-[22px] font-semibold tracking-tight text-ink">
        Questions people ask
      </h2>
      <div className="mt-4 space-y-5 text-[16px] leading-[1.7] text-ink-mute">
        <p>
          <strong className="text-ink">Do I need to give an email?</strong> No. There is no signup
          step anywhere in the flow.
        </p>
        <p>
          <strong className="text-ink">Is there a watermark?</strong> No. The PDF is your page,
          printed.
        </p>
        <p>
          <strong className="text-ink">Can I edit it later?</strong> Yes, in the same browser.
          Clearing browser data removes it, so download the PDF when you are done.
        </p>
        <p>
          <strong className="text-ink">Does it work on a phone?</strong> Yes, the builder works in a
          mobile browser, though the templates are designed for A4.
        </p>
        <p>
          <strong className="text-ink">Is anything sent to a server?</strong> Only the bullet lines
          you choose to rewrite, and only if you press that button.
        </p>
      </div>

      <h2 className="mt-12 text-[22px] font-semibold tracking-tight text-ink">
        Next, if you are still building the page
      </h2>
      <p className="mt-4 text-[16px] leading-[1.7] text-ink-mute">
        Building your first resume? See the{" "}
        <a
          className="underline decoration-1 underline-offset-2"
          href="/tools/free-resume-builder-for-students"
        >
          free resume builder for students
        </a>
        . Two guides that go with this page:{" "}
        <a
          className="underline decoration-1 underline-offset-2"
          href="/insights/save-resume-as-pdf-ats-readable"
        >
          saving a resume as an ATS-readable PDF
        </a>{" "}
        and{" "}
        <a
          className="underline decoration-1 underline-offset-2"
          href="/insights/find-keywords-in-job-description"
        >
          finding the keywords in a job description
        </a>
        .
      </p>
    </main>
  );
}
