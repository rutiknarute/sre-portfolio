"use client";

import { motion, useMotionValueEvent, useScroll } from "motion/react";
import { useState } from "react";
import { navIds, navItems } from "@/content/site";
import { useActiveSection } from "@/hooks/use-active-section";
import { EASE_OUT } from "@/lib/motion";
import { cn } from "@/lib/utils";

/** A floating pill of section links, centred at the top. The highlight slides to the active section. */
export function Navbar() {
  const active = useActiveSection(navIds);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => setScrolled(latest > 32));

  return (
    <motion.header
      initial={{ y: -28, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.9, ease: EASE_OUT, delay: 0.1 }}
      className="fixed inset-x-0 top-0 z-50 flex justify-center px-3 pt-3 sm:pt-4"
    >
      <nav
        aria-label="Primary"
        className={cn(
          "rounded-full border p-1 backdrop-blur-xl transition-[background-color,border-color,box-shadow] duration-500",
          scrolled
            ? "border-white/10 bg-ink-900/75 shadow-[0_12px_40px_-12px_rgba(0,0,0,0.7),inset_0_1px_0_0_rgba(255,255,255,0.05)]"
            : "border-white/[0.07] bg-ink-900/40 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.04)]",
        )}
      >
        <ul className="flex items-center gap-0.5">
          {navItems.map((item) => {
            const isActive = active === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  aria-current={isActive ? "location" : undefined}
                  className={cn(
                    "relative isolate block rounded-full px-2 py-2 text-[12.5px] transition-colors min-[380px]:px-2.5 sm:px-4 sm:text-[13px]",
                    isActive ? "text-fg" : "text-fg-muted hover:text-fg",
                  )}
                >
                  {isActive ? (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-0 -z-10 rounded-full bg-white/[0.08] ring-1 ring-white/10"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  ) : null}
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </motion.header>
  );
}
