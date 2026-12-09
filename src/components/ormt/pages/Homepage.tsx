
import type { ReactNode } from "react";
import { standards, projectSteps } from "../data";
import StandardIcon from "../StandardIcon";
import StatusChip from "../StatusChip";
import SignUpForm from "../SignUpForm";

const impactCards = [
  {
    title: "Schools",
    description:
      "New tax revenue for local schools and public services, without new taxes on families.",
  },
  {
    title: "Workers",
    description:
      "We’re asking for paid training and local hiring, so Rocky Mount residents have a real shot at the work.",
  },
  {
    title: "Businesses",
    description:
      "We’re asking that local contractors and suppliers get a fair chance to compete for the work.",
  },
  {
    title: "Neighbors",
    description:
      "We’re asking for limits on noise, air and water, measured where people live and posted for anyone to check.",
  },
];

function Eyebrow({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <p
      className={`font-mono text-[14px] font-semibold uppercase leading-[1.4] tracking-[0.14em] text-gold-deep ${className}`}
    >
      {children}
    </p>
  );
}

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="flex max-w-[760px] flex-col gap-3.5">
      <Eyebrow>{eyebrow}</Eyebrow>

      <h2 className="font-display text-[clamp(30px,3.8vw,50px)] font-black leading-[1.03] tracking-[-0.025em] text-forest [font-stretch:110%]">
        {title}
      </h2>

      {description && (
        <p className="max-w-[38em] text-[20px] leading-[1.55] text-ink-2">
          {description}
        </p>
      )}
    </div>
  );
}

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="py-12 sm:py-16 lg:py-20">
        <div className="mx-auto flex w-full max-w-[1280px] flex-wrap items-center gap-10 px-6 sm:px-8 lg:gap-14">
          <div className="flex min-w-0 flex-[999_1_560px] flex-col gap-7">
            <Eyebrow>Rocky Mount, North Carolina</Eyebrow>

            <h1 className="max-w-[900px] font-display text-[clamp(42px,5vw,68px)] font-black leading-[0.98] tracking-[-0.01em] text-forest [font-stretch:112%]">
  Rocky Mount can grow and get a fair deal.
