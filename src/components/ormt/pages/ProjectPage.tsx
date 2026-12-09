
import { projectDates, projectFAQs, projectSteps } from "../data";

export default function ProjectPage() {
  return (
    <>
      {/* Project overview */}
      <section className="pt-[72px] pb-14 sm:pb-[56px]">
        <div className="mx-auto flex w-full max-w-[1180px] flex-col gap-[22px] px-6 sm:px-8">
          <p className="font-mono text-[14px] font-semibold uppercase tracking-[0.14em] text-gold-deep">The Project</p>
          <h1 className="max-w-[850px] font-display text-[clamp(38px,4.5vw,60px)] font-black leading-[0.98] tracking-[-0.01em] text-forest [font-stretch:112%]">
  What’s proposed, and how it gets decided.
</h1>
          <div className="mt-4 flex flex-col gap-3 lg:flex-row lg:gap-6">
            <div className="flex min-w-0 flex-none flex-col gap-2 lg:flex-[999_1_520px]">
              <div className="flex flex-col gap-2">
                <h2 className="text-[15px] font-extrabold tracking-[0.06em] text-forest">WHAT IS PROPOSED</h2>
                <p className="font-display text-[26px] font-bold leading-[1.35] text-forest [font-stretch:104%]">A data center campus on city-owned land in Rocky Mount.</p>
                <p className="text-[18px] leading-relaxed text-ink-2">The City and the developer haven’t announced the site or the details of the proposed technology campus. When they do, we’ll post them here.</p>
              </div>
            </div>
            <aside className="flex min-w-0 flex-none flex-col gap-4 rounded-md bg-forest p-6 text-parchment sm:p-7 lg:flex-[1_1_340px]">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="font-mono text-[13px] font-semibold uppercase tracking-[0.12em] text-gold">Where it stands</h2>
                <span className="inline-flex h-[30px] items-center gap-2 rounded-full border border-parchment px-3 font-mono text-[11px] font-semibold tracking-[0.06em] text-parchment">
                  <span className="h-2 w-2 rounded-full border border-current" />
                  NOT FILED
                </span>
              </div>
              <p className="text-[18px] leading-relaxed text-parchment">No rezoning application has been filed yet. When one is filed, we’ll post it here and score it against the five standards.</p>
            </aside>
          </div>
        </div>
      </section>

      {/* Decision process */}
      <section className="border-y border-rule bg-white py-20">
        <div className="mx-auto flex w-full max-w-[1180px] flex-col gap-9 px-6 sm:px-8">
          <div className="flex max-w-[760px] flex-col gap-3">
            <p className="font-mono text-[14px] font-semibold uppercase tracking-[0.14em] text-gold-deep">How the decision gets made</p>
            <h2 className="font-display text-[clamp(28px,3.2vw,42px)] font-black leading-[1.05] text-forest [font-stretch:110%]">Four steps. Residents can speak at two.</h2>
          </div>
          <ol className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {projectSteps.map((step) => (
              <li key={step.number} className={`flex min-h-[220px] flex-col gap-3 rounded-md border-t-[6px] p-6 ${step.residentsCanSpeak ? "border-gold bg-forest text-parchment" : "border-forest bg-parchment text-forest"}`}>
                <span className={`font-mono text-[13px] font-semibold ${step.residentsCanSpeak ? "text-gold" : "text-gold-deep"}`}>{step.number}</span>
                <h3 className="font-display text-[21px] font-extrabold leading-snug [font-stretch:108%]">{step.title}</h3>
                <p className={`text-[16px] leading-relaxed ${step.residentsCanSpeak ? "text-on-forest-2" : "text-ink-2"}`}>{step.description}</p>
                {step.residentsCanSpeak && <span className="mt-auto text-[15px] font-bold text-parchment">Residents can speak</span>}
              </li>
            ))}
          </ol>
          <a href="#speak" className="self-start text-[17px] font-bold text-forest underline underline-offset-4 hover:text-gold-deep">How to speak at a hearing</a>
        </div>
      </section>

      {/* Dates, taxes, power and environment */}
      <section className="py-20">
        <div className="mx-auto flex w-full max-w-[1180px] flex-col gap-12 px-6 sm:px-8 lg:flex-row">
          <div className="flex min-w-0 flex-1 flex-col gap-5">
            <h2 className="font-display text-[clamp(28px,3vw,38px)] font-black leading-[1.05] text-forest [font-stretch:110%]">Key dates</h2>
            <div className="overflow-x-auto rounded-md border border-rule bg-white">
              <table className="w-full border-collapse text-left text-[17px]">
                <thead className="bg-sand text-[14px]">
                  <tr>
                    <th scope="col" className="px-4 py-4 font-extrabold text-forest sm:px-5">What</th>
                    <th scope="col" className="px-4 py-4 font-extrabold text-forest sm:px-5">When</th>
                  </tr>
                </thead>
                <tbody>
                  {projectDates.map((date) => (
                    <tr key={date.event} className="border-t border-rule-soft">
                      <th scope="row" className="px-4 py-4 font-semibold text-ink-2 sm:px-5">{date.event}</th>
                      <td className="whitespace-nowrap px-4 py-4 font-mono text-[15px] text-ink-3 sm:px-5">{date.date}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-[16px] leading-relaxed text-ink-2"><a href="#signup" className="font-bold text-forest underline underline-offset-4">Sign up</a> and we’ll email you as soon as a date is set.</p>
          </div>

          <div className="flex min-w-0 flex-1 flex-col gap-7">
            <div className="flex flex-col gap-3.5">
              <h2 className="font-display text-[clamp(28px,3vw,38px)] font-black leading-[1.05] text-forest [font-stretch:110%]">Taxes</h2>
              <p className="text-[18px] leading-relaxed text-ink-2">A project like this pays property taxes to the county, which funds local schools, and to the City, which funds police, fire, streets and utilities.</p>
            </div>
            <div className="flex flex-col gap-3.5">
              <h2 className="font-display text-[clamp(28px,3vw,38px)] font-black leading-[1.05] text-forest [font-stretch:110%]">Power and the environment</h2>
              <p className="text-[18px] leading-relaxed text-ink-2">Our standard is no new load or cost on Rocky Mount’s electric system, with air, noise and water limits that are monitored and enforceable. We’ll publish the project’s plans for power and the environment, and score them, when they’re announced.</p>
              <a href="#scorecard" className="self-start text-[17px] font-bold text-forest underline underline-offset-4 hover:text-gold-deep">See standards 02 and 04</a>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="bg-sand py-20 sm:pb-24">
        <div className="mx-auto flex w-full max-w-[860px] flex-col gap-7 px-6 sm:px-8">
          <div className="flex flex-col gap-3">
            <p className="font-mono text-[14px] font-semibold uppercase tracking-[0.14em] text-gold-deep">Questions and answers</p>
            <h2 className="font-display text-[clamp(28px,3.2vw,42px)] font-black leading-[1.05] text-forest [font-stretch:110%]">Straight answers.</h2>
          </div>
          <div className="flex flex-col gap-2.5">
            {projectFAQs.map((item) => (
              <details key={item.question} className="group rounded-md border border-rule bg-parchment">
                <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 font-display text-[19px] font-extrabold text-forest marker:hidden sm:px-6 [&::-webkit-details-marker]:hidden">
                  <span>{item.question}</span>
                  <span aria-hidden="true" className="shrink-0 text-[25px] font-normal transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="px-5 pb-5 text-[17px] leading-relaxed text-ink-2 sm:px-6">{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
