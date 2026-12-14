"use client";

import {
  motion,
  useInView,
  useMotionValue,
  useSpring,
  useTransform,
} from "motion/react";
import { useEffect, useId, useRef, useState, type PointerEvent, type ReactNode } from "react";
import { experience } from "@/content/site";
import { useMediaQuery } from "@/hooks/use-media-query";
import { EASE_OUT } from "@/lib/motion";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------ */
/* Terminal script: the career, told as a namespace of pods            */
/* ------------------------------------------------------------------ */

type Line =
  | { kind: "cmd"; text: string }
  | { kind: "row"; cells: [string, string, string]; header?: boolean; running?: boolean }
  | { kind: "check"; label: string; result: string };

const SCRIPT: Line[] = [
  { kind: "cmd", text: "kubectl get pods -n career" },
  { kind: "row", header: true, cells: ["NAME", "STATUS", "SINCE"] },
  ...experience.map<Line>((role) => ({
    kind: "row",
    cells: [role.slug, role.current ? "Running" : "Completed", role.start],
    running: role.current,
  })),
  { kind: "cmd", text: "./preflight.sh --env prod" },
  { kind: "check", label: "terraform plan", result: "no drift" },
  { kind: "check", label: "helm rollout", result: "healthy" },
  { kind: "check", label: "smoke tests", result: "passed" },
];

function useTypewriter(script: Line[], start: boolean) {
  // Hydrates as "not reduced" to match the server render, then skips straight to the full script.
  const reduce = useMediaQuery("(prefers-reduced-motion: reduce)");
  const [step, setStep] = useState(0);
  const [typed, setTyped] = useState(0);
  const finished = reduce || step >= script.length;

  useEffect(() => {
    if (!start || finished) return;
    const line = script[step];
    let delay: number;
    let advance: () => void;

    if (line.kind === "cmd") {
      if (typed < line.text.length) {
        // A pause before each command, then human-ish keystrokes.
        delay = typed === 0 ? (step === 0 ? 900 : 450) : 28 + Math.random() * 55;
        advance = () => setTyped((count) => count + 1);
      } else {
        delay = 320;
        advance = () => {
          setTyped(0);
          setStep((current) => current + 1);
        };
      }
    } else {
      delay = line.kind === "check" ? 300 : 90;
      advance = () => setStep((current) => current + 1);
    }

    const id = window.setTimeout(advance, delay);
    return () => window.clearTimeout(id);
  }, [script, start, finished, step, typed]);

  return { step: finished ? script.length : step, typed, finished };
}

/* ------------------------------------------------------------------ */
/* Telemetry: real numbers from the visitor's own session              */
/* ------------------------------------------------------------------ */

const SAMPLE_COUNT = 28;
const BEAT_COUNT = 32;
/** Core Web Vitals threshold for a "good" first contentful paint. */
const PAINT_BUDGET_MS = 1800;

type Beat = { id: number; tone: "ok" | "warn" | "bad" };

