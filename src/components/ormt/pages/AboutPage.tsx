
import React from "react";

const facts = [
  { label: "WHO RUNS IT", value: "Garvey Labs, a Washington, DC advisory firm." },
  { label: "WHO FUNDS IT", value: "Carolinas Gateway Partnership." },
  { label: "DOES THE DEVELOPER PAY FOR IT", value: "No." },
  { label: "IS IT A MEMBERSHIP GROUP", value: "No. It’s a campaign. Anyone can sign up for updates." },
];

const commitments = [
  "Publish the scorecard and the source for every number we use.",
  "Mark a standard met only when it’s written into a signed agreement.",
  "Say so publicly, and withdraw our support, if a project fails the standards.",
  "Correct our mistakes in the open.",
];

const boundaries = [
  "Take money from the developer.",
  "Give your name or contact details to the developer.",
  "Publish a number we can’t source.",
];

export default function AboutPage() {
  return (
    <>
      {/* Introduction */}
      <section className="py-[72px] pb-16">
        <div className="mx-auto flex w-full max-w-[1180px] flex-col items-start gap-12 px-6 sm:px-8 lg:flex-row">
          <div className="flex min-w-0 flex-none flex-col gap-[22px] lg:flex-[999_1_560px]">
            <p className="font-mono text-[14px] font-semibold uppercase tracking-[0.14em] text-gold-deep">About</p>
            <h1 className="font-display text-[clamp(38px,4.5vw,60px)] font-black leading-[0.98] tracking-[-0.005em] text-forest [font-stretch:112%]">
  Who runs this, and who pays for it.
</h1>
            <p className="max-w-[760px] text-[21px] leading-[1.55] text-ink">On Rocky Mount’s Terms is a public education and advocacy campaign run by Garvey Labs and funded by Carolinas Gateway Partnership. In Rocky Mount, Garvey Labs represents only the public side.</p>
          </div>
          <aside className="flex min-w-0 flex-none flex-col gap-3 rounded-md border border-rule border-t-[6px] border-t-gold bg-white p-6 sm:p-7 lg:flex-[1_1_320px]">
            <p className="font-mono text-[13px] font-semibold uppercase tracking-[0.12em] text-gold-deep">Formerly</p>
            <p className="text-[18px] leading-relaxed text-ink-2">This campaign was previously called Communities United for Fair Development.</p>
          </aside>
        </div>
      </section>

      {/* Facts */}
      <section className="border-y border-rule bg-white py-[72px]">
        <div className="mx-auto flex w-full max-w-[1180px] flex-col gap-7 px-6 sm:px-8">
          <h2 className="font-display text-[clamp(28px,3.2vw,42px)] font-black leading-[1.05] text-forest [font-stretch:110%]">The short version</h2>
          <dl className="grid grid-cols-1 gap-x-10 border-t-2 border-forest sm:grid-cols-2">
            {facts.map((fact) => (
              <div key={fact.label} className="flex flex-col gap-2 border-b border-rule-soft py-5">
                <dt className="font-mono text-[13px] font-semibold tracking-[0.1em] text-gold-deep">{fact.label}</dt>
                <dd className="m-0 text-[18px] leading-relaxed text-ink">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Who funds it */}
      <section className="py-[72px]">
        <div className="mx-auto flex w-full max-w-[860px] flex-col gap-[18px] px-6 sm:px-8">
          <h2 className="font-display text-[clamp(28px,3.2vw,42px)] font-black leading-[1.05] text-forest [font-stretch:110%]">Who funds it</h2>
          <p className="text-[19px] leading-[1.6] text-ink-2">Carolinas Gateway Partnership is the economic development organization for Nash and Edgecombe counties. Its job is to bring employers to the region.</p>
          <p className="text-[19px] leading-[1.6] text-ink-2">[WHY CGP FUNDS THE CAMPAIGN: one or two sentences, Terry to supply]</p>
        </div>
      </section>

      {/* Commitments */}
      <section className="bg-forest py-20 pb-24 text-parchment">
        <div className="mx-auto flex w-full max-w-[1180px] flex-col gap-9 px-6 sm:px-8">
          <h2 className="font-display text-[clamp(28px,3.2vw,42px)] font-black leading-[1.05] text-parchment [font-stretch:110%]">What we will and won’t do</h2>
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-12">
            <div className="flex flex-col gap-[14px]">
              <h3 className="font-mono text-[14px] font-semibold tracking-[0.14em] text-gold">WE WILL</h3>
              <ul className="m-0 flex list-none flex-col p-0">
                {commitments.map((item) => (
                  <li key={item} className="flex items-start gap-3 border-t border-forest-line py-4 text-[18px] leading-relaxed text-parchment">
                    <svg width="18" height="18" viewBox="0 0 14 14" className="mt-1 shrink-0" aria-hidden="true">
                      <path d="M2 7.5 L5.5 11 L12 3" fill="none" stroke="#C8963E" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex flex-col gap-[14px]">
              <h3 className="font-mono text-[14px] font-semibold tracking-[0.14em] text-gold">WE WON’T</h3>
              <ul className="m-0 flex list-none flex-col p-0">
                {boundaries.map((item) => (
                  <li key={item} className="flex items-start gap-3 border-t border-forest-line py-4 text-[18px] leading-relaxed text-parchment">
                    <svg width="18" height="18" viewBox="0 0 14 14" className="mt-1 shrink-0" aria-hidden="true">
                      <path d="M2.5 7 H11.5" stroke="#C8963E" strokeWidth="2.4" strokeLinecap="round" />
                    </svg>
                    {item}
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
