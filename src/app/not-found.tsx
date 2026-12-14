import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "404 — No healthy upstream" };

export default function NotFound() {
  return (
    <section className="relative isolate flex min-h-[100svh] items-center overflow-hidden">
      <div className="container-page flex flex-col items-center text-center">
        <p className="flex items-center gap-2 rounded-full border border-amber/25 bg-amber/10 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.18em] text-amber">
          <span className="size-1.5 rounded-full bg-amber" />
          Incident 404 · sev-4
        </p>
        <h1 className="mt-8 max-w-3xl text-[clamp(2.5rem,7vw,5rem)] font-semibold leading-[1] tracking-[-0.05em] text-balance text-fg">
          This route has no healthy upstream.
        </h1>
        <p className="mt-6 max-w-md text-lg text-fg-muted">
          The page you asked for was moved, renamed, or never deployed. Nothing is on fire.
        </p>
        <pre className="mt-10 w-full max-w-md overflow-x-auto rounded-2xl border border-white/[0.07] bg-ink-900 p-5 text-left font-mono text-xs leading-6 text-fg-muted">
          <span className="text-signal">❯</span> kubectl rollout undo deployment/you{"\n"}
          <span className="text-fg-subtle">deployment.apps/you rolled back</span>
        </pre>
        <Link
          href="/"
          className="mt-10 inline-flex h-12 items-center rounded-full bg-signal px-6 text-[15px] font-medium text-ink-950 transition-colors hover:bg-signal-soft"
        >
          Roll back to the homepage
        </Link>
      </div>
    </section>
  );
}
