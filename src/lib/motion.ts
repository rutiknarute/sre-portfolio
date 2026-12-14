/** Shared easing so every animation on the page feels related. */
export const EASE_OUT = [0.22, 1, 0.36, 1] as const;

/** Reveal once, when the element's top passes 90% of the viewport height. */
export const VIEWPORT_ONCE = { once: true, margin: "0px 0px -10% 0px" } as const;
