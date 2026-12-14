"use client";

import { useEffect, useRef } from "react";

/** Lights up the background dots around the mouse in the accent colour. */
export function HeroBackdrop() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const layer = ref.current;
    const section = layer?.parentElement;
    if (!layer || !section || !window.matchMedia("(pointer: fine)").matches) return;

    let frame = 0;
    const onMove = (event: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const rect = section.getBoundingClientRect();
        layer.style.setProperty("--sx", `${event.clientX - rect.left}px`);
        layer.style.setProperty("--sy", `${event.clientY - rect.top}px`);
      });
    };
    const onLeave = () => {
      layer.style.setProperty("--sx", "-1000px");
      layer.style.setProperty("--sy", "-1000px");
    };

    section.addEventListener("pointermove", onMove);
    section.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      section.removeEventListener("pointermove", onMove);
      section.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div ref={ref} aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div className="dot-glow absolute inset-0" />
    </div>
  );
}
