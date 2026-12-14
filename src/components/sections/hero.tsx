"use client";

import { ArrowRight, ArrowUpRight } from "lucide-react";
import { motion, stagger, type Variants } from "motion/react";
import type { ReactNode } from "react";
import { Magnetic } from "@/components/ui/magnetic";
import { StatusDot } from "@/components/ui/status-dot";
import { profile } from "@/content/site";
import { EASE_OUT } from "@/lib/motion";
import { HeroBackdrop } from "./hero-backdrop";
import { StatusConsole } from "./status-console";

const sequence: Variants = {
  hidden: {},
  show: { transition: { delayChildren: stagger(0.08, { startDelay: 0.2 }) } },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 18, filter: "blur(6px)" },
  show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.9, ease: EASE_OUT } },
};

const lineUp: Variants = {
  hidden: { y: "108%" },
  show: { y: "0%", transition: { duration: 1.1, ease: EASE_OUT } },
};

function MaskLine({ children }: { children: ReactNode }) {
  return (
    <span className="-mb-[0.12em] block overflow-hidden pb-[0.12em]">
      <motion.span className="block" variants={lineUp}>
        {children}
      </motion.span>
    </span>
  );
}

export function Hero() {
  return (
    <section id="top" aria-label="Introduction" className="relative isolate overflow-hidden pb-20 pt-32 sm:pt-40 lg:pb-28 lg:pt-44">
      <HeroBackdrop />

      <div className="container-page grid grid-cols-1 items-center gap-16 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:gap-12">
        <motion.div initial="hidden" animate="show" variants={sequence}>
          <motion.div variants={fadeUp}>
            <a
              href="#contact"
              className="group inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.03] py-1.5 pl-3.5 pr-1.5 text-[13px] text-fg-muted backdrop-blur transition-colors hover:border-signal/30 hover:text-fg"
            >
              <StatusDot />
              {profile.availability}
              <span className="flex size-6 items-center justify-center rounded-full bg-white/[0.06] transition-transform duration-300 group-hover:translate-x-0.5">
                <ArrowRight className="size-3.5" />
              </span>
            </a>
          </motion.div>

          <h1 className="mt-8 text-[clamp(3.5rem,16vw,6rem)] font-semibold leading-[0.92] tracking-[-0.05em] text-fg lg:text-[clamp(4.5rem,7.4vw,7rem)]">
            <span className="sr-only">{profile.name}</span>
            <span aria-hidden className="block">
              {profile.name.split(" ").map((part) => (
                <MaskLine key={part}>{part}</MaskLine>
              ))}
            </span>
          </h1>

          <motion.p variants={fadeUp} className="mt-6 text-xl tracking-tight text-fg-muted sm:text-2xl">
            {profile.role}
          </motion.p>

          <motion.div variants={fadeUp} className="mt-10">
            <Magnetic>
              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex h-12 items-center gap-2 rounded-full bg-signal pl-6 pr-5 text-[15px] font-medium text-ink-950 transition-colors hover:bg-signal-soft"
              >
                Resume
                <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </Magnetic>
          </motion.div>
        </motion.div>

        <StatusConsole />
      </div>
    </section>
  );
}
