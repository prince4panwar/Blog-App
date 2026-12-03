"use client";

import React from "react";
import { motion, useMotionValue, useSpring } from "motion/react";
import { useReducedMotion } from "../../utils/useReducedMotion";
import { SPRING_TILT } from "../../utils/motion";
import styles from "./tiltCard.module.css";

/**
 * Subtle perspective tilt that follows the pointer.
 * Disabled for touch pointers and reduced-motion users.
 */
const TiltCard = ({ children, className = "", max = 5, disabled = false }) => {
  const reduce = useReducedMotion();

  const rotateX = useSpring(useMotionValue(0), SPRING_TILT);
  const rotateY = useSpring(useMotionValue(0), SPRING_TILT);

  const handlePointerMove = (event) => {
    if (reduce || disabled) return;
    if (event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;

    rotateY.set(px * max);
    rotateX.set(-py * max);
  };

  const reset = () => {
    rotateY.set(0);
    rotateX.set(0);
  };

  return (
    <motion.div
      className={`${styles.tilt} ${className}`}
      onPointerMove={handlePointerMove}
      onPointerLeave={reset}
      style={
        reduce || disabled
          ? undefined
          : {
              rotateX,
              rotateY,
              transformPerspective: 1100,
            }
      }
    >
      {children}
    </motion.div>
  );
};

export default TiltCard;
