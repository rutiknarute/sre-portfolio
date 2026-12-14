"use client";

import { useLenis } from "lenis/react";
import {
  ArrowUp,
  ArrowUpRight,
  Briefcase,
  Check,
  Copy,
  CornerDownLeft,
  FileText,
  FolderGit2,
  Mail,
  Search,
  Send,
  User,
  type LucideIcon,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ComponentType,
  type KeyboardEvent as ReactKeyboardEvent,
  type ReactNode,
} from "react";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/icons";
import { profile, projects } from "@/content/site";
import { EASE_OUT } from "@/lib/motion";
import { cn, copyText } from "@/lib/utils";

type CommandMenuContextValue = {
  open: boolean;
  openMenu: () => void;
  closeMenu: () => void;
  notify: (message: string) => void;
};

const CommandMenuContext = createContext<CommandMenuContextValue | null>(null);

export function useCommandMenu() {
  const context = useContext(CommandMenuContext);
  if (!context) throw new Error("useCommandMenu must be used inside <CommandMenuProvider>");
  return context;
}

/** Scrolls to a section through Lenis when it's running, natively otherwise. */
export function useScrollToSection() {
  const lenis = useLenis();
  return useCallback(
    (id: string) => {
      const target = id === "top" ? 0 : `#${id}`;
      if (lenis) {
        lenis.start();
        lenis.scrollTo(target, { duration: 1.4, force: true });
        return;
      }
      if (id === "top") window.scrollTo({ top: 0, behavior: "smooth" });
      else document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    },
    [lenis],
  );
}

type Toast = { id: number; message: string };

export function CommandMenuProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [toast, setToast] = useState<Toast | null>(null);
  const lastFocused = useRef<HTMLElement | null>(null);
  const toastCount = useRef(0);
  const lenis = useLenis();

  const openMenu = useCallback(() => {
    lastFocused.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setOpen(true);
  }, []);
  const closeMenu = useCallback(() => setOpen(false), []);

  const notify = useCallback((message: string) => {
    toastCount.current += 1;
    setToast({ id: toastCount.current, message });
  }, []);

  // ⌘K / Ctrl+K toggles the palette from anywhere.
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        if (open) closeMenu();
        else openMenu();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, openMenu, closeMenu]);

  // Freeze page scroll while the palette is open.
  useEffect(() => {
    if (!lenis) return;
    if (open) lenis.stop();
    else lenis.start();
  }, [open, lenis]);

  useEffect(() => {
    if (!toast) return;
    const id = window.setTimeout(() => setToast(null), 2400);
    return () => window.clearTimeout(id);
  }, [toast]);

  const value = useMemo(() => ({ open, openMenu, closeMenu, notify }), [open, openMenu, closeMenu, notify]);

  return (
    <CommandMenuContext.Provider value={value}>
      {children}
      <AnimatePresence onExitComplete={() => lastFocused.current?.focus({ preventScroll: true })}>
        {open ? <CommandPalette key="palette" onClose={closeMenu} notify={notify} /> : null}
      </AnimatePresence>
      <div aria-live="polite" role="status" className="pointer-events-none fixed inset-x-0 bottom-6 z-[80] flex justify-center px-4">
        <AnimatePresence>
          {toast ? (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: 16, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.98 }}
              transition={{ duration: 0.35, ease: EASE_OUT }}
              className="flex items-center gap-2.5 rounded-full border border-white/10 bg-ink-800/90 px-4 py-2.5 text-sm text-fg shadow-2xl shadow-black/60 backdrop-blur-xl"
            >
              <span className="flex size-5 items-center justify-center rounded-full bg-signal/15 text-signal">
                <Check className="size-3.5" strokeWidth={2.5} />
              </span>
              {toast.message}
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </CommandMenuContext.Provider>
  );
}

type CommandItem = {
  id: string;
  group: "Navigate" | "Actions" | "Elsewhere";
  label: string;
  hint?: string;
  keywords?: string;
  icon: LucideIcon | ComponentType<{ className?: string }>;
  perform: () => void;
};

