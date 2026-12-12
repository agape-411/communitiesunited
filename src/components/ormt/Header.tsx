
"use client";

import { useEffect, useState } from "react";
import Logo from "./Logo";

const navigation = [
  { label: "The Scorecard", href: "#scorecard", page: "scorecard" },
  { label: "The Campus", href: "#campus", page: "campus" },
  { label: "Get Involved", href: "#get-involved", page: "get-involved" },
  { label: "About", href: "#about", page: "about" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activePage, setActivePage] = useState("home");

  useEffect(() => {
    const updateActivePage = () => {
      const hash = window.location.hash.replace(/^#/, "");

      const anchorPages: Record<string, string> = {
        signup: "get-involved",
        council: "get-involved",
        email: "get-involved",
        speak: "get-involved",
        sources: "sources",
        privacy: "privacy",
      };

      const pages = [
        "home",
        "scorecard",
        "campus",
        "get-involved",
        "about",
        "sources",
        "privacy",
      ];

      // Keep older #project links compatible with the Campus page.
      const normalizedHash = hash === "project" ? "campus" : hash;

      setActivePage(
        pages.includes(normalizedHash)
          ? normalizedHash
          : anchorPages[hash] || "home"
      );

      setMenuOpen(false);
    };

    window.addEventListener("hashchange", updateActivePage);
    updateActivePage();

    return () => window.removeEventListener("hashchange", updateActivePage);
  }, []);

  const linkClass = (page: string) =>
    `inline-flex min-h-11 items-center whitespace-nowrap text-[15px] xl:text-[16px] font-bold text-forest no-underline transition-colors hover:text-gold-deep ${
      activePage === page
        ? "font-extrabold underline decoration-gold decoration-[3px] underline-offset-[8px]"
        : ""
    }`;

  return (
    <header className="sticky top-[env(safe-area-inset-top,0px)] z-50 border-b border-rule bg-parchment">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
        <div className="min-w-0 shrink-0">
          <Logo />
        </div>

        <nav
          className="hidden items-center gap-5 xl:gap-7.5 min-[1100px]:flex"
          aria-label="Main navigation"
        >
          {navigation.map((item) => (
            <a
              key={item.page}
              href={item.href}
              className={linkClass(item.page)}
              aria-current={activePage === item.page ? "page" : undefined}
            >
              {item.label}
            </a>
          ))}

          <a
            className="inline-flex min-h-11 items-center whitespace-nowrap text-[15px] xl:text-[16px] font-bold text-forest no-underline transition-colors hover:text-gold-deep"
            href="#questions"
            data-ask-open
          >
            Ask a question
          </a>

          <a
            href="/previous-cufd"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center whitespace-nowrap text-[15px] xl:text-[16px] font-bold text-forest no-underline transition-colors hover:text-gold-deep"
          >
            Previous CUFD Site
          </a>

          <a
            href="#signup"
            className="inline-flex min-h-11.5 shrink-0 items-center justify-center whitespace-nowrap rounded-sm bg-forest px-5 xl:px-6 text-[15px] xl:text-[16px] font-extrabold text-parchment no-underline transition-colors hover:bg-forest-deep"
          >
            Sign Up
          </a>
        </nav>

        <button
          type="button"
          className="inline-flex size-11 shrink-0 items-center justify-center rounded-sm bg-forest text-parchment transition-colors hover:bg-forest-deep min-[1100px]:hidden"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((current) => !current)}
        >
          {menuOpen ? (
            <svg
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M4 4L16 16M16 4L4 16"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          ) : (
            <svg
              width="20"
              height="18"
              viewBox="0 0 20 18"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M1 2H19M1 9H19M1 16H19"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
            </svg>
          )}
        </button>
      </div>

      <nav
        id="mobile-navigation"
        aria-label="Mobile navigation"
        className={`border-t border-rule px-6 pb-6 pt-1 sm:px-8 min-[1100px]:hidden ${
          menuOpen ? "flex flex-col" : "hidden"
        }`}
      >
        {navigation.map((item) => (
          <a
            key={item.page}
            href={item.href}
            onClick={() => setMenuOpen(false)}
            aria-current={activePage === item.page ? "page" : undefined}
            className={`flex min-h-13 items-center border-b border-rule-soft text-[19px] font-extrabold text-forest no-underline ${
              activePage === item.page
                ? "underline decoration-gold decoration-[3px] underline-offset-4"
                : ""
            }`}
          >
            {item.label}
          </a>
        ))}

        <a
          className="flex min-h-13 items-center border-b border-rule-soft text-[19px] font-extrabold text-forest no-underline"
          href="#questions"
          data-ask-open
        >
          Ask a question
        </a>

        <a
          href="/previous-cufd"
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => setMenuOpen(false)}
          className="flex min-h-13 items-center border-b border-rule-soft text-[19px] font-extrabold text-forest no-underline"
        >
          Previous CUFD Site
        </a>

        <a
          href="#signup"
          onClick={() => setMenuOpen(false)}
          className="mt-4 flex min-h-13 w-full items-center justify-center rounded-sm bg-forest px-6 text-[17px] font-extrabold text-parchment no-underline hover:bg-forest-deep"
        >
          Sign Up
        </a>
      </nav>
    </header>
  );
}
