"use client";

import { ReactLenis } from "lenis/react";
import { MotionConfig } from "motion/react";
import type { ReactNode } from "react";
import { CommandMenuProvider } from "@/components/command/command-menu";

/** Smooth scrolling, motion preferences and the ⌘K menu, shared by the whole page. */
export function Providers({ children }: { children: ReactNode }) {
  return (
    <ReactLenis
      root
      options={{
        lerp: 0.1,
        anchors: { duration: 1.4 },
        allowNestedScroll: true,
        respectReducedMotion: true,
      }}
    >
      <MotionConfig reducedMotion="user">
        <CommandMenuProvider>{children}</CommandMenuProvider>
      </MotionConfig>
    </ReactLenis>
  );
}
