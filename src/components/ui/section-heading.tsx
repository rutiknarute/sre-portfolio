import { cn } from "@/lib/utils";
import { SplitHeading } from "./split-heading";

type SectionHeadingProps = { id: string; title: string; className?: string };

/** A section's title: one big white line, nothing else. */
export function SectionHeading({ id, title, className }: SectionHeadingProps) {
  return (
    <div className={cn("max-w-3xl", className)}>
      <SplitHeading
        id={id}
        text={title}
        className="text-[clamp(2.25rem,5.2vw,4.25rem)] font-semibold leading-[1.02] tracking-[-0.045em] text-balance text-fg"
      />
    </div>
  );
}
