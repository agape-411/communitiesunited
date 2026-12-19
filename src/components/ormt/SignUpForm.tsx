
"use client";

import { useEffect } from "react";

interface SignUpFormProps {
  id?: string;
}

declare global {
  interface Window {
    Tally?: {
      loadEmbeds: () => void;
    };
  }
}

const TALLY_SCRIPT_URL = "https://tally.so/widgets/embed.js";

export default function SignUpForm({
  id = "signup-form",
}: SignUpFormProps) {
  useEffect(() => {
    if (window.Tally) {
      window.Tally.loadEmbeds();
      return;
    }

    let script = document.querySelector<HTMLScriptElement>(
      `script[src="${TALLY_SCRIPT_URL}"]`
    );

    const handleLoad = () => {
      window.Tally?.loadEmbeds();
    };

    if (!script) {
      script = document.createElement("script");
      script.src = TALLY_SCRIPT_URL;
      script.async = true;
      document.body.appendChild(script);
    }

    script.addEventListener("load", handleLoad);

    return () => {
      script?.removeEventListener("load", handleLoad);
    };
  }, []);

  return (
    <div
      id={id}
      className="flex w-full max-w-[760px] flex-col gap-7 rounded-md border border-rule bg-white p-6 sm:p-8"
    >
      <iframe
        data-tally-src="https://tally.so/embed/1WKb0g?alignLeft=1&hideTitle=1&transparentBackground=1&dynamicHeight=1"
        loading="lazy"
        width="100%"
        height="1609"
        frameBorder="0"
        marginHeight={0}
        marginWidth={0}
        title="Stand for Rocky Mount's Terms"
        className="w-full border-0"
      />

      <p className="text-[14px] leading-relaxed text-ink-3">
        We’ll tell you when and where fairs are held. You register with the
        host yourself, and we never share your details with the developer or
        its contractors.
      </p>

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
    </div>
  );
}
