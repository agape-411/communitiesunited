import type { ReactNode } from "react";
import { standards, projectSteps } from "../data";
import StandardIcon from "../StandardIcon";
import StatusChip from "../StatusChip";
import SignUpForm from "../SignUpForm";

const impactCards = [
  {
    title: "Schools",
    description:
      "Students should have a path into paid training. New county tax revenue can help schools too, depending on the terms the county sets.",
  },
  {
    title: "Workers",
    description:
      "KDC has agreed in writing and in principle to paid training and local hiring, so Rocky Mount residents have a real shot at the work.",
  },
  {
    title: "Businesses",
    description:
      "We’re asking that local contractors and suppliers get a fair chance to compete for the work.",
  },
  {
    title: "Neighbors",
    description:
      "KDC has agreed in writing and in principle to use no local water for cooling or power, and to air and noise limits with public results.",
  },
];

const campusTranscript = [
  "A data center campus is proposed for Rocky Mount: the Rocky Mount Technology & Energy Campus, on City-owned land. It would make its own power on site, using natural gas.",
  "It would use no power from the City’s electric system, and no drinking or non-potable water for cooling or power.",
  "We score it on six public terms: developer pays, grid protected, local jobs, limits monitored, community voice and water protected. KDC, the developer, has agreed to all six in writing and in principle. Nothing is binding until the final agreements are signed.",
  "There are tradeoffs, too. It burns natural gas. Its air emissions would have to meet state and federal limits, and would be monitored 24/7. It makes sound day and night, which would be monitored 24/7 to keep it within agreed limits at the property line. Most of the jobs are in construction: an estimated 500 to 1,000, with a goal of training 300 to 500 local students and job seekers through public schools, community colleges and OIC.",
  "Nothing has been approved. The City decides the rezoning in four steps: the application is filed, City staff review it, the Planning Board holds a public hearing, and City Council votes. You can speak at the last two. The State decides the air permits.",
  "Read the terms and get the hearing dates at rockymountonourterms.com. A public education and advocacy campaign by Garvey Labs. Sponsored by Carolinas Gateway Partnership.",
];

