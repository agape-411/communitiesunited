
"use client";

import { useState } from "react";
import SignUpForm from "../SignUpForm";
import { councilMembers, councilPageUrl, emailTemplate, hearingTips } from "../data";

export default function GetInvolvedPage() {
  const [copyStatus, setCopyStatus] = useState("");
  const mailtoHref = `mailto:?subject=${encodeURIComponent(emailTemplate.subject)}&body=${encodeURIComponent(emailTemplate.body)}`;

  async function copyMessage() {
    const message = `Subject: ${emailTemplate.subject}\n\n${emailTemplate.body}`;
    try {
      await navigator.clipboard.writeText(message);
      setCopyStatus("Copied.");
    } catch {
      setCopyStatus("Copy unavailable. Please select and copy the message manually.");
    }
  }

  return (
    <>
      {/* Page introduction */}
      <section className="py-[72px] pb-10">
        <div className="mx-auto flex w-full max-w-[1180px] flex-col gap-5 px-6 sm:px-8">
          <p className="font-mono text-[14px] font-semibold uppercase tracking-[0.14em] text-gold-deep">Get Involved</p>
          <h1 className="max-w-[850px] font-display text-[clamp(38px,4.5vw,60px)] font-black leading-[0.98] tracking-[-0.005em] text-forest [font-stretch:112%]">
  Be heard before the vote.
</h1>
          <nav aria-label="On this page" className="flex flex-wrap gap-2.5 pt-2">
            {[
              { label: "1 · Sign up", href: "#signup" },
              { label: "2 · Contact your council member", href: "#council" },
              { label: "3 · Send an email", href: "#email" },
              { label: "4 · Speak at a hearing", href: "#speak" },
            ].map((item) => (
              <a key={item.href} href={item.href} className="inline-flex min-h-11 items-center rounded-full border-[1.5px] border-forest px-4 text-[16px] font-bold text-forest no-underline transition-colors hover:bg-forest hover:text-parchment">{item.label}</a>
            ))}
          </nav>
        </div>
      </section>

      {/* Signup */}
      <section id="signup" className="scroll-mt-28 py-10 pb-20">
        <div className="mx-auto flex w-full max-w-[1180px] flex-col gap-8 px-6 sm:px-8 lg:flex-row lg:gap-12">
          <div className="flex min-w-0 flex-1 flex-col gap-4">
            <h2 className="font-display text-[clamp(28px,3.2vw,42px)] font-black leading-[1.05] text-forest [font-stretch:110%]">Sign up for updates</h2>
            <p className="text-[18px] leading-[1.55] text-ink-2">We’ll tell you when an application is filed, when hearings are scheduled and when the scorecard changes. Tick “Speaking at a hearing” and we’ll help you prepare.</p>
          </div>
          <div className="min-w-0 flex-[1.5]">
            <SignUpForm id="get-involved-signup-form" />
          </div>
        </div>
      </section>

      {/* Council */}
      <section id="council" className="scroll-mt-28 border-y border-rule bg-white py-20">
        <div className="mx-auto flex w-full max-w-[1180px] flex-col gap-8 px-6 sm:px-8">
          <div className="flex max-w-[760px] flex-col gap-3">
            <h2 className="font-display text-[clamp(28px,3.2vw,42px)] font-black leading-[1.05] text-forest [font-stretch:110%]">Contact your council member</h2>
            <p className="text-[18px] leading-[1.55] text-ink-2">The Mayor and seven council members make the final decision. Each council member represents one ward. Contact details are on the City’s website.</p>
          </div>
          <ul className="grid list-none grid-cols-1 gap-3 p-0 sm:grid-cols-2 lg:grid-cols-4">
            {councilMembers.map((member) => (
              <li key={member.seat} className="flex min-w-0 flex-col gap-2 rounded-md border border-rule bg-parchment p-5">
                <span className="font-mono text-[13px] font-semibold uppercase tracking-[0.1em] text-gold-deep">{member.seat}</span>
                <span className="font-display text-[19px] font-extrabold leading-snug text-forest">{member.name}</span>
                <a href={councilPageUrl} target="_blank" rel="noopener noreferrer" className="mt-auto inline-flex min-h-11 items-center text-[16px] font-bold text-forest underline underline-offset-4 hover:text-gold-deep">
                  Contact page
                  <span className="sr-only"> for {member.name} (opens the City’s website)</span>
                </a>
              </li>
            ))}
          </ul>
          <p className="text-[16px] leading-relaxed text-ink-2">Not sure which ward you live in? The City Clerk’s office can tell you, or check the{" "}
            <a href={councilPageUrl} target="_blank" rel="noopener noreferrer" className="font-bold text-forest underline underline-offset-4">City’s council page</a>.
          </p>
        </div>
      </section>

      {/* Email */}
      <section id="email" className="scroll-mt-28 py-20">
        <div className="mx-auto flex w-full max-w-[1180px] flex-col gap-8 px-6 sm:px-8 lg:flex-row lg:gap-12">
          <div className="flex min-w-0 flex-1 flex-col gap-4">
            <h2 className="font-display text-[clamp(28px,3.2vw,42px)] font-black leading-[1.05] text-forest [font-stretch:110%]">Send a short email</h2>
            <p className="text-[18px] leading-[1.55] text-ink-2">The button opens this message in your own email app. It’s sent from your own address, not ours, and you can change any of it before you send it.</p>
            <p className="text-[16px] leading-relaxed text-ink-3">If the button doesn’t open your email app, copy the message and paste it into a new email. Add your council member’s address from their contact page.</p>
          </div>
          <div className="min-w-0 flex-1 overflow-hidden rounded-md border border-rule bg-white">
            <div className="flex flex-col gap-1 bg-sand px-5 py-4 sm:px-6">
              <span className="font-mono text-[12px] font-semibold tracking-[0.1em] text-ink-3">SUBJECT</span>
              <p className="text-[17px] font-bold text-forest">{emailTemplate.subject}</p>
            </div>
            <div className="flex flex-col gap-6 p-5 sm:p-6">
              <p className="text-[18px] leading-[1.55] text-ink-2">{emailTemplate.body}</p>
              <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                <a href={mailtoHref} className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-sm bg-forest px-5 text-[17px] font-extrabold text-parchment no-underline transition-colors hover:bg-forest-deep">
                  <svg width="20" height="16" viewBox="0 0 20 16" fill="none" aria-hidden="true">
                    <rect x="1" y="1" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.8" />
                    <path d="M1.5 2L10 9L18.5 2" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
                  </svg>
                  Open in my email app
                </a>
                <button type="button" onClick={copyMessage} className="inline-flex min-h-[50px] items-center justify-center rounded-sm border-2 border-forest px-5 text-[17px] font-extrabold text-forest transition-colors hover:bg-forest hover:text-parchment">Copy the message</button>
                <span role="status" aria-live="polite" className="text-[13px] text-ink-3 sm:basis-full">{copyStatus}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Hearing guidance */}
      <section id="speak" className="scroll-mt-28 bg-forest py-20 pb-24 text-parchment">
        <div className="mx-auto flex w-full max-w-[1180px] flex-col gap-9 px-6 sm:px-8">
          <div className="flex max-w-[760px] flex-col gap-3">
            <p className="font-mono text-[14px] font-semibold uppercase tracking-[0.14em] text-gold">How to speak at a hearing</p>
            <h2 className="font-display text-[clamp(28px,3.2vw,42px)] font-black leading-[1.05] text-parchment [font-stretch:110%]">A few minutes at the microphone can move a vote.</h2>
          </div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="flex flex-col gap-3 rounded-md border border-forest-line p-6">
              <p className="font-mono text-[14px] font-semibold uppercase tracking-[0.12em] text-gold">Sign up to speak</p>
              <p className="text-[17px] leading-relaxed text-parchment">[HOW TO SIGN UP: online, by phone or at the meeting — confirm with the City Clerk]</p>
            </div>
            <div className="flex flex-col gap-3 rounded-md border border-forest-line p-6">
              <p className="font-mono text-[14px] font-semibold uppercase tracking-[0.12em] text-gold">Time limit</p>
              <p className="text-[17px] leading-relaxed text-parchment">Each speaker gets [TIME LIMIT]. The chair keeps time, so plan to finish early.</p>
            </div>
          </div>
          <div className="flex flex-col gap-4">
            <h3 className="font-display text-[22px] font-extrabold text-parchment [font-stretch:108%]">Three tips</h3>
            <ol className="grid list-none grid-cols-1 gap-5 p-0 md:grid-cols-3">
              {hearingTips.map((tip, index) => (
                <li key={tip} className="flex items-start gap-3.5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gold font-mono text-[15px] font-semibold text-forest">{index + 1}</span>
                  <p className="text-[17px] leading-relaxed text-parchment">{tip}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>
    </>
  );
}
