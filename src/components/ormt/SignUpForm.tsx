
"use client";

import { useState } from "react";

interface SignUpFormProps {
  id?: string;
}

export default function SignUpForm({
  id = "signup-form",
}: SignUpFormProps) {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [zip, setZip] = useState("");
  const [ward, setWard] = useState("");
  const [role, setRole] = useState("");

  const [interests, setInterests] = useState({
    alerts: false,
    speaking: false,
    volunteering: false,
    jobfairs: false,
    bizfairs: false,
  });

  const inputClass =
    "h-[50px] w-full rounded-sm border-[1.5px] border-field-line bg-white px-3.5 text-[16px] text-forest outline-none transition focus:border-gold";

  const labelClass = "text-[15px] font-bold text-forest";

  function toggleInterest(key: keyof typeof interests) {
    setInterests((current) => ({
      ...current,
      [key]: !current[key],
    }));
  }

  return (
    <form
      id={id}
      className="flex w-full max-w-[760px] flex-col gap-7 rounded-md border border-rule bg-white p-6 sm:p-8"
      onSubmit={(event) => event.preventDefault()}
    >
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label className={labelClass} htmlFor={`${id}-first`}>
            First name <span className="font-normal">(required)</span>
          </label>
          <input
            id={`${id}-first`}
            name="first"
            type="text"
            autoComplete="given-name"
            required
            value={firstName}
            onChange={(event) => setFirstName(event.target.value)}
            className={inputClass}
          />
        </div>

        <div className="flex flex-col gap-2">
          <label className={labelClass} htmlFor={`${id}-last`}>
            Last name
          </label>
          <input
            id={`${id}-last`}
            name="last"
            type="text"
            autoComplete="family-name"
            value={lastName}
            onChange={(event) => setLastName(event.target.value)}
            className={inputClass}
          />
        </div>

        <div className="flex flex-col gap-2">
          <label className={labelClass} htmlFor={`${id}-email`}>
            Email <span className="font-normal">(required)</span>
          </label>
          <input
            id={`${id}-email`}
            name="email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className={inputClass}
          />
        </div>

        <div className="flex flex-col gap-2">
          <label className={labelClass} htmlFor={`${id}-zip`}>
            ZIP code <span className="font-normal">(required)</span>
          </label>
          <input
            id={`${id}-zip`}
            name="zip"
            type="text"
            inputMode="numeric"
            autoComplete="postal-code"
            maxLength={5}
            pattern="[0-9]{5}"
            required
            value={zip}
            onChange={(event) => setZip(event.target.value)}
            className={inputClass}
          />
        </div>

        <div className="flex flex-col gap-2">
          <label className={labelClass} htmlFor={`${id}-ward`}>
            Rocky Mount ward
          </label>
          <select
            id={`${id}-ward`}
            name="ward"
            value={ward}
            onChange={(event) => setWard(event.target.value)}
            className={inputClass}
          >
            <option value="">Choose one</option>
            <option>Ward 1</option>
            <option>Ward 2</option>
            <option>Ward 3</option>
            <option>Ward 4</option>
            <option>Ward 5</option>
            <option>Ward 6</option>
            <option>Ward 7</option>
            <option>Not sure</option>
            <option>I live outside the city</option>
          </select>
        </div>

        <div className="flex flex-col gap-2">
          <label className={labelClass} htmlFor={`${id}-role`}>
            I am a…
          </label>
          <select
            id={`${id}-role`}
            name="role"
            value={role}
            onChange={(event) => setRole(event.target.value)}
            className={inputClass}
          >
            <option value="">Choose one</option>
            <option>Resident</option>
            <option>Trades worker</option>
            <option>Business owner</option>
            <option>Parent</option>
            <option>Member of a faith community</option>
            <option>Student</option>
            <option>Organization leader</option>
            <option>Other</option>
          </select>
        </div>
      </div>

      <fieldset className="flex flex-col gap-2">
        <legend className="mb-2 text-[15px] font-bold text-forest">
          Keep me posted on
        </legend>

        {[
          {
            key: "alerts" as const,
            label: "Hearing and vote alerts",
          },
          {
            key: "speaking" as const,
            label: "Speaking at a hearing",
          },
          {
            key: "volunteering" as const,
            label: "Volunteering",
          },
          {
            key: "jobfairs" as const,
            label: "Job and training fairs",
          },
          {
            key: "bizfairs" as const,
            label: "Business and supplier fairs",
          },
        ].map((item) => (
          <label
            key={item.key}
            className="flex min-h-11 cursor-pointer items-center gap-3 text-[16px] text-forest"
          >
            <input
              type="checkbox"
              name={item.key}
              value="true"
              checked={interests[item.key]}
              onChange={() => toggleInterest(item.key)}
              className="h-[22px] w-[22px] accent-forest"
            />
            {item.label}
          </label>
        ))}
      </fieldset>

      <p className="text-[14px] leading-relaxed text-ink-3">
        We’ll tell you when and where fairs are held. You register with the
        host yourself, and we never share your details with the developer or
        its contractors.
      </p>

      <div className="flex flex-col gap-4">
        <button
          type="button"
          disabled
          title="Signup processing has not been connected yet"
          className="inline-flex min-h-[54px] w-full cursor-not-allowed items-center justify-center self-start rounded-sm bg-forest px-10 text-[17px] font-extrabold text-parchment opacity-70 sm:w-auto"
        >
          Sign Up
        </button>

        <p className="text-[14px] leading-relaxed text-ink-3">
          By signing up, you agree to receive emails from On Rocky
          Mount’s Terms, a Garvey Labs campaign. Unsubscribe at any
          time. See our{" "}
          <a
            href="#privacy"
            className="font-bold text-forest underline underline-offset-4"
          >
            Privacy page
          </a>
          .
        </p>

        <p className="font-mono text-[11px] text-ink-3">
          Signup processing will be connected in a later implementation
          stage.
        </p>
      </div>
    </form>
  );
}