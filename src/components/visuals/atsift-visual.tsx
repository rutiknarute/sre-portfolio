"use client";

import { motion, useInView } from "motion/react";
import { useRef } from "react";
import { StatusDot } from "@/components/ui/status-dot";
import { EASE_OUT } from "@/lib/motion";

/**
 * A field of career boards with a scan beam sweeping through it, and the
 * before/after throughput that made ATSift 7.33× faster.
 */
export function AtsiftVisual() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });

  return (
    <div ref={ref} className="absolute inset-0 flex flex-col p-6 sm:p-8">
      <div className="flex items-center justify-between font-mono text-[11px] text-fg-subtle">
        <span className="flex items-center gap-2">
          <StatusDot tone="signal" className="size-1.5" />
          scan · live
        </span>
        <span>41,001 boards</span>
      </div>

      <div className="relative mt-5 min-h-[150px] flex-1 overflow-hidden rounded-2xl border border-white/[0.06] bg-ink-950/60">
        <div className="dot-field absolute inset-0" />
        <div className="dot-mask absolute inset-0">
          <div className="absolute inset-y-0 left-0 w-[55%] animate-sweep bg-[linear-gradient(90deg,transparent,rgb(242_107_58/0.1)_45%,rgb(242_107_58/0.5)_88%,#ff8a5c_96%,transparent)]" />
        </div>
        <div className="absolute inset-y-0 left-0 w-[55%] animate-sweep">
          <div className="absolute inset-y-0 right-[4%] w-px bg-signal/60" />
        </div>
      </div>

      <div className="mt-5 rounded-2xl border border-white/[0.06] bg-white/[0.02] p-4">
        <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-fg-subtle">Scan throughput</p>
        <div className="mt-3 space-y-2.5">
          {[
            { label: "before", value: "1.00×", width: 1 / 7.33, tone: "bg-fg-subtle/50" },
            { label: "after", value: "7.33×", width: 1, tone: "bg-signal" },
          ].map((bar, index) => (
            <div key={bar.label} className="grid grid-cols-[48px_1fr_48px] items-center gap-3 font-mono text-[11px]">
              <span className="text-fg-subtle">{bar.label}</span>
              <div className="h-2 overflow-hidden rounded-full bg-white/[0.05]">
                <motion.div
                  className={`h-full origin-left rounded-full ${bar.tone}`}
                  style={{ width: `${bar.width * 100}%` }}
                  initial={{ scaleX: 0 }}
                  animate={inView ? { scaleX: 1 } : undefined}
                  transition={{ duration: 1.4, ease: EASE_OUT, delay: 0.3 + index * 0.25 }}
                />
              </div>
              <span className={index === 1 ? "text-right text-signal" : "text-right text-fg-muted"}>{bar.value}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
