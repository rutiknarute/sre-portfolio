"use client";

import { Check, FileText, LoaderCircle } from "lucide-react";
import { motion, useInView } from "motion/react";
import { useRef } from "react";
import { EASE_OUT } from "@/lib/motion";
import { cn } from "@/lib/utils";

const tiers = [
  { tier: "T4", label: "Raw fiber" },
  { tier: "T3", label: "Mill" },
  { tier: "T2", label: "Maker" },
  { tier: "T1", label: "Brand" },
];

const fields = ["Materials", "Certifications", "Suppliers", "Passport record"];

/** A four-tier supply chain feeding a Digital Product Passport that fills itself in. */
export function OrinVisual() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });

  return (
    <div ref={ref} className="absolute inset-0 flex flex-col p-6 sm:p-8">
      <p className="font-mono text-[11px] text-fg-subtle">supplier map</p>

      <div className="flex flex-1 flex-col justify-center gap-7 pt-6">
        {/* Tier chain */}
        <div className="relative">
          <div aria-hidden className="absolute left-[12.5%] right-[12.5%] top-[19px] h-px bg-white/[0.08]" />
          <div aria-hidden className="flow-line absolute left-[12.5%] right-[12.5%] top-[19px] h-px animate-flow" />
          <ol className="relative grid grid-cols-4">
            {tiers.map((node, index) => (
              <motion.li
                key={node.tier}
                className="flex flex-col items-center text-center"
                initial={{ opacity: 0, y: 10 }}
                animate={inView ? { opacity: 1, y: 0 } : undefined}
                transition={{ duration: 0.7, ease: EASE_OUT, delay: 0.15 + index * 0.12 }}
              >
                <span
                  className={cn(
                    "flex size-10 items-center justify-center rounded-xl border font-mono text-[11px]",
                    index === tiers.length - 1
                      ? "border-signal/35 bg-[#32231c] text-signal"
                      : "border-white/10 bg-ink-850 text-fg-muted",
                  )}
                >
                  {node.tier}
                </span>
                <span className="mt-2 text-xs text-fg-muted">{node.label}</span>
              </motion.li>
            ))}
          </ol>
        </div>

        {/* Passport */}
        <div className="relative overflow-hidden rounded-2xl border border-white/[0.07] bg-linear-to-b from-white/[0.04] to-white/[0.01] p-4 sm:p-5">
          <div className="flex items-center justify-between gap-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-fg-subtle">Digital Product Passport</p>
            <span className="flex shrink-0 items-center gap-1.5 rounded-md border border-white/10 bg-white/[0.03] px-2 py-1 font-mono text-[10px] text-fg-muted">
              <FileText className="size-3" />
              PDF
            </span>
          </div>

          <ul className="mt-3 divide-y divide-white/[0.06]">
            {fields.map((field, index) => {
              const last = index === fields.length - 1;
              return (
                <motion.li
                  key={field}
                  className="flex items-center gap-3 py-2.5"
                  initial={{ opacity: 0, x: -8 }}
                  animate={inView ? { opacity: 1, x: 0 } : undefined}
                  transition={{ duration: 0.6, ease: EASE_OUT, delay: 0.6 + index * 0.35 }}
                >
                  <span
                    className={cn(
                      "flex size-5 shrink-0 items-center justify-center rounded-full",
                      last ? "bg-fg/10 text-fg-muted" : "bg-signal/15 text-signal",
                    )}
                  >
                    {last ? <LoaderCircle className="size-3 animate-spin" /> : <Check className="size-3" strokeWidth={3} />}
                  </span>
                  <span className="text-sm text-fg">{field}</span>
                </motion.li>
              );
            })}
          </ul>
        </div>
      </div>
    </div>
  );
}