function useSessionTelemetry(active: boolean) {
  const [uptime, setUptime] = useState<number | null>(null);
  const [fps, setFps] = useState<number | null>(null);
  const [samples, setSamples] = useState<number[]>([]);
  const [beats, setBeats] = useState<Beat[]>([]);
  const [firstPaint, setFirstPaint] = useState<number | null>(null);
  const beatId = useRef(0);

  // First contentful paint, read once from the Paint Timing API.
  useEffect(() => {
    let recorded = false;
    const record = (value: number) => {
      if (recorded || value <= 0) return;
      recorded = true;
      setFirstPaint(Math.round(value));
    };

    let observer: PerformanceObserver | undefined;
    try {
      observer = new PerformanceObserver((list) => {
        const entry = list.getEntriesByName("first-contentful-paint")[0];
        if (entry) record(entry.startTime);
      });
      observer.observe({ type: "paint", buffered: true });
    } catch {
      // Paint timing unsupported: the timeout below falls back to navigation timing.
    }

    const fallback = window.setTimeout(() => {
      const nav = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;
      if (nav) record(nav.domContentLoadedEventEnd);
    }, 2000);

    return () => {
      observer?.disconnect();
      window.clearTimeout(fallback);
    };
  }, []);

  // Frame rate, uptime and a once-a-second heartbeat. Runs only while visible.
  useEffect(() => {
    if (!active) return;

    let raf = 0;
    let frames = 0;
    let windowStart = performance.now();
    let lastBeat = windowStart;
    let latest = 60;

    const tick = (now: number) => {
      frames += 1;
      const elapsed = now - windowStart;
      if (elapsed >= 500) {
        latest = Math.round((frames * 1000) / elapsed);
        frames = 0;
        windowStart = now;
        setFps(latest);
        setSamples((previous) => [...previous.slice(-(SAMPLE_COUNT - 1)), latest]);
      }
      if (now - lastBeat >= 1000) {
        lastBeat = now;
        beatId.current += 1;
        const beat: Beat = { id: beatId.current, tone: toneFor(latest) };
        setUptime(Math.floor(now / 1000));
        setBeats((previous) => [...previous.slice(-(BEAT_COUNT - 1)), beat]);
      }
      raf = requestAnimationFrame(tick);
    };

    const onVisibility = () => {
      if (document.visibilityState !== "visible") return;
      frames = 0;
      windowStart = performance.now();
      lastBeat = windowStart;
    };

    raf = requestAnimationFrame(tick);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [active]);

  return { uptime, fps, samples, beats, firstPaint };
}

/** 24 fps still reads as smooth motion; below 12 the page is visibly struggling. */
function toneFor(fps: number): Beat["tone"] {
  if (fps >= 24) return "ok";
  if (fps >= 12) return "warn";
  return "bad";
}

function formatUptime(seconds: number) {
  const parts = [Math.floor(seconds / 3600), Math.floor((seconds % 3600) / 60), seconds % 60];
  return parts.map((part) => String(part).padStart(2, "0")).join(":");
}

/* ------------------------------------------------------------------ */
/* Pieces                                                              */
/* ------------------------------------------------------------------ */

function Caret() {
  return <span aria-hidden className="ml-0.5 inline-block h-[14px] w-[7px] translate-y-[2px] bg-signal/90 animate-blink" />;
}

function TerminalLine({ line, typed }: { line: Line; typed?: number }) {
  switch (line.kind) {
    case "cmd":
      return (
        <>
          <span className="text-signal">❯</span>
          <span className="ml-2 text-fg">{typed === undefined ? line.text : line.text.slice(0, typed)}</span>
          {typed !== undefined ? <Caret /> : null}
        </>
      );
    case "row":
      return (
        <span className={cn("grid w-full grid-cols-[1.45fr_1fr_0.85fr]", line.header ? "text-fg-subtle" : "text-fg-muted")}>
          <span className={cn(!line.header && "text-fg")}>{line.cells[0]}</span>
          <span className={cn("flex items-center gap-1.5", line.running && "text-signal")}>
            {line.header ? null : (
              <span aria-hidden className={cn("size-1.5 rounded-full", line.running ? "bg-signal" : "bg-fg-subtle/50")} />
            )}
            {line.cells[1]}
          </span>
          <span>{line.cells[2]}</span>
        </span>
      );
    case "check":
      return (
        <span className="flex w-full items-center">
          <span className="text-signal">✓</span>
          <span className="ml-2 text-fg">{line.label}</span>
          <span aria-hidden className="mx-3 h-px flex-1 border-b border-dashed border-white/10" />
          <span className="text-fg-muted">{line.result}</span>
        </span>
      );
  }
}

function Sparkline({ values }: { values: number[] }) {
  const gradientId = `spark-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const width = 100;
  const height = 30;

  if (values.length < 2) return <svg aria-hidden viewBox={`0 0 ${width} ${height}`} className="h-7 w-full" />;

  const ceiling = Math.max(60, ...values) * 1.15;
  const step = width / (SAMPLE_COUNT - 1);
  const start = width - (values.length - 1) * step;
  const points = values.map((value, index) => [start + index * step, height - 2 - (value / ceiling) * (height - 6)] as const);
  const line = points.map(([x, y], index) => `${index ? "L" : "M"}${x.toFixed(2)} ${y.toFixed(2)}`).join(" ");
  const area = `${line} L${width} ${height} L${points[0][0].toFixed(2)} ${height} Z`;

  return (
    <svg aria-hidden viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none" className="h-7 w-full overflow-visible">
      <defs>
        <linearGradient id={gradientId} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#f26b3a" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#f26b3a" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={area} fill={`url(#${gradientId})`} />
      <path
        d={line}
        fill="none"
        stroke="#f26b3a"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

function Tile({ label, value, unit, children }: { label: string; value: string; unit?: string; children?: ReactNode }) {
  return (
    <div className="flex min-w-0 flex-col rounded-xl border border-white/[0.06] bg-white/[0.02] p-2.5 sm:p-3">
      <p className="truncate font-mono text-[9px] uppercase tracking-[0.16em] text-fg-subtle sm:text-[9.5px]">{label}</p>
      <p className="mt-1.5 truncate font-mono text-[13px] tabular-nums text-fg sm:text-[15px]">
        {value}
        {unit ? <span className="ml-1 text-[10px] text-fg-subtle sm:text-[11px]">{unit}</span> : null}
      </p>
      {children ? <div className="mt-1.5">{children}</div> : null}
    </div>
  );
}

const beatTone = {
  ok: "bg-signal/80",
  warn: "bg-amber/85",
  bad: "bg-rose/85",
};

/* ------------------------------------------------------------------ */
/* The console                                                          */
/* ------------------------------------------------------------------ */

export function StatusConsole() {
  const cardRef = useRef<HTMLDivElement>(null);
  const seen = useInView(cardRef, { once: true });
  const visible = useInView(cardRef);
  const { step, typed, finished } = useTypewriter(SCRIPT, seen);
  const { uptime, fps, samples, beats, firstPaint } = useSessionTelemetry(visible);

  const healthy = beats.length ? Math.round((beats.filter((beat) => beat.tone === "ok").length / beats.length) * 100) : null;

  // Gentle 3D tilt that follows a mouse pointer.
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const spring = { stiffness: 150, damping: 20, mass: 0.6 };
  const rotateX = useSpring(useTransform(pointerY, [-0.5, 0.5], [5, -5]), spring);
  const rotateY = useSpring(useTransform(pointerX, [-0.5, 0.5], [-7, 7]), spring);

  function onPointerMove(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    pointerX.set((event.clientX - rect.left) / rect.width - 0.5);
    pointerY.set((event.clientY - rect.top) / rect.height - 0.5);
  }

  function onPointerLeave() {
    pointerX.set(0);
    pointerY.set(0);
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 48, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 1.3, ease: EASE_OUT, delay: 0.5 }}
      className="relative mx-auto w-full max-w-[540px] lg:mr-0"
      style={{ perspective: 1400 }}
    >
      <motion.div
        ref={cardRef}
        role="img"
        aria-label="An animated terminal listing Rutik's roles as Kubernetes pods, above live telemetry from your own browser session."
        onPointerMove={onPointerMove}
        onPointerLeave={onPointerLeave}
        style={{ rotateX, rotateY }}
        className="relative overflow-hidden rounded-[22px] p-px shadow-[0_50px_100px_-30px_rgba(0,0,0,0.8)]"
      >
        <div aria-hidden className="absolute inset-0 bg-fg/10" />

        <div className="relative overflow-hidden rounded-[21px] bg-ink-900">
          {/* Title bar */}
          <div className="flex items-center gap-2 border-b border-white/[0.06] bg-white/[0.02] px-4 py-3">
            <span className="size-2.5 rounded-full bg-fg/15" />
            <span className="size-2.5 rounded-full bg-fg/15" />
            <span className="size-2.5 rounded-full bg-fg/15" />
            <span className="ml-3 min-w-0 truncate font-mono text-[11px] text-fg-subtle">rutik@prod: ~/status</span>
          </div>

          {/* Terminal */}
          <div className="px-4 py-4 font-mono text-[11.5px] leading-[22px] sm:px-5 sm:text-[12.5px]">
            {SCRIPT.map((line, index) => {
              const typing = !finished && index === step && line.kind === "cmd";
              const shown = index < step || typing;
              return (
                <div
                  key={index}
                  className={cn(
                    "flex h-[22px] items-center whitespace-nowrap transition-opacity duration-300",
                    shown ? "opacity-100" : "opacity-0",
                  )}
                >
                  <TerminalLine line={line} typed={typing ? typed : undefined} />
                </div>
              );
            })}
            <div className={cn("flex h-[22px] items-center", finished ? "opacity-100" : "opacity-0")}>
              <span className="text-signal">❯</span>
              <Caret />
            </div>
          </div>

          {/* Telemetry */}
          <div className="border-t border-white/[0.06] bg-white/[0.012] px-4 pb-4 pt-3.5 sm:px-5">
            <div className="mb-3 flex items-center justify-between font-mono text-[9.5px] uppercase tracking-[0.18em] text-fg-subtle">
              <span>Your session</span>
              <span className={cn(healthy !== null && healthy >= 90 ? "text-signal" : "text-fg-subtle")}>
                {healthy === null ? "warming up" : `${healthy}% healthy`}
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2">
              <Tile label="Uptime" value={uptime === null ? "--:--:--" : formatUptime(uptime)} />
              <Tile label="Frame rate" value={fps === null ? "--" : String(fps)} unit="fps">
                <Sparkline values={samples} />
              </Tile>
              <Tile label="First paint" value={firstPaint === null ? "--" : String(firstPaint)} unit="ms">
                <div className="flex h-7 items-end">
                  <div className="h-1 w-full overflow-hidden rounded-full bg-white/[0.07]">
                    <div
                      className={cn(
                        "h-full rounded-full transition-[width] duration-700",
                        firstPaint !== null && firstPaint > PAINT_BUDGET_MS ? "bg-amber/85" : "bg-signal/80",
                      )}
                      style={{ width: firstPaint === null ? "0%" : `${Math.min(100, (firstPaint / PAINT_BUDGET_MS) * 100)}%` }}
                    />
                  </div>
                </div>
              </Tile>
            </div>

            <div className="mt-3 flex h-6 items-end gap-[3px]" aria-hidden>
              {Array.from({ length: BEAT_COUNT - beats.length }, (_, index) => (
                <span key={`empty-${index}`} className="h-full flex-1 rounded-[2px] bg-white/[0.06]" />
              ))}
              {beats.map((beat) => (
                <span key={beat.id} className={cn("h-full flex-1 origin-bottom rounded-[2px] animate-bar-in", beatTone[beat.tone])} />
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
