import { GraduationCap } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { SpotlightGroup } from "@/components/ui/spotlight-group";
import { education, overview } from "@/content/site";

const card = "spotlight card-surface rounded-3xl";

export function Overview() {
  return (
    <section id="overview" aria-label="Overview" className="section-y">
      <div className="container-page">
        <SpotlightGroup className="grid gap-4 lg:grid-cols-12">
          <Reveal className={`${card} flex flex-col justify-between gap-10 p-7 sm:p-9 lg:col-span-7`}>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-fg-subtle">About</p>
            <p className="max-w-[32rem] text-[22px] leading-[1.45] tracking-[-0.01em] text-pretty text-fg sm:text-[26px]">
              {overview.about}
            </p>
          </Reveal>

          <Reveal delay={0.08} className={`${card} flex flex-col justify-between gap-10 p-7 sm:p-9 lg:col-span-5`}>
            <div className="flex items-center justify-between">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-fg-subtle">Education</p>
              <GraduationCap className="size-4 text-fg-subtle" />
            </div>
            <ul className="space-y-6">
              {education.map((item) => (
                <li key={item.degree}>
                  <div className="flex items-baseline justify-between gap-4">
                    <p className="font-medium text-fg">{item.degree}</p>
                    <span className="shrink-0 font-mono text-xs text-fg-subtle">{item.period}</span>
                  </div>
                  <p className="mt-1 text-sm text-fg-muted">{item.school}</p>
                </li>
              ))}
            </ul>
          </Reveal>
        </SpotlightGroup>
      </div>
    </section>
  );
}
