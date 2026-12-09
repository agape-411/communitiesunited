
const policySections = [
  {
    title: "What we collect",
    paragraphs: [
      "When you sign up: your first name and email address and your ZIP code. If you choose to, your last name, your ward, how you describe yourself and what you want to hear about.",
      "When you visit the site: anonymous visit counts from [ANALYTICS TOOL]. We don’t use advertising trackers.",
    ],
  },
  {
    title: "Why we collect it",
    paragraphs: [
      "To email you campaign updates, hearing dates and scorecard changes, and to understand which parts of Rocky Mount we’re reaching.",
    ],
  },
  {
    title: "Who can see it",
    paragraphs: [],
    list: [
      "The Garvey Labs team running the campaign.",
      "[EMAIL PLATFORM], which sends our emails.",
      "[ANY DATA OR ANALYSIS SERVICE TERRY NAMES]",
    ],
  },
  {
    title: "How long we keep it",
    paragraphs: [
      "[RETENTION PERIOD], or until you ask us to delete it.",
    ],
  },
  {
    title: "Unsubscribe or delete your details",
    paragraphs: [
      "Every email has an unsubscribe link. To have your details deleted completely, email us and we’ll confirm when it’s done.",
    ],
  },
  {
    title: "Contact",
    paragraphs: [
      "Questions about your information: [CONTACT EMAIL]",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <>
      {/* Introduction */}
      <section className="pb-10 pt-18">
        <div className="mx-auto flex w-full max-w-215 flex-col gap-5.5 px-6 sm:px-8">
          <p className="font-mono text-[14px] font-semibold uppercase tracking-[0.14em] text-gold-deep">Privacy</p>
          <h1 className="font-display text-[clamp(38px,4.5vw,60px)] font-black leading-[0.98] tracking-[-0.01em] text-forest [font-stretch:112%]">
  What we collect, and what we do with it.
</h1>
          <p className="font-mono text-[14px] text-ink-3">Last updated [DATE]</p>
        </div>
      </section>

      {/* Short version */}
      <section className="pb-12">
        <div className="mx-auto w-full max-w-215 px-6 sm:px-8">
          <div className="flex flex-col gap-3 rounded-md bg-forest p-6 text-parchment sm:p-8">
            <h2 className="font-mono text-[13px] font-semibold uppercase tracking-[0.12em] text-gold">The short version</h2>
            <p className="text-[21px] font-semibold leading-normal text-parchment">
              We never sell your information, and we never give it to the developer. We may share totals, such as how many supporters live in each ward, with elected officials, but never names or contact details.
            </p>
          </div>
        </div>
      </section>

      {/* Policy details */}
      <section className="pb-24">
        <div className="mx-auto w-full max-w-215 px-6 sm:px-8">
          <div className="flex flex-col">
            {policySections.map((section) => (
              <section key={section.title} className="flex flex-col gap-3 border-t border-rule py-7 first:border-t-2 first:border-forest last:border-b">
                <h2 className="font-display text-[26px] font-black leading-tight text-forest font-stretch-100%">{section.title}</h2>
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph} className="text-[18px] leading-relaxed text-ink-2">{paragraph}</p>
                ))}
                {section.list && (
                  <ul className="flex list-disc flex-col gap-2 pl-6">
                    {section.list.map((item) => (
                      <li key={item} className="text-[18px] leading-relaxed text-ink-2">{item}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
