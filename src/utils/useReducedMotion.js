"use client";

import { useSyncExternalStore } from "react";

const QUERY = "(prefers-reduced-motion: reduce)";

const getSnapshot = () => window.matchMedia(QUERY).matches;

// The server cannot read the media query, and hydration must match the
// server-rendered markup. React uses this value for the first client render
// and then re-renders with getSnapshot once hydrated.
const getServerSnapshot = () => false;

let query = null;
const listeners = new Set();

const notify = () => {
  listeners.forEach((listener) => listener());
};

const subscribe = (listener) => {
  if (typeof window === "undefined") return () => {};

  if (!query) {
    query = window.matchMedia(QUERY);
    query.addEventListener("change", notify);
  }

  listeners.add(listener);
  return () => listeners.delete(listener);
};

/**
 * Reduced-motion preference that is safe to branch markup on: it reads the
 * media query only after hydration, so server HTML and the first client
 * render always agree (no hydration mismatch).
 */
export const useReducedMotion = () =>
  useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
