
"use client";

import Image from "next/image";
import { useState } from "react";
import SignUpForm from "../SignUpForm";

const emailSubject =
  "Please write the six standards into the final agreement";

const emailMessage =
  "I’m a Rocky Mount resident. Before you vote on any major development, please make sure all six standards are written into the final agreement: the developer pays, our electric system is protected, local jobs, monitored limits, community voice, and no use of our drinking or non-potable water. Thank you.";

export default function GetInvolvedPage() {
  const [copied, setCopied] = useState(false);

  async function copyMessage() {
    try {
      await navigator.clipboard.writeText(
        `Subject: ${emailSubject}\n\n${emailMessage}`
      );

      setCopied(true);

      window.setTimeout(() => {
        setCopied(false);
      }, 2500);
    } catch {
      setCopied(false);
    }
  }

  const emailHref = `mailto:?subject=${encodeURIComponent(
    emailSubject
  )}&body=${encodeURIComponent(emailMessage)}`;

  return (
    <>
      {/* Page introduction */}
      <section className="py-[72px] pb-10">
        <div className="mx-auto flex w-full max-w-[1180px] flex-col gap-5 px-6">
          <div className="font-mono text-[14px] font-semibold uppercase tracking-[0.14em] text-gold-deep">
            Get Involved
          </div>

          <h1 className="max-w-[13em] text-[clamp(40px,4.8vw,64px)] font-black leading-[1.02] font-black tracking-[-0.005em] text-forest">
            Be heard before the vote.
          </h1>

          <nav
            aria-label="On this page"
            className="mt-2 flex flex-wrap gap-2.5"
          >
            <a
              href="#signup"
              className="inline-flex min-h-11 items-center rounded-full border-[1.5px] border-forest px-[18px] text-[16px] font-bold text-forest no-underline transition-colors hover:bg-forest hover:text-parchment"
            >
              1 · Sign up
            </a>

            <a
              href="#email"
              className="inline-flex min-h-11 items-center rounded-full border-[1.5px] border-forest px-[18px] text-[16px] font-bold text-forest no-underline transition-colors hover:bg-forest hover:text-parchment"
            >
              2 · Send an email
            </a>

            <a
              href="#speak"
              className="inline-flex min-h-11 items-center rounded-full border-[1.5px] border-forest px-[18px] text-[16px] font-bold text-forest no-underline transition-colors hover:bg-forest hover:text-parchment"
            >
              3 · Speak at a hearing
            </a>
          </nav>
        </div>
      </section>

      {/* Signup */}
      <section
        id="signup"
        aria-labelledby="signup-heading"
        className="scroll-mt-[110px] py-10 pb-20"
      >
        <div className="mx-auto grid w-full max-w-[1180px] grid-cols-1 items-start gap-12 px-6 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="flex min-w-0 flex-col gap-4">
            <h2
              id="signup-heading"
              className="text-[clamp(28px,3.2vw,38px)] font-black leading-[1.08] font-black text-forest"
            >
              Sign up for updates
            </h2>

            <p className="text-[18px] leading-relaxed text-ink-2">
              We’ll tell you when hearings are scheduled, when documents are
              posted and when the scorecard changes. Tick “Speaking at a
              hearing” and we’ll help you prepare.
            </p>
          </div>

          <div className="min-w-0">
            <SignUpForm />
          </div>
        </div>
      </section>

      {/* Email */}
      <section
        id="email"
        aria-labelledby="email-heading"
        className="scroll-mt-[110px] border-y border-rule bg-white py-20"
      >
        <div className="mx-auto grid w-full max-w-[1180px] grid-cols-1 items-start gap-12 px-6 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="flex min-w-0 flex-col gap-4">
            <h2
              id="email-heading"
              className="text-[clamp(28px,3.2vw,38px)] font-black leading-[1.08] font-black text-forest"
            >
              Send a short email
            </h2>

            <p className="text-[18px] leading-relaxed text-ink-2">
              The button opens this message in your own email app. It’s sent
              from your own address, not ours, and you can change any of it
              before you send it.
            </p>

            <p className="text-[16px] leading-relaxed text-ink-3">
              If the button doesn’t open your email app, copy the message and
              paste it into a new email. Add your council member’s address
              from their contact page.
            </p>
          </div>

          <div className="min-w-0 overflow-hidden rounded-md border border-rule bg-white">
            <div className="flex flex-col gap-1 bg-sand px-6 py-4">
              <div className="font-mono text-[13px] font-semibold tracking-[0.1em] text-ink-3">
                SUBJECT
              </div>

              <div className="break-words text-[17px] font-bold text-forest">
                {emailSubject}
              </div>
            </div>

            <div className="flex flex-col gap-6 p-5 sm:p-6">
              <p className="break-words text-[18px] leading-relaxed text-ink-2">
                {emailMessage}
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={emailHref}
                  className="inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-sm bg-forest px-6 text-center text-[16px] font-extrabold text-parchment no-underline transition-colors hover:bg-forest-deep sm:w-auto"
                >
                  <svg
                    width="20"
                    height="16"
                    viewBox="0 0 20 16"
                    fill="none"
                    aria-hidden="true"
                  >
                    <rect
                      x="1"
                      y="1"
                      width="18"
                      height="14"
                      rx="2"
                      stroke="currentColor"
                      strokeWidth="1.8"
                    />
                    <path
                      d="M1.5 2L10 9L18.5 2"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinejoin="round"
                    />
                  </svg>

                  Open in my email app
                </a>

                <button
                  type="button"
                  onClick={copyMessage}
                  className="inline-flex min-h-[52px] w-full items-center justify-center rounded-sm border-2 border-forest px-6 text-[16px] font-extrabold text-forest transition-colors hover:bg-forest hover:text-parchment sm:w-auto"
                >
                  {copied ? "Message copied" : "Copy the message"}
                </button>

                <span
                  role="status"
                  aria-live="polite"
                  className="font-mono text-[13px] text-ink-3"
                >
                  {copied ? "Copied to clipboard." : ""}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Hearing guidance */}
      <section
        id="speak"
        aria-labelledby="speak-heading"
        className="scroll-mt-[110px] bg-forest py-20 pb-24 text-parchment"
      >
        <div className="mx-auto flex w-full max-w-[1180px] flex-col gap-9 px-6">
          <div className="grid grid-cols-1 items-center gap-7 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12">
  <div className="flex min-w-0 flex-col gap-3">
    <div className="font-mono text-[14px] font-semibold uppercase tracking-[0.14em] text-gold">
      How to speak at a hearing
    </div>

    <h2
      id="speak-heading"
      className="text-[clamp(28px,3.2vw,38px)] font-black leading-[1.08] text-parchment"
    >
      A few minutes at the microphone can move a vote.
    </h2>
  </div>

  <figure className="relative min-w-0 aspect-[16/10] w-full overflow-hidden rounded-md border border-forest-line">
    <Image
      src="/images/rocky-mount-town-hall.png"
      alt="Residents attending a public town hall meeting about the proposed Rocky Mount data center."
      fill
      sizes="(min-width: 1024px) 60vw, 100vw"
      className="object-cover"
    />
  </figure>
</div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <div className="flex flex-col gap-2.5 rounded-md border border-forest-line p-6">
              <div className="font-mono text-[14px] font-semibold uppercase tracking-[0.14em] text-gold">
                Sign up to speak
              </div>

              <p className="text-[17px] leading-relaxed text-parchment">
                The City’s notice for each hearing will say how to sign up.
                We’ll post the instructions here and email them to everyone on
                our list.
              </p>
            </div>

            <div className="flex flex-col gap-2.5 rounded-md border border-forest-line p-6">
              <div className="font-mono text-[14px] font-semibold uppercase tracking-[0.14em] text-gold">
                Time limit
              </div>

              <p className="text-[17px] leading-relaxed text-parchment">
                Plan for three minutes, the limit the City has used for public
                comment at Council meetings{" "}
                <a
                  href="#s8"
                  className="text-parchment underline underline-offset-4"
                >
                  (source)
                </a>
                . Check the hearing notice in case it differs.
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <h3 className="text-[20px] font-extrabold text-parchment">
              Three tips
            </h3>

            <ol className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              <li className="flex min-w-0 items-start gap-3.5">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-gold font-mono text-[15px] font-semibold text-forest">
                  1
                </span>

                <p className="text-[17px] leading-relaxed text-parchment">
                  Say your name and that you live in Rocky Mount. Council
                  members weigh residents first.
                </p>
              </li>

              <li className="flex min-w-0 items-start gap-3.5">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-gold font-mono text-[15px] font-semibold text-forest">
                  2
                </span>

                <p className="text-[17px] leading-relaxed text-parchment">
                  Pick one standard that matters to you, and ask for it to be
                  written into the agreement.
                </p>
              </li>

              <li className="flex min-w-0 items-start gap-3.5">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-gold font-mono text-[15px] font-semibold text-forest">
                  3
                </span>

                <p className="text-[17px] leading-relaxed text-parchment">
                  Bring a printed copy and hand it to the clerk, so your words
                  go in the record.
                </p>
              </li>
            </ol>
          </div>
        </div>
      </section>
    </>
  );
}