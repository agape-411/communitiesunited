
interface StandardIconProps {
  index: number;
  className?: string;
}

export default function StandardIcon({
  index,
  className = "",
}: StandardIconProps) {
  const common = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 5,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  return (
    <svg
      viewBox="0 0 56 56"
      className={className}
      fill="none"
      aria-hidden="true"
    >
      {index === 0 && (
        <g {...common}>
          <path d="M41 15 C38 9 18 8 16 17 C14 27 42 26 41 38 C40 48 17 47 14 40" />
          <path d="M28 4 L28 52" />
        </g>
      )}

      {index === 1 && (
        <>
          <circle
            cx="28"
            cy="28"
            r="25"
            stroke="currentColor"
            strokeWidth="5"
          />
          <path
            d="M31 9 L17 31 L27 31 L24 47 L39 24 L29 24 Z"
            fill="currentColor"
          />
        </>
      )}

      {index === 2 && (
        <g {...common}>
          <path d="M12 38 C12 22 19 13 28 13 C37 13 44 22 44 38" />
          <path d="M5 40 L51 40" />
          <path d="M28 13 L28 27" />
        </g>
      )}

      {index === 3 && (
        <>
          <g {...common}>
            <path d="M6 40 A22 22 0 0 1 50 40" strokeWidth="5" />
            <path d="M28 40 L40 22" strokeWidth="5" />
            <path d="M2 49 L54 49" strokeWidth="3" />
          </g>
          <circle cx="28" cy="40" r="4.5" fill="currentColor" />
        </>
      )}

      {index === 4 && (
        <g {...common}>
          <path d="M6 10 L50 10 L50 36 L24 36 L13 47 L13 36 L6 36 Z" />
          <path d="M15 20 L41 20" />
          <path d="M15 27 L33 27" />
        </g>
      )}

      {index === 5 && (
        <g {...common}>
          <path d="M28 5 C23 14 12 25 12 34 C12 43 19 50 28 50 C37 50 44 43 44 34 C44 25 33 14 28 5 Z" />
          <path d="M20 35 C20 40 23 43 28 44" />
        </g>
      )}
    </svg>
  );
}
