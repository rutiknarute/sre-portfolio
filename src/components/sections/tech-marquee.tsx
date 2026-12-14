import { marquee } from "@/content/site";

/** An endless ticker of the stack. Two copies, shifted by exactly half, loop seamlessly. */
export function TechMarquee() {
  const items = [...marquee, ...marquee];

  return (
    <div className="relative border-y border-white/[0.06] bg-white/[0.012]">
      <p className="sr-only">Technologies I work with: {marquee.join(", ")}.</p>
      <div aria-hidden className="fade-x group overflow-hidden py-6">
        <ul className="flex w-max animate-marquee group-hover:[animation-play-state:paused]">
          {items.map((item, index) => (
            <li key={`${item}-${index}`} className="flex items-center whitespace-nowrap pr-10 text-lg font-medium tracking-tight text-fg-subtle transition-colors hover:text-fg sm:pr-12 sm:text-xl">
              <span>{item}</span>
              <span className="ml-10 size-1.5 rotate-45 bg-signal/45 sm:ml-12" />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
