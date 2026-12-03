"use client";

import React from "react";
import { motion } from "motion/react";
import { useReducedMotion } from "../../utils/useReducedMotion";
import { DUR, EASE_OUT } from "../../utils/motion";

/**
 * Scroll-triggered fade/slide reveal.
 * Content is present in the DOM for SEO and no-JS readers; motion only
 * animates transform/opacity once it enters the viewport.
 */
const Reveal = ({
  children,
  delay = 0,
  y = 18,
  className,
  as = "div",
  amount = 0.25,
  once = true,
}) => {
  const reduce = useReducedMotion();
  const MotionTag = motion[as] || motion.div;

  return (
    <MotionTag
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, amount }}
      transition={{
        duration: reduce ? 0 : DUR.slow,
        delay: reduce ? 0 : delay,
        ease: EASE_OUT,
      }}
    >
      {children}
    </MotionTag>
  );
};

export default Reveal;
