import Logo from "./Logo";

const footerLinks = [
  { label: "The Terms", href: "#terms" },
  { label: "About", href: "#about" },
  { label: "The Campus", href: "#campus" },
  { label: "Sources", href: "#sources" },
  { label: "Get Involved", href: "#get-involved" },
  { label: "Privacy", href: "#privacy" },
];

export default function Footer() {
  return (
    <footer className="bg-forest text-parchment">
      <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-10 px-6 py-16 pb-10 sm:px-8">
        <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-start">
          <div className="flex flex-col gap-5">
            <div className="w-fit">
              <Logo light footer />
            </div>

            <p className="font-display text-[13px] font-bold uppercase tracking-[0.16em] text-gold sm:text-[15px]">
              Every limit monitored. Every promise enforced.
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="grid grid-cols-2 gap-x-8 gap-y-1 sm:gap-x-14"
          >
            {footerLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="flex min-h-11 items-center text-[15px] font-bold text-parchment transition-colors hover:text-gold sm:text-[16px]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex flex-col gap-2">
            <p className="font-mono text-[13px] font-semibold uppercase tracking-wider text-gold">
              Contact
            </p>
            <a
              href="mailto:contact@rockymountonourterms.com"
              className="break-all text-[16px] font-bold text-parchment underline underline-offset-4 hover:text-gold"
            >
              contact@rockymountonourterms.com
            </a>
          </div>
        </div>

        <div className="h-px w-full bg-forest-line" />

        <p className="max-w-[60em] text-[14px] leading-relaxed text-parchment sm:text-[15px]">
          A public education and advocacy campaign by Garvey Labs,
          measured against the Grid-Positive standards. Initiated and funded
          by Carolinas Gateway Partnership.
        </p>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[14px] text-on-forest-3">
          <span>© 2026 Garvey Labs</span>
          <a href="#privacy" className="underline underline-offset-4">
            Privacy
          </a>
          <a href="#sources" className="underline underline-offset-4">
            Sources
          </a>
        </div>
      </div>
    </footer>
  );
}