function CommandPalette({ onClose, notify }: { onClose: () => void; notify: (message: string) => void }) {
  const scrollToSection = useScrollToSection();
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);

  const items = useMemo<CommandItem[]>(() => {
    const go = (id: string) => () => {
      onClose();
      scrollToSection(id);
    };
    const open = (url: string) => () => {
      onClose();
      window.open(url, "_blank", "noopener,noreferrer");
    };

    return [
      { id: "nav-top", group: "Navigate", label: "Home", hint: "Top of page", icon: ArrowUp, perform: go("top") },
      { id: "nav-overview", group: "Navigate", label: "Overview", keywords: "about education", icon: User, perform: go("overview") },
      { id: "nav-experience", group: "Navigate", label: "Experience", keywords: "work zyter jobs", icon: Briefcase, perform: go("experience") },
      { id: "nav-projects", group: "Navigate", label: "Projects", keywords: "atsift orin", icon: FolderGit2, perform: go("projects") },
      { id: "nav-contact", group: "Navigate", label: "Contact", keywords: "hire email", icon: Send, perform: go("contact") },
      {
        id: "copy-email",
        group: "Actions",
        label: "Copy email address",
        hint: profile.email,
        keywords: "mail contact",
        icon: Copy,
        perform: () => {
          onClose();
          void copyText(profile.email).then((ok) => ok && notify("Email copied to clipboard"));
        },
      },
      {
        id: "send-email",
        group: "Actions",
        label: "Send an email",
        keywords: "mail contact",
        icon: Mail,
        perform: () => {
          onClose();
          window.location.href = `mailto:${profile.email}`;
        },
      },
      { id: "resume", group: "Actions", label: "Open resume", hint: "PDF", keywords: "cv download", icon: FileText, perform: open(profile.resumeUrl) },
      { id: "github", group: "Elsewhere", label: "GitHub", hint: "@rutiknarute", keywords: "code source", icon: GitHubIcon, perform: open(profile.links.github) },
      { id: "linkedin", group: "Elsewhere", label: "LinkedIn", hint: "in/rutiknarute", keywords: "social", icon: LinkedInIcon, perform: open(profile.links.linkedin) },
      ...projects.map<CommandItem>((project) => ({
        id: `live-${project.id}`,
        group: "Elsewhere",
        label: `${project.name} — live site`,
        hint: new URL(project.links.live).host,
        keywords: project.kicker,
        icon: ArrowUpRight,
        perform: open(project.links.live),
      })),
    ];
  }, [onClose, notify, scrollToSection]);

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return items;
    return items.filter((item) =>
      `${item.label} ${item.hint ?? ""} ${item.keywords ?? ""} ${item.group}`.toLowerCase().includes(needle),
    );
  }, [items, query]);

  const active = filtered[Math.min(activeIndex, filtered.length - 1)];

  // Keep the highlighted option visible while arrowing through a long list.
  useEffect(() => {
    if (active) document.getElementById(`cmd-${active.id}`)?.scrollIntoView({ block: "nearest" });
  }, [active]);

  function onKeyDown(event: ReactKeyboardEvent<HTMLInputElement>) {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      if (!filtered.length) return;
      const step = event.key === "ArrowDown" ? 1 : -1;
      setActiveIndex((current) => (Math.min(current, filtered.length - 1) + step + filtered.length) % filtered.length);
    } else if (event.key === "Enter") {
      event.preventDefault();
      active?.perform();
    } else if (event.key === "Escape") {
      event.preventDefault();
      onClose();
    } else if (event.key === "Tab") {
      event.preventDefault();
    }
  }

  const groups = ["Navigate", "Actions", "Elsewhere"] as const;

  return (
    <motion.div
      className="fixed inset-0 z-[70] flex items-start justify-center px-4 pt-[12vh]"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
    >
      <button
        type="button"
        aria-label="Close command menu"
        tabIndex={-1}
        className="absolute inset-0 cursor-default bg-ink-950/70 backdrop-blur-sm"
        onClick={onClose}
      />
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label="Command menu"
        className="relative w-full max-w-[580px] overflow-hidden rounded-2xl border border-white/10 bg-ink-900/95 shadow-[0_40px_120px_-20px_rgba(0,0,0,0.85)] backdrop-blur-xl"
        initial={{ opacity: 0, y: -12, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -8, scale: 0.98 }}
        transition={{ duration: 0.28, ease: EASE_OUT }}
      >
        <div className="flex items-center gap-3 border-b border-white/[0.07] px-4">
          <Search className="size-4 shrink-0 text-fg-subtle" />
          <input
            autoFocus
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setActiveIndex(0);
            }}
            onKeyDown={onKeyDown}
            placeholder="Jump to a section, copy my email, open a link…"
            role="combobox"
            aria-expanded="true"
            aria-controls="cmd-list"
            aria-autocomplete="list"
            aria-activedescendant={active ? `cmd-${active.id}` : undefined}
            className="h-14 w-full bg-transparent text-[15px] text-fg placeholder:text-fg-subtle focus:outline-none"
          />
          <kbd className="hidden rounded-md border border-white/10 px-1.5 py-0.5 font-mono text-[10px] text-fg-subtle sm:block">ESC</kbd>
        </div>

        <div id="cmd-list" role="listbox" aria-label="Commands" data-lenis-prevent className="max-h-[min(420px,60vh)] overflow-y-auto overscroll-contain p-2">
          {filtered.length === 0 ? (
            <p className="px-3 py-10 text-center text-sm text-fg-subtle">No results for “{query}”.</p>
          ) : (
            groups.map((group) => {
              const groupItems = filtered.filter((item) => item.group === group);
              if (!groupItems.length) return null;
              return (
                <div key={group} role="group" aria-label={group} className="pb-1">
                  <p className="px-3 pb-1.5 pt-3 font-mono text-[10px] uppercase tracking-[0.2em] text-fg-subtle">{group}</p>
                  {groupItems.map((item) => {
                    const index = filtered.indexOf(item);
                    const selected = item === active;
                    const Icon = item.icon;
                    return (
                      <div
                        key={item.id}
                        id={`cmd-${item.id}`}
                        role="option"
                        aria-selected={selected}
                        onMouseMove={() => index !== activeIndex && setActiveIndex(index)}
                        onClick={() => item.perform()}
                        className={cn(
                          "relative flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-colors",
                          selected ? "text-fg" : "text-fg-muted",
                        )}
                      >
                        {selected ? (
                          <motion.span
                            layoutId="cmd-active"
                            className="absolute inset-0 rounded-xl bg-white/[0.06] ring-1 ring-white/[0.08]"
                            transition={{ type: "spring", stiffness: 500, damping: 40 }}
                          />
                        ) : null}
                        <span
                          className={cn(
                            "relative flex size-8 shrink-0 items-center justify-center rounded-lg border transition-colors",
                            selected ? "border-signal/30 bg-signal/10 text-signal" : "border-white/[0.07] bg-white/[0.02]",
                          )}
                        >
                          <Icon className="size-4" />
                        </span>
                        <span className="relative flex-1 truncate">{item.label}</span>
                        {item.hint ? <span className="relative hidden truncate font-mono text-xs text-fg-subtle sm:block">{item.hint}</span> : null}
                        {selected ? <CornerDownLeft className="relative size-3.5 text-fg-subtle" /> : null}
                      </div>
                    );
                  })}
                </div>
              );
            })
          )}
        </div>

        <div className="flex items-center justify-between border-t border-white/[0.07] px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.16em] text-fg-subtle">
          <span>↑ ↓ navigate · ↵ select</span>
          <span className="hidden sm:inline">rutik.sre</span>
        </div>
      </motion.div>
    </motion.div>
  );
}
