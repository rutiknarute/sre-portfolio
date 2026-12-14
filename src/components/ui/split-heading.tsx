"use client";

import { motion, stagger } from "motion/react";
import { EASE_OUT, VIEWPORT_ONCE } from "@/lib/motion";

type SplitHeadingProps = {
  text: string;
  as?: "h1" | "h2" | "h3";
  id?: string;
  className?: string;
  delay?: number;
};

const word = {
  hidden: { y: "110%" },
  show: { y: "0%", transition: { duration: 0.95, ease: EASE_OUT } },
};

/**
 * A heading whose words rise out of a mask one after another.
 * Screen readers get the plain sentence; the animated copy is hidden from them.
 */
export function SplitHeading({ text, as: Tag = "h2", id, className, delay = 0 }: SplitHeadingProps) {
  const words = text.split(" ").filter(Boolean);

  return (
    <Tag id={id} className={className}>
      <span className="sr-only">{text}</span>
      <motion.span
        aria-hidden
        className="block"
        initial="hidden"
        whileInView="show"
        viewport={VIEWPORT_ONCE}
        variants={{ hidden: {}, show: { transition: { delayChildren: stagger(0.055, { startDelay: delay }) } } }}
      >
        {words.map((value, index) => (
          <span key={`${value}-${index}`}>
            <span className="-mb-[0.14em] inline-block overflow-hidden pb-[0.14em] align-top">
              <motion.span className="inline-block" variants={word}>
                {value}
              </motion.span>
            </span>
            {index < words.length - 1 ? " " : null}
          </span>
        ))}
      </motion.span>
    </Tag>
  );
}
