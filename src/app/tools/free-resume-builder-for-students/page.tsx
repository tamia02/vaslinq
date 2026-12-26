import { Metadata } from "next";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Free Resume Builder for Students",
  description:
    "A free resume builder for students with no work experience: three worked examples, a clean template, no signup, no watermark, and a PDF you can send today.",
  alternates: { canonical: `${SITE_URL}/tools/free-resume-builder-for-students` },
};

export default function Page() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-16 sm:px-8">
      <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-violet">
        Free browser tool
      </p>
      <h1 className="mt-4 text-[34px] font-semibold leading-[1.15] tracking-tight text-ink sm:text-[44px]">
        Free Resume Builder for Students
      </h1>
      <p className="mt-6 text-[17px] leading-[1.7] text-ink-mute">
        A student resume is not a shorter version of an experienced one. It is a different document:
        coursework, projects, part-time work and certifications carry it, and the reader knows you
        have not had a job yet. The builder is set up for that, and it does not ask you to sign up
        first.
      </p>
      <p className="mt-4 text-[17px] leading-[1.7] text-ink-mute">
        <a
          className="underline decoration-1 underline-offset-2"
          href="https://resume.vaslix.com/resume-builder-for-students/"
        >
          Open the student resume builder
        </a>{" "}
        — it runs in your browser, needs no account, and adds no watermark.
      </p>

      <h2 className="mt-12 text-[22px] font-semibold tracking-tight text-ink">
        What goes on a student resume
      </h2>
      <ul className="mt-4 space-y-3 text-[16px] leading-[1.7] text-ink-mute">
        <li>
          Education first: the degree, the institution, the years, and a real detail such as first
          division or the modules that matter for the job.
        </li>
        <li>
          Projects: two or three, each with what it does, the tools you used, and one measurable
          outcome. Coursework counts as a project.
        </li>
        <li>
          Internships and part-time work, however short. One line each, with a number in it.
        </li>
        <li>
          Skills: the ones the job post actually names, and only the ones you can defend in an
          interview.
        </li>
        <li>Certifications with issuer and year, if they are real and current.</li>
      </ul>

      <h2 className="mt-12 text-[22px] font-semibold tracking-tight text-ink">
        What to leave off
      </h2>
      <ul className="mt-4 space-y-3 text-[16px] leading-[1.7] text-ink-mute">
        <li>A photo, unless the employer asks for one.</li>
        <li>
          &ldquo;References available upon request&rdquo;. It is assumed, and it wastes the last line
          of the page.
        </li>
        <li>Anything you cannot discuss for two minutes in an interview.</li>
      </ul>

      <h2 className="mt-12 text-[22px] font-semibold tracking-tight text-ink">
        Three worked examples
      </h2>
      <p className="mt-4 text-[16px] leading-[1.7] text-ink-mute">
        The student page carries three full examples, for a first internship, a campus placement and
        a switch into tech. Each uses the same structure with different material. Copy the structure,
        not the words. There is also a{" "}
        <a
          className="underline decoration-1 underline-offset-2"
          href="https://resume.vaslix.com/sample-student-resume.pdf"
        >
          sample student resume PDF
        </a>{" "}
        you can look at first.
      </p>

      <h2 className="mt-12 text-[22px] font-semibold tracking-tight text-ink">
        How to build it
      </h2>
      <ol className="mt-4 space-y-3 text-[16px] leading-[1.7] text-ink-mute">
        <li>
          <strong className="text-ink">1.</strong> Open the builder. There is nothing to sign up for.
        </li>
        <li>
          <strong className="text-ink">2.</strong> Fill in education and projects first. Those two
          sections carry a student resume.
        </li>
        <li>
          <strong className="text-ink">3.</strong> Paste the job post into the keyword finder so the
          skills section matches what is being asked.
        </li>
        <li>
          <strong className="text-ink">4.</strong> Download the PDF through your browser&rsquo;s
          print dialog.
        </li>
      </ol>

      <h2 className="mt-12 text-[22px] font-semibold tracking-tight text-ink">
        Questions people ask
      </h2>
      <div className="mt-4 space-y-5 text-[16px] leading-[1.7] text-ink-mute">
        <p>
          <strong className="text-ink">I have no work experience at all. Is that a problem?</strong>{" "}
          No. Projects, coursework and part-time work fill the page, and the builder is built around
          that.
        </p>
        <p>
          <strong className="text-ink">Do I need an account?</strong> No. Nothing to sign up for,
          nothing to log into.
        </p>
        <p>
          <strong className="text-ink">Is there a watermark?</strong> No.
        </p>
        <p>
          <strong className="text-ink">Can my college placement cell use it?</strong> Yes. It is
          free and needs no account, so there is nothing to license.
        </p>
      </div>

      <h2 className="mt-12 text-[22px] font-semibold tracking-tight text-ink">
        Next
      </h2>
      <p className="mt-4 text-[16px] leading-[1.7] text-ink-mute">
        See the full{" "}
        <a
          className="underline decoration-1 underline-offset-2"
          href="/tools/free-resume-builder-without-signup"
        >
          free resume builder without signup
        </a>
        , and two guides that go with this page:{" "}
        <a
          className="underline decoration-1 underline-offset-2"
          href="/insights/what-to-put-on-a-resume-with-no-experience"
        >
          what to put on a resume with no experience
        </a>{" "}
        and{" "}
        <a
          className="underline decoration-1 underline-offset-2"
          href="/insights/how-to-list-college-projects-on-resume"
        >
          how to list college projects on a resume
        </a>
        .
      </p>
    </main>
  );
}