function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="font-mono text-[12px] font-semibold uppercase tracking-[0.14em] text-gold-deep sm:text-[13px]">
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

      <h2 className="font-display text-[clamp(30px,3.8vw,50px)] font-black leading-[1.04] tracking-tight text-forest">
        {title}
      </h2>

      {description && (
        <p className="max-w-[38em] text-[17px] leading-relaxed text-ink-2 sm:text-[19px]">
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
      <section className="pt-20 pb-[88px]">
        <div className="mx-auto flex w-full max-w-[1280px] flex-wrap items-center gap-14 px-6 sm:px-8">
          <div className="flex min-w-0 flex-[999_1_560px] flex-col gap-7">
            <Eyebrow>Rocky Mount, North Carolina</Eyebrow>

            <h1 className="max-w-[900px] font-display text-[clamp(44px,6.4vw,88px)] font-black leading-[0.96] tracking-[-0.01em] text-forest">
              Rocky Mount can grow and get a fair deal.
            </h1>

            <p className="max-w-[36em] text-[21px] leading-[1.5] text-ink-2">
              On Rocky Mount’s Terms measures any major development against
              six public standards, and tracks every promise after the vote.
              First up: the proposed Rocky Mount Technology &amp; Energy
              Campus.
            </p>

            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a
                href="#signup"
                className="inline-flex min-h-[52px] items-center justify-center rounded-sm bg-forest px-7 text-[16px] font-extrabold text-parchment no-underline transition-colors hover:bg-forest-deep sm:text-[17px]"
              >
                Sign Up
              </a>

              <a
                href="#scorecard"
                className="inline-flex min-h-[52px] items-center justify-center rounded-sm border-2 border-forest px-7 text-[16px] font-extrabold text-forest no-underline transition-colors hover:bg-forest hover:text-parchment sm:text-[17px]"
              >
                See the Terms
              </a>
            </div>

            <div className="flex items-center gap-3.5 pt-2">
              <span className="h-1 w-10 shrink-0 bg-gold" />

              <p className="font-display text-[13px] font-bold uppercase leading-relaxed tracking-[0.12em] text-forest sm:text-[15px]">
                Every limit monitored.
                <br className="sm:hidden" /> Every promise enforced.
              </p>
            </div>
          </div>

          {/* Scorecard snapshot */}
          <aside
            aria-label="Current scorecard"
            className="flex min-w-0 flex-[1_1_380px] flex-col gap-5 rounded-md bg-forest p-8 text-parchment"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <span className="font-mono text-[13px] font-semibold uppercase tracking-[0.14em] text-gold">
                The Scorecard
              </span>

              <span className="font-mono text-[13px] font-medium tabular-nums text-on-forest-3">
                6 of 6 yes
              </span>
            </div>

            <ol className="m-0 list-none p-0">
              {standards.map((standard) => (
                <li
                  key={standard.number}
                  className="flex items-center gap-4 border-t border-forest-line py-3.5"
                >
                  <span className="w-6 shrink-0 font-mono text-[14px] font-semibold text-gold">
                    {standard.number}
                  </span>

                  <span className="min-w-0 flex-1 font-display text-[16px] font-extrabold uppercase tracking-[0.02em]">
                    {standard.label}
                  </span>

                  <StatusChip status={standard.status} dark />
                </li>
              ))}
            </ol>

            <p className="border-t border-forest-line pt-4 text-[15px] leading-relaxed text-on-forest-2">
              KDC, the developer, has agreed to all six standards in writing
              and in principle. They will be reflected in the formal
              applications and final agreements.
            </p>

            <a
              href="#scorecard"
              className="self-start text-[15px] font-bold text-parchment underline underline-offset-4 hover:text-gold"
            >
              See the full scorecard
            </a>
          </aside>
        </div>
      </section>

      {/* Six standards */}
      <section className="border-y border-rule bg-white py-16 sm:py-20">
        <div className="mx-auto flex w-full max-w-[1148px] flex-col gap-10 px-6 sm:px-8">
          <SectionHeading
            eyebrow="The terms"
            title="Six standards, scored in public."
            description="Any major development in Rocky Mount should meet all six, in writing, before it’s approved."
          />

          {/* Desktop standards graphic */}
          <div className="hidden flex-col gap-5 min-[820px]:flex">
            <svg
              viewBox="0 70 1000 355"
              role="img"
              aria-label="Six rising bars, one for each public standard."
              className="block h-auto w-full"
            >
              {standards.map((standard, index) => {
                const x = 15 + index * 166.6;
                const barHeight = 180 + index * 28;
                const y = 400 - barHeight;

                return (
                  <g key={standard.number}>
                    <rect
                      x={x}
                      y={y}
                      width="137"
                      height={barHeight}
                      rx="6"
                      fill="#1B3A2D"
                    />

                    <foreignObject
                      x={x + 41.5}
                      y={y + 28}
                      width="54"
                      height="54"
                    >
                      <div className="flex h-[54px] w-[54px] items-center justify-center text-parchment">
                        <StandardIcon
                          index={index}
                          className="h-12 w-12"
                        />
                      </div>
                    </foreignObject>
                  </g>
                );
              })}

              <rect
                x="0"
                y="406"
                width="1000"
                height="14"
                rx="3"
                fill="#C8963E"
              />
            </svg>

            <ol className="grid grid-cols-6 gap-x-[3%] px-[1.5%]">
              {standards.map((standard) => (
                <li
                  key={standard.number}
                  className="flex min-w-0 flex-col gap-2"
                >
                  <span className="font-mono text-[13px] font-semibold text-gold-deep">
                    {standard.number}
                  </span>

                  <h3 className="font-display text-[17px] font-extrabold uppercase leading-[1.1] text-forest">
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
          <ol className="flex list-none flex-col p-0 min-[820px]:hidden">
            {standards.map((standard, index) => (
              <li
                key={standard.number}
                className="flex items-start gap-4 border-t border-rule py-5"
              >
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-md bg-forest text-parchment">
                  <StandardIcon index={index} className="h-9 w-9" />
                </span>

                <div className="flex min-w-0 flex-col gap-1.5">
                  <span className="font-mono text-[12px] font-semibold text-gold-deep">
                    {standard.number}
                  </span>

                  <h3 className="font-display text-[17px] font-extrabold uppercase leading-tight text-forest">
                    {standard.label}
                  </h3>

                  <p className="text-[14px] leading-relaxed text-ink-3">
                    {standard.claim}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* First project being scored */}
      <section className="bg-forest py-20 text-parchment">
        <div className="mx-auto flex w-full max-w-[1280px] flex-wrap items-center gap-x-16 gap-y-10 px-6 sm:px-8">
          <div className="flex min-w-0 flex-[1_1_400px] flex-col gap-[18px]">
            <Eyebrow>The campus</Eyebrow>

            <h2 className="font-display text-[clamp(30px,3.8vw,50px)] font-black leading-[1.04] tracking-tight text-parchment">
              The first project we’re scoring
            </h2>

            <p className="text-[19px] leading-[1.55] text-on-forest-2">
              The Rocky Mount Technology &amp; Energy Campus is a proposed
              data center on City-owned land. It would make its own power
              with an on-site natural gas plant. The application is in
              public review, and nothing has been approved.
            </p>

            <div>
              <a
                href="#project"
                className="inline-flex min-h-[50px] items-center justify-center rounded-sm bg-gold px-6 text-[15px] font-extrabold text-forest no-underline transition-colors hover:bg-parchment"
              >
                About the Campus
              </a>
            </div>
          </div>

          <figure className="m-0 flex min-w-0 flex-[1_1_520px] flex-col gap-3">
            <div className="overflow-hidden rounded-md bg-forest-deep">
              <video
                controls
                playsInline
                preload="none"
                width="1280"
                height="720"
                className="block aspect-[4/5] h-auto w-full border border-[#6A8E7A] bg-forest-deep min-[601px]:aspect-video"
                aria-label="The campus in 53 seconds. A captioned video with no sound."
              >
                <source
                  src="/campus-explainer-phone.mp4"
                  type="video/mp4"
                  media="(max-width: 600px)"
                />

                <source
                  src="/campus-explainer.mp4"
                  type="video/mp4"
                />

                Your browser does not support HTML video.
              </video>
            </div>

            <figcaption className="text-[16px] leading-relaxed text-on-forest-2">
              The campus in 53 seconds. No sound; everything is written on
              screen.
            </figcaption>

            <details className="border-t border-forest-line pt-3">
              <summary className="inline-flex min-h-11 cursor-pointer items-center text-[16px] font-bold text-parchment underline underline-offset-4">
                Read it instead
              </summary>

              <div className="mt-4 flex flex-col gap-3 text-[16px] leading-relaxed text-on-forest-2">
                {campusTranscript.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </details>
          </figure>

          <ul className="grid w-full flex-[1_1_100%] list-none grid-cols-1 gap-x-8 p-0 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["#different", "How it’s different"],
              ["#protections", "Protections for residents"],
              ["#benefits", "Short- and long-term benefits"],
              ["#tradeoffs", "The tradeoffs"],
            ].map(([href, label]) => (
              <li
                key={href}
                className="border-b border-forest-line"
              >
                <a
                  href={href}
                  className="flex min-h-[60px] items-center justify-between gap-4 py-2 text-[19px] font-bold text-parchment no-underline hover:text-gold"
                >
                  {label}
                  <span aria-hidden="true">→</span>
                </a>
              </li>
            ))}
          </ul>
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
                className="flex flex-col gap-3 rounded-md border border-rule bg-white p-7"
              >
                {card.title === "Schools" && (
                  <svg
                    className="mb-1 -ml-2 block"
                    viewBox="0 0 120 72"
                    width="120"
                    height="72"
                    aria-hidden="true"
                  >
                    <rect
                      x="10"
                      y="30"
                      width="100"
                      height="40"
                      fill="#1B3A2D"
                    />
                    <path
                      d="M40 30 L60 12 L80 30Z"
                      fill="#4F7360"
                    />
                    <rect
                      x="52"
                      y="48"
                      width="16"
                      height="22"
                      fill="#C8963E"
                    />
                    <rect
                      x="18"
                      y="42"
                      width="12"
                      height="12"
                      fill="#F5F0E8"
                    />
                    <rect
                      x="34"
                      y="42"
                      width="12"
                      height="12"
                      fill="#F5F0E8"
                    />
                    <rect
                      x="74"
                      y="42"
                      width="12"
                      height="12"
                      fill="#F5F0E8"
                    />
                    <rect
                      x="90"
                      y="42"
                      width="12"
                      height="12"
                      fill="#F5F0E8"
                    />
                    <path
                      d="M60 12V1 M60 1h14l-4 4 4 4H60Z"
                      stroke="#1B3A2D"
                      strokeWidth="2"
                      fill="#C8963E"
                    />
                  </svg>
                )}

                {card.title === "Workers" && (
                  <svg
                    className="mb-1 -ml-2 block"
                    viewBox="0 0 120 72"
                    width="120"
                    height="72"
                    aria-hidden="true"
                  >
                    <path
                      d="M28 50 C28 22 42 12 60 12 C78 12 92 22 92 50Z"
                      fill="#C8963E"
                    />
                    <rect
                      x="53"
                      y="8"
                      width="14"
                      height="30"
                      fill="#8A5E1A"
                      rx="4"
                    />
                    <rect
                      x="16"
                      y="48"
                      width="88"
                      height="10"
                      fill="#1B3A2D"
                      rx="5"
                    />
                    <path
                      d="M36 46C37 32 41 25 47 21"
                      stroke="#F5F0E8"
                      strokeWidth="4"
                      fill="none"
                      strokeLinecap="round"
                    />
                  </svg>
                )}

                {card.title === "Businesses" && (
                  <svg
                    className="mb-1 -ml-2 block"
                    viewBox="0 0 120 72"
                    width="120"
                    height="72"
                    aria-hidden="true"
                  >
                    <rect
                      x="16"
                      y="26"
                      width="88"
                      height="44"
                      fill="#1B3A2D"
                    />

                    {Array.from({ length: 6 }, (_, index) => (
                      <path
                        key={index}
                        d={`M${12 + index * 16} 12h16v18a8 8 0 0 1-16 0Z`}
                        fill={
                          index % 2 === 0
                            ? "#C8963E"
                            : "#F5F0E8"
                        }
                        stroke="#1B3A2D"
                        strokeWidth="2"
                      />
                    ))}

                    <rect
                      x="26"
                      y="46"
                      width="38"
                      height="16"
                      fill="#F5F0E8"
                    />
                    <rect
                      x="76"
                      y="44"
                      width="16"
                      height="26"
                      fill="#A9BDAF"
                    />
                  </svg>
                )}

                {card.title === "Neighbors" && (
                  <svg
                    className="mb-1 -ml-2 block"
                    viewBox="0 0 120 72"
                    width="120"
                    height="72"
                    aria-hidden="true"
                  >
                    <rect
                      x="5"
                      y="40"
                      width="42"
                      height="30"
                      fill="#4F7360"
                    />
                    <path
                      d="M0 41 L26 16 L52 41 Z"
                      fill="#1B3A2D"
                    />
                    <rect
                      x="12"
                      y="50"
                      width="11"
                      height="20"
                      fill="#F5F0E8"
                    />
                    <rect
                      x="30"
                      y="50"
                      width="10"
                      height="10"
                      fill="#C8963E"
                    />
                    <rect
                      x="73"
                      y="40"
                      width="42"
                      height="30"
                      fill="#EAE2D3"
                    />
                    <path
                      d="M68 41 L94 16 L120 41 Z"
                      fill="#8A5E1A"
                    />
                    <rect
                      x="80"
                      y="50"
                      width="11"
                      height="20"
                      fill="#1B3A2D"
                    />
                    <rect
                      x="98"
                      y="50"
                      width="10"
                      height="10"
                      fill="#C8963E"
                    />
                    <rect
                      x="58.25"
                      y="54.6"
                      width="3.5"
                      height="15.4"
                      fill="#6B5636"
                    />
                    <circle
                      cx="60"
                      cy="43.4"
                      r="14.7"
                      fill="#4F7360"
                    />
                    <circle
                      cx="55.8"
                      cy="39.2"
                      r="7.7"
                      fill="#6A8E7A"
                    />
                  </svg>
                )}

                <h3 className="font-display text-[24px] font-black text-forest">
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
              City and state decisions explained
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
                  STEP {step.number}
                </span>

                <h3 className="font-display text-[19px] font-extrabold leading-snug">
                  {step.title}
                </h3>

                {step.residentsCanSpeak && (
                  <span className="mt-auto inline-flex items-center gap-2 text-[14px] font-bold">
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

            <h2 className="font-display text-[32px] font-black leading-tight text-forest sm:text-[42px]">
              Know when it matters.
            </h2>

            <p className="max-w-[38em] text-[17px] leading-relaxed text-ink-2 sm:text-[19px]">
              We’ll email you when hearings are scheduled, when documents
              are posted, and when the scorecard changes.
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