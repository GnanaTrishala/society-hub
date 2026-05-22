import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { useLocation } from "react-router-dom";

import { defaultTransition, fadeUp } from "../../lib/motion";

interface PageTransitionProps {
  children: ReactNode;
}

export default function PageTransition({ children }: PageTransitionProps) {
  const { pathname } = useLocation();

  return (
    <motion.div
      key={pathname}
      initial={fadeUp.initial}
      animate={fadeUp.animate}
      transition={{ ...defaultTransition, duration: 0.3 }}
      style={{ width: "100%" }}
    >
      {children}
    </motion.div>
  );
}
