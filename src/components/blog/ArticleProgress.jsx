"use client";

import React from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { useReducedMotion } from "../../utils/useReducedMotion";
import styles from "./articleTools.module.css";

const ArticleProgress = () => {
  const { scrollYProgress } = useScroll();
  const reduce = useReducedMotion();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 34,
    restDelta: 0.001,
  });

  if (reduce) return null;

  return (
    <div className={styles.progressTrack} aria-hidden="true">
      <motion.div className={styles.progressBar} style={{ scaleX }} />
    </div>
  );
};

export default ArticleProgress;
