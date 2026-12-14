"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Feeds the pointer position to every `.spotlight` card inside it as --mx / --my,
 * which the card's glow and border highlight follow. One listener for the whole group.
 */
export function SpotlightGroup({ className, children }: { className?: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root || !window.matchMedia("(hover: hover)").matches) return;

    let frame = 0;
    let point: { x: number; y: number } | null = null;

    const update = () => {
      frame = 0;
      const current = point;
      if (!current) return;
      root.querySelectorAll<HTMLElement>(".spotlight").forEach((card) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${current.x - rect.left}px`);
        card.style.setProperty("--my", `${current.y - rect.top}px`);
      });
    };

    const onMove = (event: PointerEvent) => {
      point = { x: event.clientX, y: event.clientY };
      if (!frame) frame = requestAnimationFrame(update);
    };

    root.addEventListener("pointermove", onMove);
    return () => {
      root.removeEventListener("pointermove", onMove);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