</h1>

            <p className="max-w-[36em] text-[21px] leading-[1.5] text-ink-2">
              On Rocky Mount’s Terms measures any major development
              against five public standards, and tracks every promise
              after the vote.
            </p>

            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a
                href="#signup"
                className="inline-flex min-h-[52px] items-center justify-center rounded-sm bg-forest px-7 text-[17px] font-extrabold text-parchment no-underline transition-colors hover:bg-forest-deep"
              >
                Sign Up
              </a>

              <a
                href="#scorecard"
                className="inline-flex min-h-[52px] items-center justify-center rounded-sm border-2 border-forest px-7 text-[17px] font-extrabold text-forest no-underline transition-colors hover:bg-forest hover:text-parchment"
              >
                See the Scorecard
              </a>
            </div>

            <div className="flex items-center gap-3.5 pt-2">
              <span className="h-1 w-10 shrink-0 bg-gold" />

              <p className="font-display text-[15px] font-bold uppercase leading-relaxed tracking-[0.12em] text-forest">
                Every limit monitored.
                <br className="sm:hidden" /> Every promise enforced.
              </p>
            </div>
          </div>

          {/* Scorecard snapshot */}
          <aside
            aria-label="Current scorecard"
            className="flex min-w-0 flex-[1_1_380px] flex-col gap-5 rounded-md bg-forest p-6 text-parchment sm:p-8"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <Eyebrow className="text-gold">The Scorecard</Eyebrow>

              <span className="font-mono text-[13px] tabular-nums text-on-forest-3">
                0 of 5 met
              </span>
            </div>

            <ol className="m-0 list-none p-0">
              {standards.map((standard) => (
                <li
                  key={standard.number}
                  className="flex items-center gap-3 border-t border-forest-line py-3.5"
                >
                  <span className="w-6 shrink-0 font-mono text-[14px] font-semibold text-gold">
                    {standard.number}
                  </span>

                  <span className="min-w-0 flex-1 font-display text-[16px] font-extrabold uppercase leading-tight tracking-[0.02em]">
                    {standard.label}
                  </span>

                  <StatusChip status={standard.status} dark />
                </li>
              ))}
            </ol>

            <p className="border-t border-forest-line pt-4 text-[15px] leading-relaxed text-on-forest-2">
              Nothing is marked met until it’s written into a signed
              agreement.
            </p>

            <a
              href="#scorecard"
              className="self-start text-[16px] font-bold text-parchment underline underline-offset-4 hover:text-gold"
            >
              See the full scorecard
            </a>
          </aside>
        </div>
      </section>

      {/* Five standards */}
      <section className="border-y border-rule bg-white py-16 sm:py-20">
        <div className="mx-auto flex w-full max-w-[1148px] flex-col gap-10 px-6 sm:px-8">
          <SectionHeading
            eyebrow="The five standards"
            title="Five standards, scored in public."
            description="Any major development in Rocky Mount should meet all five, in writing, before it’s approved."
          />

          {/* Desktop standards graphic */}
          <div className="hidden flex-col gap-5 min-[700px]:flex">
            <svg
              viewBox="0 0 1000 430"
              role="img"
              aria-label="Five rising bars, one for each standard, with a check above the tallest."
              className="block h-auto w-full"
            >
              <rect
                x="25"
                y="220"
                width="150"
                height="180"
                rx="6"
                fill="#1B3A2D"
              />
              <rect
                x="225"
                y="185"
                width="150"
                height="215"
                rx="6"
                fill="#1B3A2D"
              />
              <rect
                x="425"
                y="150"
                width="150"
                height="250"
                rx="6"
                fill="#1B3A2D"
              />
              <rect
                x="625"
                y="115"
                width="150"
                height="285"
                rx="6"
                fill="#1B3A2D"
              />
              <rect
                x="825"
                y="80"
                width="150"
                height="320"
                rx="6"
                fill="#1B3A2D"
              />

              <rect
                x="0"
                y="406"
                width="1000"
                height="14"
                rx="3"
                fill="#C8963E"
              />

              <path
                d="M872 34 L895 57 L942 8"
                fill="none"
                stroke="#C8963E"
                strokeWidth="15"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {standards.map((standard, index) => (
                <g
                  key={standard.number}
                  transform={`translate(${72 + index * 200}, ${248 - index * 35})`}
                  color="#F5F0E8"
                >
                  <foreignObject width="56" height="56">
                    <div className="flex h-14 w-14 items-center justify-center text-parchment">
                      <StandardIcon index={index} className="h-14 w-14" />
                    </div>
                  </foreignObject>
                </g>
              ))}
            </svg>

            <ol className="grid grid-cols-5 gap-[5%] px-[2.5%]">
              {standards.map((standard) => (
                <li
                  key={standard.number}
                  className="flex min-w-0 flex-col gap-2"
                >
                  <span className="font-mono text-[13px] font-semibold text-gold-deep">
                    {standard.number}
                  </span>

                  <h3 className="font-display text-[18px] font-extrabold uppercase leading-[1.1] text-forest [font-stretch:110%]">
                    {standard.label}
                  </h3>

                  <p className="text-[15px] leading-[1.45] text-ink-3">
                    {standard.claim}
                  </p>
                </li>
              ))}
            </ol>
          </div>

          {/* Mobile standards list */}
          <ol className="flex list-none flex-col p-0 min-[700px]:hidden">
            {standards.map((standard, index) => (
              <li
                key={standard.number}
                className="flex items-start gap-4 border-t border-rule py-5"
              >
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-md bg-forest text-parchment">
                  <StandardIcon index={index} className="h-9 w-9" />
                </span>

                <div className="flex min-w-0 flex-col gap-1.5">
                  <span className="font-mono text-[13px] font-semibold text-gold-deep">
                    {standard.number}
                  </span>

                  <h3 className="font-display text-[18px] font-extrabold uppercase leading-[1.1] text-forest [font-stretch:110%]">
                    {standard.label}
                  </h3>

                  <p className="text-[16px] leading-relaxed text-ink-3">
                    {standard.claim}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Why it matters */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-10 px-6 sm:px-8">
          <SectionHeading
            eyebrow="Why it matters"
            title="A fair deal reaches every part of town."
          />

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {impactCards.map((card) => (
              <article
                key={card.title}
                className="flex flex-col gap-3 rounded-md border border-rule bg-white p-6 sm:p-7"
              >
                <span className="h-1 w-9 bg-gold" />

                <h3 className="font-display text-[24px] font-black text-forest [font-stretch:110%]">
                  {card.title}
                </h3>

                <p className="text-[17px] leading-relaxed text-ink-2">
                  {card.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Decision process */}
      <section className="bg-sand py-16 sm:py-20">
        <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-9 px-6 sm:px-8">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="How the decision gets made"
              title="Four steps. You can speak at two."
            />

            <a
              href="#project"
              className="self-start text-[16px] font-bold text-forest underline underline-offset-4 hover:text-gold-deep sm:self-auto"
            >
              How the process works
            </a>
          </div>

          <ol className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {projectSteps.map((step) => (
              <li
                key={step.number}
                className={`flex min-h-[190px] flex-col gap-3 rounded-md border-t-[6px] p-6 ${
                  step.residentsCanSpeak
                    ? "border-gold bg-forest text-parchment"
                    : "border-forest bg-parchment text-forest"
                }`}
              >
                <span
                  className={`font-mono text-[13px] font-semibold ${
                    step.residentsCanSpeak
                      ? "text-gold"
                      : "text-gold-deep"
                  }`}
                >
                  {step.number}
                </span>

                <h3 className="font-display text-[21px] font-extrabold leading-[1.2] [font-stretch:108%]">
                  {step.title}
                </h3>

                {step.residentsCanSpeak && (
                  <span className="mt-auto inline-flex items-center gap-2 text-[15px] font-bold">
                    <span aria-hidden="true">▱</span>
                    You can speak here
                  </span>
                )}
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Signup */}
      <section id="signup" className="py-16 sm:py-20">
        <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-9 px-6 sm:px-8 lg:flex-row lg:gap-12">
          <div className="flex min-w-0 flex-1 flex-col gap-4">
            <Eyebrow>Sign up</Eyebrow>

            <h2 className="font-display text-[clamp(30px,3.8vw,50px)] font-black leading-[1.03] text-forest [font-stretch:110%]">
              Know when it matters.
            </h2>

            <p className="max-w-[38em] text-[20px] leading-[1.55] text-ink-2">
              We’ll email you when an application is filed, when hearings
              are scheduled, and when the scorecard changes.
            </p>
          </div>

          <div className="min-w-0 flex-[1.5]">
            <SignUpForm id="home-signup-form" />
          </div>
        </div>
      </section>
    </>
  );
}
