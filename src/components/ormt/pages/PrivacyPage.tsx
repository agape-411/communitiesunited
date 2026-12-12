
import { lastUpdatedDate } from "../data";

const email = "contact@rockymountonourterms.com";

const policySections = [
  {
    title: "What we collect",
    content: (
      <>
        <p>
          When you sign up: your first name and email address and your ZIP
          code. If you choose to, your last name, your ward, how you describe
          yourself and what you want to hear about.
        </p>
        <p>
          When you visit the site: anonymous visit counts from{" "}
          <span className="font-mono text-[var(--gold-deep)]">
            [ANALYTICS TOOL]
          </span>
          . We don’t use advertising trackers.
        </p>
        <p>
          When you use “Ask a question”: nothing you type is sent to us unless
          you choose to send it. If you do, we receive your question and any
          email address or ZIP code you add. We may publish common questions,
          without names.
        </p>
      </>
    ),
  },
  {
    title: "Why we collect it",
    content: (
      <p>
        To email you campaign updates, hearing dates and scorecard changes, to
        answer your questions, and to understand which parts of Rocky Mount
        we’re reaching.
      </p>
    ),
  },
  {
    title: "Who can see it",
    content: (
      <ul className="list-disc space-y-2 pl-5 marker:text-[var(--gold)]">
        <li>The Garvey Labs team running the campaign.</li>
        <li>
          <span className="font-mono text-[var(--gold-deep)]">
            [EMAIL PLATFORM]
          </span>
          , which sends our emails.
        </li>
        <li>
          <span className="font-mono text-[var(--gold-deep)]">
            [ANY DATA OR ANALYSIS SERVICE TERRY NAMES]
          </span>
        </li>
      </ul>
    ),
  },
  {
    title: "How long we keep it",
    content: (
      <p>
        <span className="font-mono text-[var(--gold-deep)]">
          [RETENTION PERIOD]
        </span>
        , or until you ask us to delete it.
      </p>
    ),
  },
  {
    title: "Unsubscribe or delete your details",
    content: (
      <p>
        Every email has an unsubscribe link. To have your details deleted
        completely, email us and we’ll confirm when it’s done.
      </p>
    ),
  },
  {
    title: "Contact",
    content: (
      <p>
        Questions about your information:{" "}
        <strong className="break-all">
          <a
            href={`mailto:${email}`}
            className="text-[var(--forest)] underline decoration-[var(--gold)] decoration-2 underline-offset-4"
          >
            {email}
          </a>
        </strong>
      </p>
    ),
  },
];

export default function PrivacyPage() {
  return (
    <main className="bg-[var(--parchment)] text-[var(--ink)]">
      {/* Page introduction */}
      <section className="px-5 pt-[72px] pb-10 sm:px-8 lg:px-12">
        <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-5">
          <div className="font-mono text-[12px] font-semibold uppercase tracking-[0.16em] text-[var(--gold-deep)]">
            Privacy
          </div>

          <h1 className="max-w-[1050px] text-[clamp(38px,5.4vw,72px)] leading-[1.06] font-extrabold tracking-[-0.045em]">
            What we collect, and what we do with it.
          </h1>

          <p className="text-[14px] text-[var(--ink-3)]">
            Last updated {lastUpdatedDate}
          </p>
        </div>
      </section>

      {/* Privacy promise */}
      <section
        aria-label="Our promise"
        className="px-5 pb-12 sm:px-8 lg:px-12"
      >
        <div className="mx-auto max-w-[1280px]">
          <div className="flex flex-col gap-4 border-l-[5px] border-[var(--gold)] bg-[var(--forest)] px-6 py-7 text-[var(--parchment)] sm:px-9 sm:py-9">
            <h2 className="font-mono text-[13px] font-semibold uppercase tracking-[0.14em] text-[var(--gold)]">
              The short version
            </h2>

            <p className="max-w-[1000px] text-[19px] leading-[1.55] font-semibold sm:text-[22px]">
              We never sell your information, and we never give it to the
              developer. We may share totals, such as how many supporters live
              in each ward, with elected officials, but never names or contact
              details.
            </p>
          </div>
        </div>
      </section>

      {/* Privacy policy sections */}
      <section className="px-5 pb-24 sm:px-8 lg:px-12">
        <div className="mx-auto grid w-full max-w-[1280px] grid-cols-1 gap-x-16 gap-y-10 md:grid-cols-2 md:gap-y-12">
          {policySections.map((section) => (
            <article
              key={section.title}
              className="flex min-w-0 flex-col gap-4 border-t border-[var(--rule)] pt-6"
            >
              <h2 className="text-[21px] leading-[1.2] font-extrabold tracking-[-0.025em] sm:text-[23px]">
                {section.title}
              </h2>

              <div className="flex flex-col gap-4 text-[16px] leading-[1.7] text-[var(--ink-2)]">
                {section.content}
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
