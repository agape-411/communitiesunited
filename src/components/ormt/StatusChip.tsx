
import type { StandardStatus } from "./data";

interface StatusChipProps {
  status: StandardStatus;
  dark?: boolean;
}

export default function StatusChip({
  status,
  dark = false,
}: StatusChipProps) {
  const styles = {
    Pending: dark
      ? "border border-parchment text-parchment"
      : "border-[1.5px] border-forest bg-white text-forest",
    Met: "bg-forest text-parchment",
    "Not Met": "bg-sand text-forest",
  };

  return (
    <span
      className={`inline-flex h-8 shrink-0 items-center gap-2 whitespace-nowrap rounded-full px-3.5 font-mono text-[12px] font-semibold tracking-[0.06em] ${styles[status]}`}
      aria-label={`Status: ${status}`}
    >
      {status === "Pending" && (
        <svg
          width="12"
          height="12"
          viewBox="0 0 12 12"
          aria-hidden="true"
        >
          <circle
            cx="6"
            cy="6"
            r="4.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
          />
        </svg>
      )}

      {status === "Met" && (
        <svg
          width="14"
          height="14"
          viewBox="0 0 14 14"
          aria-hidden="true"
        >
          <path
            d="M2 7.5 L5.5 11 L12 3"
            fill="none"
            stroke="#C8963E"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )}

      {status === "Not Met" && (
        <svg
          width="14"
          height="14"
          viewBox="0 0 14 14"
          aria-hidden="true"
        >
          <path
            d="M2.5 7 H11.5"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        </svg>
      )}

      {status.toUpperCase()}
    </span>
  );
}
