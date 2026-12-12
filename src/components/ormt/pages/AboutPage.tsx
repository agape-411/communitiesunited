
export default function AboutPage() {
  const facts = [
    {
      label: "WHO FUNDS IT",
      value:
        "Carolinas Gateway Partnership, an economic development organization for Edgecombe County, Rocky Mount and Tarboro.",
    },
    {
      label: "DOES THE DEVELOPER PAY FOR IT",
      value: "No.",
    },
    {
      label: "WHAT ELSE GARVEY LABS DOES HERE",
      value:
        "It’s the Partnership’s program lead on the campus, coordinating with the City and the developer through the approval process.",
    },
    {
      label: "WHO WROTE THE STANDARDS",
      value:
        "Garvey Labs, based on its Grid-Positive Community Integration Framework.",
    },
    {
      label: "IS IT A MEMBERSHIP GROUP",
      value: "No. It’s a campaign. Anyone can sign up for updates.",
    },
  ];

  const commitments = [
    "Publish the scorecard and the source for every number we use.",
    "Mark a standard yes only when the developer has agreed to it in writing and in principle, and change it if the applications or final agreements fall short.",
    "Say so publicly, and withdraw our support, if a project fails the standards.",
    "Correct our mistakes in the open.",
  ];

  const boundaries = [
    "Take money from the developer for this campaign.",
    "Give your name or contact details to the developer.",
    "Publish a number we can’t source.",
  ];

  return (
    <>
      {/* Introduction */}
      <section className="py-[72px] pb-16">
        <div className="mx-auto flex w-full max-w-[1180px] flex-wrap items-start gap-12 px-6">
          <div className="min-w-0 flex-[999_1_560px]">
            <div className="flex flex-col gap-[22px]">
              <div className="font-mono text-[14px] font-semibold uppercase tracking-[0.14em] text-gold-deep">
                About
              </div>

              <h1 className="max-w-[13em] text-[clamp(42px,5.4vw,76px)] font-black leading-[0.98] tracking-[-0.005em] text-forest">
                Who runs this, and who pays for it.
              </h1>

              <p className="max-w-[900px] text-[19px] leading-[1.6] text-ink-2 sm:text-[21px]">
                On Rocky Mount’s Terms is a public education and advocacy
                campaign run by Garvey Labs and funded by Carolinas Gateway
                Partnership. Garvey Labs works here for Carolinas Gateway
                Partnership, not for the developer.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* The short version */}
      <section className="border-y border-rule bg-white py-[72px]">
        <div className="mx-auto flex w-full max-w-[1180px] flex-col gap-7 px-6">
          <h2 className="text-[clamp(28px,3.2vw,42px)] font-black leading-[1.05] text-forest">
            The short version
          </h2>

          <dl className="grid grid-cols-1 gap-x-10 gap-y-8 sm:grid-cols-2">
            <div className="col-span-1 flex min-w-0 flex-col gap-3 border-b border-rule-soft pb-7 sm:col-span-2">
              <dt className="font-mono text-[13px] font-semibold uppercase tracking-[0.1em] text-gold-deep">
                WHO RUNS IT
              </dt>

              <dd className="max-w-[52em] text-[17px] leading-[1.65] text-ink-2 sm:text-[18px]">
                Garvey Labs, a national advisory firm that works at the
                intersection of data center and energy development, community
                economic strategy, and infrastructure civic engagement —
                helping communities compete for and shape participation in
                these economies on terms that build long-term local value.
              </dd>
            </div>

            {facts.map((fact) => (
              <div
                key={fact.label}
                className="flex min-w-0 flex-col gap-3 border-b border-rule-soft pb-7"
              >
                <dt className="font-mono text-[13px] font-semibold uppercase tracking-[0.1em] text-gold-deep">
                  {fact.label}
                </dt>

                <dd className="text-[17px] leading-[1.65] text-ink-2 sm:text-[18px]">
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* About Carolinas Gateway Partnership */}
      <section className="bg-parchment py-[72px]">
        <div className="mx-auto flex w-full max-w-[1180px] flex-col gap-[18px] px-6">
          <h2 className="text-[clamp(28px,3.2vw,42px)] font-black leading-[1.05] text-forest">
            About Carolinas Gateway Partnership
          </h2>

          <p className="max-w-[1050px] text-[18px] leading-[1.6] text-ink-2 sm:text-[19px]">
            Carolinas Gateway Partnership (CGP) is dedicated to the economic
            development of Eastern North Carolina, specifically Edgecombe
            County, the City of Rocky Mount and the Town of Tarboro. It works
            closely with emerging and existing industries to create new jobs,
            investment and long-term economic opportunity for all residents of
            the region.
          </p>

          <p className="max-w-[1050px] text-[18px] leading-[1.6] text-ink-2 sm:text-[19px]">
            CGP has engaged Garvey Labs to lead a public education and
            community engagement campaign that promotes transparency and
            gives all residents the opportunity to engage and be heard.
          </p>

          <p className="max-w-[1050px] text-[18px] leading-[1.6] text-ink-2 sm:text-[19px]">
            CGP’s work includes bringing projects like this campus to the
            region. We say so here so you can weigh what you read and check it
            against the documents we post.
          </p>
        </div>
      </section>

      {/* What we will and won't do */}
      <section className="bg-forest py-20 pb-24 text-parchment">
        <div className="mx-auto flex w-full max-w-[1180px] flex-col gap-9 px-6">
          <h2 className="text-[clamp(28px,3.2vw,42px)] font-black leading-[1.05] text-parchment">
            What we will and won’t do
          </h2>

          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-12">
            {/* We will */}
            <div className="flex min-w-0 flex-col gap-5">
              <h3 className="font-mono text-[14px] font-bold uppercase tracking-[0.14em] text-gold">
                We will
              </h3>

              <ul className="flex flex-col gap-5">
                {commitments.map((item) => (
                  <li key={item} className="flex items-start gap-3.5">
                    <svg
                      className="mt-1 size-[18px] shrink-0 text-gold"
                      viewBox="0 0 20 20"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M3 10.5L7.5 15L17 5"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>

                    <span className="text-[16px] leading-[1.65] text-parchment sm:text-[17px]">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* We won't */}
            <div className="flex min-w-0 flex-col gap-5">
              <h3 className="font-mono text-[14px] font-bold uppercase tracking-[0.14em] text-gold">
                We won’t
              </h3>

              <ul className="flex flex-col gap-5">
                {boundaries.map((item) => (
                  <li key={item} className="flex items-start gap-3.5">
                    <svg
                      className="mt-1 size-[18px] shrink-0 text-gold"
                      viewBox="0 0 20 20"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M5 5L15 15M15 5L5 15"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                      />
                    </svg>

                    <span className="text-[16px] leading-[1.65] text-parchment sm:text-[17px]">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
