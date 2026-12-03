"use client";

import { motion } from "motion/react";
import { usePathname } from "next/navigation";
import { useReducedMotion } from "../../utils/useReducedMotion";
import { DUR, EASE_OUT } from "../../utils/motion";

const PageTransition = ({ children }) => {
  const pathname = usePathname();
  const reduce = useReducedMotion();

  return (
    <motion.div
      key={pathname}
      initial={reduce ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={reduce ? { duration: 0 } : { duration: DUR.base, ease: EASE_OUT }}
    >
      {children}
    </motion.div>
  );
};

export default PageTransition;
