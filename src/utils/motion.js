"use client";

/**
 * One motion language for the whole app.
 *
 * Entrances use an expo-style deceleration: they start quickly and take a long
 * soft landing, which reads as smoother than a symmetric ease of the same
 * length. Surfaces that pop open (menus, dialogs, toasts, the nav indicator)
 * use springs so they settle into place instead of stopping dead.
 */

// Expo deceleration — quick response, very soft landing.
export const EASE_OUT = [0.16, 1, 0.3, 1];
// Symmetric curve for fades that play in both directions (backdrops, overlays).
export const EASE_IN_OUT = [0.65, 0, 0.35, 1];
// Gentle curve for colour and border hovers.
export const EASE_SOFT = [0.33, 1, 0.68, 1];

export const DUR = {
  fast: 0.24,
  base: 0.42,
  slow: 0.72,
};

// Snappy, no visible overshoot: popovers, dialogs, the nav indicator.
export const SPRING = {
  type: "spring",
  stiffness: 260,
  damping: 32,
  mass: 0.9,
};

// Softer and slower: larger surfaces such as the search panel.
export const SPRING_SOFT = {
  type: "spring",
  stiffness: 170,
  damping: 28,
  mass: 1,
};

// Pointer-following tilt: responsive, but damped enough to never wobble.
export const SPRING_TILT = {
  type: "spring",
  stiffness: 150,
  damping: 26,
  mass: 0.7,
};
