
import Logo from "./Logo";

const footerLinks = [
  { label: "The Scorecard", href: "#scorecard" },
  { label: "About", href: "#about" },
  { label: "The Project", href: "#project" },
  { label: "Sources", href: "#sources" },
  { label: "Get Involved", href: "#get-involved" },
  { label: "Privacy", href: "#privacy" },
];

export default function Footer() {
  return (
    <footer className="bg-forest text-parchment">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-10 px-6 pb-10 pt-16 sm:px-8">
        <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-start">
          <div className="flex flex-col gap-5">
            <Logo light footer showDescriptor={false} />
            <p className="font-display text-[15px] font-bold uppercase tracking-[0.16em] text-gold font-stretch-108%">
              Every limit monitored.
              <br />
              Every promise enforced.
            </p>
          </div>

          <nav aria-label="Footer navigation" className="grid grid-cols-2 gap-x-14 gap-y-1">
            {footerLinks.map((link) => (
              <a key={link.href} href={link.href} className="flex min-h-11 items-center text-[16px] font-bold text-parchment no-underline hover:underline hover:underline-offset-4">
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex flex-col gap-2">
            <span className="font-mono text-[13px] font-semibold uppercase tracking-[0.14em] text-gold">Contact</span>
            <span className="text-[17px] font-bold">[CONTACT EMAIL]</span>
          </div>
        </div>

        <div className="h-px w-full bg-forest-line" />

        <p className="max-w-[60em] text-[15px] leading-[1.55] text-parchment">
          A public education and advocacy campaign by Garvey Labs, measured against the Grid-Positive standards. Funded by Carolinas Gateway Partnership.
        </p>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[15px] text-on-forest-3">
          <span>© 2026 Garvey Labs</span>
          <a href="#privacy" className="text-on-forest-3 underline-offset-[3px] hover:underline">Privacy</a>
          <a href="#sources" className="text-on-forest-3 underline-offset-[3px] hover:underline">Sources</a>
        </div>
      </div>
    </footer>
  );
}
