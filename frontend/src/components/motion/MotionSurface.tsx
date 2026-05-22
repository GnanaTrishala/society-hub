import type { ReactNode } from "react";
import { motion } from "framer-motion";

import { defaultTransition, fadeUp, hoverLift } from "../../lib/motion";

interface MotionSurfaceProps {
  children: ReactNode;
  delay?: number;
  hover?: boolean;
  className?: string;
}

export default function MotionSurface({
  children,
  delay = 0,
  hover = true,
  className,
}: MotionSurfaceProps) {
  return (
    <motion.div
      className={className}
      initial={fadeUp.initial}
      animate={fadeUp.animate}
      transition={{ ...defaultTransition, delay }}
      whileHover={hover ? hoverLift : undefined}
      style={{ height: hover ? undefined : "100%" }}
    >
      {children}
    </motion.div>
  );
}
