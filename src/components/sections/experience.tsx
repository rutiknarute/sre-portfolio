"use client";

import { ChevronDown } from "lucide-react";
import { AnimatePresence, motion, useScroll, useSpring } from "motion/react";
import { useRef, useState } from "react";
import { Reveal } from "@/components/ui/reveal";
import { RichText } from "@/components/ui/rich-text";
import { SectionHeading } from "@/components/ui/section-heading";
import { StatusDot } from "@/components/ui/status-dot";
import { experience, sections, type Role } from "@/content/site";
import { EASE_OUT } from "@/lib/motion";
import { cn } from "@/lib/utils";

function Bullet({ text }: { text: string }) {
  return (
    <li className="relative pl-5 text-[15px] leading-relaxed text-pretty text-fg-muted">
      <span aria-hidden className="absolute left-0 top-[0.72em] h-px w-2.5 bg-signal/70" />
      <RichText text={text} />
    </li>
  );
}

function RoleEntry({ role }: { role: Role }) {
  const [expanded, setExpanded] = useState(false);
  const visible = role.visibleBullets ?? role.bullets.length;
  const extra = role.bullets.slice(visible);

  return (
    <li className="relative pb-16 pl-12 last:pb-0 sm:pl-16">
      <span
        aria-hidden
        className="absolute left-0 top-0.5 flex size-[23px] items-center justify-center rounded-full border border-white/10 bg-ink-900"
      >
        <span className={cn("size-2 rounded-full", role.current ? "bg-signal" : "bg-fg-subtle/60")} />
        {role.current ? <span className="absolute inset-0 rounded-full border border-signal/60 animate-ping-soft" /> : null}
      </span>

      <Reveal>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-xs text-fg-subtle">
          <span>
            {role.start} — {role.end}
          </span>
          {role.current ? (
            <span className="flex items-center gap-1.5 text-signal">
              <StatusDot className="size-1.5" />
              running
            </span>
          ) : null}
        </div>

        <h3 className="mt-4 text-2xl font-semibold tracking-[-0.025em] text-fg sm:text-[28px]">
          {role.role}
          <span className="font-normal text-fg-subtle"> at </span>
          {role.company}
        </h3>

        <ul className="mt-5 space-y-2.5">
          {role.bullets.slice(0, visible).map((bullet) => (
            <Bullet key={bullet} text={bullet} />
          ))}
        </ul>

        {extra.length ? (
          <>
            <AnimatePresence initial={false}>
              {expanded ? (
                <motion.div
                  key="more"
                  className="overflow-hidden"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.5, ease: EASE_OUT }}
                >
                  <ul className="space-y-2.5 pt-2.5">
                    {extra.map((bullet) => (
                      <Bullet key={bullet} text={bullet} />
                    ))}
                  </ul>
                </motion.div>
              ) : null}
            </AnimatePresence>
            <button
              type="button"
              aria-expanded={expanded}
              onClick={() => setExpanded((open) => !open)}
              className="mt-4 inline-flex items-center gap-1.5 rounded-full font-mono text-xs text-signal transition-colors hover:text-signal-soft"
            >
              {expanded ? "Show less" : `Show ${extra.length} more`}
              <ChevronDown className={cn("size-3.5 transition-transform duration-300", expanded && "rotate-180")} />
            </button>
          </>
        ) : null}

        <ul className="mt-5 flex flex-wrap gap-2" aria-label={`Tools used at ${role.company}`}>
          {role.tags.map((tag) => (
            <li key={tag} className="chip">
              {tag}
            </li>
          ))}
        </ul>
      </Reveal>
    </li>
  );
}

export function Experience() {
  const listRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 75%", "end 60%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 110, damping: 28, mass: 0.4 });

  return (
    <section id="experience" aria-labelledby="experience-title" className="section-y">
      <div className="container-page grid gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-32">
            <SectionHeading
              id="experience-title"
              title={sections.experience.title}
              className="[&_h2]:text-[clamp(2.25rem,4.4vw,3.4rem)]"
            />
          </div>
        </div>

        <div className="lg:col-span-8">
          <ol ref={listRef} className="relative">
            <span aria-hidden className="absolute bottom-3 left-[11px] top-3 w-px bg-white/[0.08]" />
            <motion.span
              aria-hidden
              className="absolute bottom-3 left-[11px] top-3 w-px origin-top bg-signal"
              style={{ scaleY: progress }}
            />
            {experience.map((role) => (
              <RoleEntry key={role.slug} role={role} />
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
