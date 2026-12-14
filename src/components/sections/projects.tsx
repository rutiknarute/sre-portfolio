"use client";

import { ArrowUpRight, Check } from "lucide-react";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef, type RefObject } from "react";
import { GitHubIcon } from "@/components/ui/icons";
import { SectionHeading } from "@/components/ui/section-heading";
import { AtsiftVisual } from "@/components/visuals/atsift-visual";
import { OrinVisual } from "@/components/visuals/orin-visual";
import { projects, sections, type Project } from "@/content/site";
import { useMediaQuery } from "@/hooks/use-media-query";
import { EASE_OUT, VIEWPORT_ONCE } from "@/lib/motion";

const visuals = { atsift: AtsiftVisual, orin: OrinVisual };

/** Matches the `lg` + `tall` variants: wide and tall enough for cards to stick and stack. */
const STACK_QUERY = "(min-width: 1024px) and (min-height: 760px)";

type CardProps = {
  project: Project;
  index: number;
  /** The card that slides over this one, if any. */
  nextRef: RefObject<HTMLDivElement | null> | null;
  selfRef: RefObject<HTMLDivElement | null>;
  stacking: boolean;
};

function ProjectCard({ project, index, nextRef, selfRef, stacking }: CardProps) {
  // As the next card rises over this one, shrink and dim this one slightly.
  const { scrollYProgress } = useScroll({ target: nextRef ?? selfRef, offset: ["start end", "start start"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.94]);
  const dim = useTransform(scrollYProgress, [0, 1], [0, 0.55]);
  const covered = stacking && nextRef !== null;
  const Visual = visuals[project.id];

  return (
    <div
      ref={selfRef}
      className="lg:tall:sticky"
      style={{ top: `calc(7rem + ${index * 28}px)` }}
    >
      <motion.article
        initial={{ opacity: 0, y: 48 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={VIEWPORT_ONCE}
        transition={{ duration: 1, ease: EASE_OUT }}
        style={covered ? { scale } : undefined}
        className="card-surface relative grid origin-top overflow-hidden rounded-[28px] lg:min-h-[540px] lg:grid-cols-[1.05fr_1fr]"
        aria-labelledby={`project-${project.id}`}
      >
        <div className="flex flex-col p-7 sm:p-10">
          <p className="font-mono text-xs text-fg-subtle">{project.kicker}</p>
          <h3 id={`project-${project.id}`} className="mt-5 text-4xl font-semibold tracking-[-0.04em] text-fg sm:text-5xl">
            {project.name}
          </h3>
          <p className="mt-4 max-w-[30rem] text-[16px] leading-relaxed text-pretty text-fg-muted sm:text-[17px]">{project.description}</p>

          <dl className="mt-7 grid grid-cols-3 gap-3 border-y border-white/[0.06] py-5">
            {project.metrics.map((metric) => (
              <div key={metric.label} className="min-w-0">
                <dt className="sr-only">{metric.label}</dt>
                <dd className="truncate text-xl font-semibold tracking-tight text-fg sm:text-2xl">{metric.value}</dd>
                <dd className="mt-1 text-xs text-fg-subtle">{metric.label}</dd>
              </div>
            ))}
          </dl>

          <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.2em] text-fg-subtle">{project.habitsLabel}</p>
          <ul className="mt-3 space-y-2">
            {project.habits.map((habit) => (
              <li key={habit} className="flex items-center gap-2 text-sm text-fg-muted">
                <Check className="size-3.5 shrink-0 text-signal" strokeWidth={2.5} />
                {habit}
              </li>
            ))}
          </ul>

          <div className="mt-auto flex flex-wrap items-center gap-3 pt-8">
            <a
              href={project.links.live}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex h-11 items-center gap-2 rounded-full bg-fg px-5 text-sm font-medium text-ink-950 transition-colors hover:bg-white"
            >
              Live site
              <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
            <a
              href={project.links.source}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-full border border-white/12 px-5 text-sm font-medium text-fg transition-colors hover:border-white/25 hover:bg-white/[0.04]"
            >
              <GitHubIcon className="size-4" />
              Source
            </a>
          </div>
        </div>

        <div className="relative min-h-[380px] border-t border-white/[0.06] bg-ink-950/40 lg:min-h-0 lg:border-l lg:border-t-0">
          <Visual />
        </div>

        {covered ? (
          <motion.div aria-hidden style={{ opacity: dim }} className="pointer-events-none absolute inset-0 rounded-[inherit] bg-ink-950" />
        ) : null}
      </motion.article>
    </div>
  );
}

export function Projects() {
  const stacking = useMediaQuery(STACK_QUERY);
  const atsiftRef = useRef<HTMLDivElement>(null);
  const orinRef = useRef<HTMLDivElement>(null);
  const refs = [atsiftRef, orinRef];

  return (
    <section id="projects" aria-labelledby="projects-title" className="section-y">
      <div className="container-page">
        <SectionHeading id="projects-title" title={sections.projects.title} />

        {/* Flex gap, not margins: the last card carries no margin, so Contact keeps the usual section spacing. */}
        <div className="mt-14 flex flex-col gap-6 lg:tall:gap-10">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              selfRef={refs[index]}
              nextRef={index < projects.length - 1 ? refs[index + 1] : null}
              stacking={stacking}
            />
          ))}
          {/* Scroll room so the last card can settle onto the stack before the section ends. */}
          <div aria-hidden className="hidden lg:tall:block lg:tall:h-[12vh]" />
        </div>
      </div>
    </section>
  );
}
