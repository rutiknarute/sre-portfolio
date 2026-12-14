"use client";

import { motion, type HTMLMotionProps } from "motion/react";
import { EASE_OUT, VIEWPORT_ONCE } from "@/lib/motion";

type RevealProps = HTMLMotionProps<"div"> & {
  delay?: number;
  /** Distance travelled, in px. */
  y?: number;
  blur?: boolean;
};

/** Fades, lifts and un-blurs its children the first time they scroll into view. */
export function Reveal({ delay = 0, y = 24, blur = true, children, ...rest }: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y, filter: blur ? "blur(8px)" : "blur(0px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration: 0.9, ease: EASE_OUT, delay }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}
