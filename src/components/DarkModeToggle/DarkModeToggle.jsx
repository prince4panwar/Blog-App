"use client";

import React, { useContext } from "react";
import { Moon, Sun } from "lucide-react";
import { ThemeContext } from "../../context/ThemeContext";
import styles from "./darkModeToggle.module.css";

const DarkModeToggle = () => {
  const { toggle, mode } = useContext(ThemeContext);
  const isDark = mode === "dark";

  return (
    <button
      type="button"
      onClick={toggle}
      className={styles.container}
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
      title={isDark ? "Light theme" : "Dark theme"}
    >
      <span className={`${styles.icon} ${!isDark ? styles.iconActive : ""}`}>
        <Sun size={14} strokeWidth={2} aria-hidden="true" />
      </span>
      <span className={`${styles.icon} ${isDark ? styles.iconActive : ""}`}>
        <Moon size={13} strokeWidth={2} aria-hidden="true" />
      </span>
      <span
        className={styles.ball}
        style={isDark ? { transform: "translateX(18px)" } : undefined}
        aria-hidden="true"
      />
    </button>
  );
};

export default DarkModeToggle;
