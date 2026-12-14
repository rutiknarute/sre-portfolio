import { profile } from "@/content/site";

/** A large, faded wordmark that closes the page. Decorative only. */
export function Footer() {
  return (
    <div aria-hidden className="relative overflow-hidden pt-6">
      <div className="pointer-events-none -mb-[3.2vw] select-none bg-linear-to-b from-fg/[0.13] to-fg/0 bg-clip-text text-center text-[14.6vw] leading-[0.82] font-semibold tracking-[-0.065em] whitespace-nowrap text-transparent">
        {profile.name}
      </div>
    </div>
  );
}
