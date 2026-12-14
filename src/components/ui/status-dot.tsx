import { cn } from "@/lib/utils";

type StatusDotProps = { tone?: "signal" | "amber" | "muted"; pulse?: boolean; className?: string };

const tones = {
  signal: "bg-signal",
  amber: "bg-amber",
  muted: "bg-fg-subtle/60",
};

/** A small status light, optionally with an expanding ring. */
export function StatusDot({ tone = "signal", pulse = true, className }: StatusDotProps) {
  return (
    <span aria-hidden className={cn("relative inline-flex size-2 shrink-0", className)}>
      {pulse ? <span className={cn("absolute inset-0 rounded-full animate-ping-soft", tones[tone])} /> : null}
      <span className={cn("relative inline-flex size-full rounded-full", tones[tone])} />
    </span>
  );
}
