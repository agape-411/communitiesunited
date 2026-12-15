import { standards, lastUpdatedDate } from "../data";
import StatusChip from "../StatusChip";
import StandardIcon from "../StandardIcon";

export default function TermsPage() {
  return (
    <>
      {/* Terms introduction */}
      <section className="py-[72px] pb-12">
        <div className="mx-auto flex w-full max-w-[1280px] flex-wrap items-end justify-between gap-10 px-6 sm:px-8">
          <div className="flex min-w-0 flex-[999_1_560px] flex-col gap-5">
            <p className="font-mono text-[13px] font-semibold uppercase tracking-[0.14em] text-gold-deep">
              The Terms
            </p>

            <h1 className="max-w-[850px] font-display text-[clamp(40px,4.8vw,64px)] font-black leading-[1.02] font-black tracking-tight text-forest">
              Six standards. Scored in writing.
            </h1>

            <p className="max-w-[44em] text-[18px] leading-relaxed text-ink-2 sm:text-[19px]">
              These are the six standards we use to judge any major
              development in Rocky Mount. We publish each one’s status and
              update it as commitments are made in writing.
            </p>
          </div>

          <aside className="flex min-w-0 flex-[1_1_260px] flex-col gap-1.5 rounded-md bg-forest px-7 py-6 text-parchment">
            <p className="font-mono text-[13px] font-semibold uppercase tracking-wider text-gold">
              Current score
            </p>

            <p className="font-mono text-[clamp(36px,4vw,44px)] font-semibold leading-tight tabular-nums">
              6 of 6 yes
            </p>

            <p className="text-[15px] leading-relaxed text-on-forest-2">
              Agreed to by KDC in writing and in principle · Last updated{" "}
              {lastUpdatedDate}
            </p>
          </aside>
        </div>
      </section>

      {/* How to read the scorecard */}
      <section className="pb-12">
        <div className="mx-auto w-full max-w-[1280px] px-6 sm:px-8">
          <div className="flex flex-col gap-5 rounded-md border border-rule bg-white p-7 sm:p-8">
            <h2 className="font-mono text-[13px] font-bold uppercase tracking-wider text-forest">
              How to read the scorecard
            </h2>

            <div className="grid grid-cols-1 gap-7 min-[650px]:grid-cols-3">
              <div className="flex flex-col items-start gap-3">
                <span className="inline-flex items-center gap-2 rounded-full bg-[#E3F0E8] px-3 py-1 font-mono text-[12px] font-bold text-[#205B39]">
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 14 14"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M2 7.2L5.3 10.3L12 3.5"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  YES
                </span>

                <p className="text-[16px] leading-relaxed text-ink-2">
                  KDC, the developer, has agreed to it in writing and in
                  principle. It will be reflected in the formal applications
                  and final agreements.
                </p>
              </div>

              <div className="flex flex-col items-start gap-3">
                <span className="inline-flex items-center gap-2 rounded-full bg-[#F5EEDC] px-3 py-1 font-mono text-[12px] font-bold text-[#805A19]">
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 14 14"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M7 2V12"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </svg>
                  PENDING
                </span>

                <p className="text-[16px] leading-relaxed text-ink-2">
                  The developer hasn’t agreed to it yet.
                </p>
              </div>

              <div className="flex flex-col items-start gap-3">
                <span className="inline-flex items-center gap-2 rounded-full bg-[#F7E5E2] px-3 py-1 font-mono text-[12px] font-bold text-[#8C3028]">
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 14 14"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M3 3L11 11M11 3L3 11"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </svg>
                  NO
                </span>

                <p className="text-[16px] leading-relaxed text-ink-2">
                  The developer refused it, or the applications or final
                  agreements leave it out.
                </p>
              </div>
            </div>

            <p className="border-t border-rule pt-6 text-[16px] leading-relaxed text-ink-2 sm:text-[17px]">
              <strong className="text-forest">
                A yes can still change.
              </strong>{" "}
              We’ll check each commitment against the formal applications,
              then against the final zoning conditions, lease and development
              agreement that make it binding. If one is missing or weakened,
              we’ll change its score and say so in public.
            </p>
          </div>
        </div>
      </section>

      {/* The six standards */}
      <section aria-label="The six standards" className="pb-24">
        <div className="mx-auto w-full max-w-[1280px] px-6 sm:px-8">
          <ol className="m-0 flex list-none flex-col gap-5 p-0">
            {standards.map((standard, index) => (
              <li
                key={standard.number}
                className="flex flex-wrap gap-x-10 gap-y-8 rounded-md border border-rule bg-white p-6 sm:p-8"
              >
                {/* Number and standard identity */}
                <div className="flex min-w-0 flex-[1_1_220px] flex-col gap-4">
                  <div className="flex items-center gap-4">
                    <span className="font-mono text-[40px] font-semibold leading-none text-gold-deep">
                      {standard.number}
                    </span>

                    <span className="flex h-12 w-12 items-center justify-center text-forest">
                      <StandardIcon
                        index={index}
                        className="h-10 w-10"
                      />
                    </span>
                  </div>

                  <h2 className="font-display text-[24px] font-black leading-[1.08] text-forest">
                    {standard.label}
                  </h2>
                </div>

                {/* Requirement and evidence */}
                <div className="flex min-w-0 flex-[999_1_420px] flex-col gap-5">
                  <p className="text-[18px] leading-[1.55] text-ink-2 sm:text-[19px]">
                    {standard.ask}
                  </p>

                  <div className="flex flex-col gap-3">
                    <h3 className="font-mono text-[13px] font-bold uppercase tracking-wider text-forest">
                      What it requires
                    </h3>

                    <ul className="m-0 flex list-none flex-col gap-2 p-0">
                      {standard.evidence.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-3 text-[15px] leading-relaxed text-ink-2 sm:text-[16px]"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-[8px] h-2 w-2 shrink-0 rounded-[1px] bg-gold"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Status and verification */}
                <div className="flex min-w-0 flex-[1_1_180px] flex-col items-start gap-3 border-t border-rule pt-5 sm:border-l sm:border-t-0 sm:pl-6 sm:pt-0">
                  <StatusChip status={standard.status} />

                  <p className="font-mono text-[13px] leading-relaxed text-ink-3">
                    Last updated {lastUpdatedDate}
                  </p>

                  <a
                    href="#s9"
                    className="text-[15px] font-bold text-forest underline underline-offset-4 hover:text-gold-deep"
                  >
                    How we’ll verify it
                  </a>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Score change notification CTA */}
      <section className="bg-forest py-16 text-parchment">
        <div className="mx-auto flex w-full max-w-[1280px] flex-wrap items-center justify-between gap-8 px-6 sm:px-8">
          <div className="flex min-w-0 flex-[999_1_520px] flex-col gap-3">
            <h2 className="font-display text-[clamp(28px,3.2vw,36px)] font-black leading-[1.08] font-black">
              Get an alert when a score changes.
            </h2>

            <p className="max-w-[42em] text-[17px] leading-relaxed text-on-forest-2 sm:text-[18px]">
              We update this page the day a commitment is signed, or broken.
            </p>
          </div>

          <a
            href="#signup"
            className="inline-flex min-h-[50px] items-center justify-center rounded-sm bg-gold px-7 font-bold text-forest no-underline transition-colors hover:bg-parchment"
          >
            Sign Up
          </a>
        </div>
      </section>
    </>
  );
}