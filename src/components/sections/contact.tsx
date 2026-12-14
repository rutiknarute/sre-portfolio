"use client";

import { ArrowUpRight, Check, Copy, FileText, Mail } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState, type ComponentType } from "react";
import { useCommandMenu } from "@/components/command/command-menu";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { contact, profile, sections } from "@/content/site";
import { cn, copyText } from "@/lib/utils";

type ContactLink = { label: string; href: string; icon: ComponentType<{ className?: string }> };

const links: ContactLink[] = [
  { label: "LinkedIn", href: profile.links.linkedin, icon: LinkedInIcon },
  { label: "GitHub", href: profile.links.github, icon: GitHubIcon },
  { label: "Resume", href: profile.resumeUrl, icon: FileText },
];

export function Contact() {
  const { notify } = useCommandMenu();
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const id = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(id);
  }, [copied]);

  async function onCopy() {
    if (await copyText(profile.email)) {
      setCopied(true);
      notify("Email copied to clipboard");
    }
  }

  return (
    <section id="contact" aria-labelledby="contact-title" className="section-y relative isolate overflow-hidden">
      <div className="container-page flex flex-col items-center text-center">
        <SectionHeading id="contact-title" title={sections.contact.title} />

        <Reveal delay={0.08} className="mt-6">
          <p className="mx-auto max-w-md text-lg leading-relaxed text-pretty text-fg-muted">{contact.body}</p>
        </Reveal>

        <Reveal delay={0.16} className="mt-10 w-full max-w-2xl">
          <div className="group relative flex items-center gap-2 rounded-full border border-white/10 bg-ink-900/70 p-2 pl-3 shadow-[0_30px_80px_-40px_rgba(0,0,0,0.8)] backdrop-blur transition-colors hover:border-signal/30 sm:pl-4">
            <span className="hidden size-10 shrink-0 items-center justify-center rounded-full bg-signal/10 text-signal sm:flex">
              <Mail className="size-[18px]" />
            </span>
            <a
              href={`mailto:${profile.email}`}
              className="min-w-0 flex-1 truncate px-2 text-left text-[17px] font-medium tracking-tight text-fg transition-colors hover:text-signal-soft sm:text-2xl"
            >
              {profile.email}
            </a>
            <button
              type="button"
              onClick={onCopy}
              aria-label="Copy email address"
              className={cn(
                "relative inline-flex h-11 shrink-0 items-center gap-2 overflow-hidden rounded-full px-4 text-sm font-medium transition-colors sm:h-12 sm:px-5",
                copied ? "bg-signal text-ink-950" : "bg-fg text-ink-950 hover:bg-white",
              )}
            >
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.span
                  key={copied ? "copied" : "copy"}
                  className="flex items-center gap-2"
                  initial={{ y: 14, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -14, opacity: 0 }}
                  transition={{ duration: 0.25 }}
                >
                  {copied ? <Check className="size-4" strokeWidth={2.5} /> : <Copy className="size-4" />}
                  {copied ? "Copied" : "Copy"}
                </motion.span>
              </AnimatePresence>
            </button>
          </div>
        </Reveal>

        <Reveal delay={0.24} className="mt-4 grid w-full max-w-2xl grid-cols-1 gap-3 sm:grid-cols-3">
          {links.map((link) => {
            const Icon = link.icon;
            return (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center gap-3 rounded-2xl border border-white/[0.07] bg-white/[0.02] px-4 py-3.5 text-left transition-colors hover:border-white/15 hover:bg-white/[0.04]"
              >
                <Icon className="size-[18px] shrink-0 text-fg-muted transition-colors group-hover:text-fg" />
                <span className="flex-1 text-sm font-medium text-fg">{link.label}</span>
                <ArrowUpRight className="size-4 shrink-0 text-fg-subtle transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-fg" />
              </a>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
