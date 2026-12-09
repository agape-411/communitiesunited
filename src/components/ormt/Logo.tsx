
interface LogoProps {
  light?: boolean;
  footer?: boolean;
  showDescriptor?: boolean;
  className?: string;
}

export default function Logo({
  light = false,
  footer = false,
  showDescriptor = true,
  className = "",
}: LogoProps) {
  const barColor = light ? "#F5F0E8" : "#1B3A2D";
  const textColor = light ? "text-parchment" : "text-forest";

  return (
    <a href="#home" aria-label="On Rocky Mount’s Terms, home" className={`inline-flex min-h-11 items-center gap-[14px] no-underline ${textColor} ${className}`}>
      <svg width={footer ? 60 : 60} height={footer ? 60 : 60} viewBox="0 0 100 100" aria-hidden="true" className="shrink-0 max-[600px]:w-[46px] max-[600px]:h-[46px]">
        <rect x="8" y="58" width="12" height="30" rx="2" fill={barColor} />
        <rect x="25" y="49" width="12" height="39" rx="2" fill={barColor} />
        <rect x="42" y="40" width="12" height="48" rx="2" fill={barColor} />
        <rect x="59" y="31" width="12" height="57" rx="2" fill={barColor} />
        <rect x="76" y="22" width="12" height="66" rx="2" fill={barColor} />
        <rect x="4" y="91" width="88" height="5" rx="1" fill="#C8963E" />
        <path d="M74 11 L80 17 L92 3" fill="none" stroke="#C8963E" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>

      <span className="flex min-w-0 flex-col">
        <span className={`whitespace-nowrap font-display text-[15px] font-bold leading-none tracking-[0.01em] [font-stretch:108%] ${footer ? "text-[16px]" : ""}`}>
          ON ROCKY MOUNT’S
        </span>
        <span className={`font-display font-black leading-[0.9] [font-stretch:125%] ${footer ? "text-[42px]" : "text-[38px] max-[600px]:text-[32px]"}`}>
          TERMS
        </span>
        {showDescriptor && (
          <span className={`mt-1.5 font-mono text-[11px] font-semibold tracking-[0.14em] max-[600px]:hidden ${light ? "text-gold" : "text-gold-deep"}`}>
            A GRID-POSITIVE PUBLIC SCORECARD
          </span>
        )}
      </span>
    </a>
  );
}
