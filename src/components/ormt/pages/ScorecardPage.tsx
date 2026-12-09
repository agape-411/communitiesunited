
import { standards } from "../data";
import StatusChip from "../StatusChip";
import StandardIcon from "../StandardIcon";

const statusGuide = [
  { status: "Met" as const, description: "Verified as met in a written agreement. Nothing else earns a check." },
  { status: "Pending" as const, description: "Not yet in a signed agreement. Every standard starts here." },
  { status: "Not Met" as const, description: "The signed agreement leaves it out or falls short. We say so in public." },
];

export default function ScorecardPage() {
  return (
    <>
      {/* Scorecard introduction */}
      <section className="pb-12 pt-[72px]">
        <div className="mx-auto flex w-full max-w-[1180px] flex-wrap items-end justify-between gap-10 px-6 sm:px-8">
          <div className="flex min-w-0 flex-[999_1_560px] flex-col gap-5">
            <p className="font-mono text-[14px] font-semibold uppercase tracking-[0.14em] text-gold-deep">The Scorecard</p>
            <h1 id="scorecard-heading" className="max-w-[850px] font-display text-[clamp(38px,4.5vw,60px)] font-black leading-[0.98] tracking-[-0.005em] text-forest [font-stretch:112%]">
  Five standards. Scored in writing.
</h1>
            <p className="max-w-[38em] text-[20px] leading-[1.55] text-ink-2">
              These are the five standards we use to judge any major development in Rocky Mount. We publish each one’s status and update it as commitments are made in writing.
            </p>
          </div>

          <div className="flex min-w-0 flex-[1_1_260px] flex-col gap-1.5 rounded-md bg-forest px-6 py-6 text-parchment sm:px-7">
            <span className="font-mono text-[13px] font-semibold uppercase tracking-[0.12em] text-gold">Current score</span>
            <span className="font-mono text-[44px] font-semibold leading-[1.1] tabular-nums">0 of 5 met</span>
            <span className="text-[15px] text-on-forest-2">5 pending · Last updated [DATE]</span>
          </div>
        </div>
      </section>

      {/* Status key */}
      <section className="pb-12">
        <div className="mx-auto w-full max-w-[1180px] px-6 sm:px-8">
          <div className="flex flex-col gap-5 rounded-md border border-rule bg-white px-6 py-7 sm:px-8">
            <h2 className="font-mono text-[14px] font-semibold uppercase tracking-[0.12em] text-gold-deep">How to read the scorecard</h2>
            <div className="grid grid-cols-[repeat(auto-fit,minmax(min(280px,100%),1fr))] gap-6">
              {statusGuide.map((item) => (
                <div key={item.status} className="flex flex-col items-start gap-2.5">
                  <StatusChip status={item.status} />
                  <p className="text-[16px] leading-[1.5] text-ink-2">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Standard cards */}
      <section className="pb-24" aria-label="The five standards">
        <div className="mx-auto w-full max-w-[1180px] px-6 sm:px-8">
          <ol className="m-0 flex list-none flex-col gap-5 p-0">
            {standards.map((standard, index) => (
              <li key={standard.number} className="flex flex-wrap gap-x-10 gap-y-8 rounded-md border border-rule bg-white p-6 sm:p-8">
                <div className="flex min-w-0 flex-[1_1_220px] flex-col gap-4">
                  <div className="flex items-center gap-4">
                    <span className="font-mono text-[40px] font-semibold leading-none text-gold-deep">{standard.number}</span>
                    <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-md bg-forest text-parchment">
                      <StandardIcon index={index} className="h-[34px] w-[34px]" />
                    </span>
                  </div>
                  <h2 className="font-display text-[26px] font-black leading-[1.05] text-forest [font-stretch:112%]">{standard.label}</h2>
                </div>

                <div className="flex min-w-0 flex-[999_1_420px] flex-col gap-[18px]">
                  <p className="text-[19px] leading-[1.55] text-ink">{standard.ask}</p>
                  <div className="flex flex-col gap-3">
                    <h3 className="text-[15px] font-extrabold tracking-[0.04em] text-forest">What would show it’s met</h3>
                    <ul className="m-0 flex list-none flex-col gap-2 p-0">
                      {standard.evidence.map((item) => (
                        <li key={item} className="flex items-baseline gap-3 text-[16px] leading-[1.5] text-ink-2">
                          <span className="h-2 w-2 shrink-0 translate-y-[-1px] rounded-[1px] bg-gold" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="flex min-w-0 flex-[1_1_180px] flex-col items-start gap-3">
                  <StatusChip status={standard.status} />
                  <span className="font-mono text-[13px] text-ink-3">Last updated [DATE]</span>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Scorecard CTA */}
      <section className="bg-forest py-16">
        <div className="mx-auto flex w-full max-w-[1180px] flex-wrap items-center justify-between gap-7 px-6 sm:px-8">
          <div className="flex min-w-0 flex-[999_1_520px] flex-col gap-2.5">
            <h2 className="font-display text-[clamp(28px,3.2vw,40px)] font-black leading-[1.05] text-parchment [font-stretch:110%]">
              Get an alert when a score changes.
            </h2>
            <p className="text-[18px] leading-[1.5] text-on-forest-2">We update this page the day a commitment is signed, or broken.</p>
          </div>
          <a href="#signup" className="inline-flex min-h-[52px] w-full items-center justify-center rounded-sm bg-gold px-7 text-[17px] font-extrabold text-forest no-underline transition-colors hover:bg-[#D7A653] sm:w-auto">
            Sign Up
          </a>
        </div>
      </section>
    </>
  );
}
