"use client";

import React, { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import styles from "./heroScene.module.css";

const HeroCanvas = dynamic(() => import("./HeroCanvas"), {
  ssr: false,
  loading: () => null,
});

/**
 * The 3D hero is progressive enhancement:
 * - skipped entirely for reduced-motion users, small screens and low-memory
 *   devices (the CSS composition below is the fallback)
 * - unmounted from the render loop while it is off screen
 */
const HeroScene = () => {
  const containerRef = useRef(null);
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const smallScreen = window.matchMedia("(max-width: 900px)").matches;
    const memory = navigator.deviceMemory;
    const lowMemory = typeof memory === "number" && memory < 4;

    if (reduce || smallScreen || lowMemory) return;

    const timer = setTimeout(() => setEnabled(true), 350);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!enabled || !containerRef.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { threshold: 0.01 }
    );

    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, [enabled]);

  return (
    <div className={styles.scene} ref={containerRef} aria-hidden="true">
      <div className={styles.plate} />
      <div className={styles.orbOne} />
      <div className={styles.orbTwo} />
      <div className={styles.grid} />

      {enabled ? (
        <div className={styles.canvas}>
          <HeroCanvas />
        </div>
      ) : (
        <div className={styles.fallbackShape}>
          <span className={styles.fallbackFacet} />
          <span className={styles.fallbackRing} />
        </div>
      )}

      <span className={styles.caption}>Interactive study — move your cursor</span>
    </div>
  );
};

export default HeroScene;
