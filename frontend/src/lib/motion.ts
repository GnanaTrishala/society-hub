/** Shared Framer Motion timing — premium SaaS feel */
export const easeOut = [0.22, 1, 0.36, 1] as const;
export const easeInOut = [0.45, 0, 0.55, 1] as const;

export const fadeUp = {
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -8 },
};

export const fadeIn = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit: { opacity: 0 },
};

export const slideInLeft = {
  initial: { opacity: 0, x: -12 },
  animate: { opacity: 1, x: 0 },
};

export const defaultTransition = {
  duration: 0.35,
  ease: easeOut,
};

export const hoverLift = {
  y: -4,
  transition: { duration: 0.2, ease: easeOut },
};
