import type { StandardStatus } from "./data";

interface StatusChipProps {
  status: StandardStatus;
  dark?: boolean;
}

export default function StatusChip({
  status,
  dark = false,
}: StatusChipProps) {
  const label =
    status === "Met"
      ? "YES"
      : status === "Not Met"
        ? "NOT MET"
        : "PENDING";

  const styles = {
    Met: dark
      ? "border-gold bg-gold text-forest"
      : "border-forest bg-forest text-white",
    "Not Met": dark
      ? "border-red-300 bg-red-300 text-red-950"
      : "border-red-700 bg-red-700 text-white",
    Pending: dark
      ? "border-forest-line text-on-forest-2"
      : "border-rule text-ink-3",
  };

  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center rounded-full border px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.08em] ${styles[status]}`}
      aria-label={`Status: ${label}`}
    >
      {label}
    </span>
  );
}