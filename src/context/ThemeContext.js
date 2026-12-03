"use client";

import {
  createContext,
  useCallback,
  useEffect,
  useSyncExternalStore,
} from "react";

export const ThemeContext = createContext({ mode: "light", toggle: () => {} });

const STORAGE_KEY = "writely-theme";

const getStoredTheme = () => {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    return stored === "dark" || stored === "light" ? stored : null;
  } catch (e) {
    return null;
  }
};

const prefersDark = () =>
  window.matchMedia("(prefers-color-scheme: dark)").matches;

const subscribe = (onChange) => {
  if (typeof window === "undefined") return () => {};

  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme"],
  });

  const query = window.matchMedia("(prefers-color-scheme: dark)");
  query.addEventListener("change", onChange);

  return () => {
    observer.disconnect();
    query.removeEventListener("change", onChange);
  };
};

const getSnapshot = () => {
  const explicit = document.documentElement.dataset.theme;
  if (explicit === "dark" || explicit === "light") return explicit;
  return prefersDark() ? "dark" : "light";
};

// The server cannot know the preference; CSS already renders the correct
// palette from `color-scheme`, so "light" is only the hydration placeholder.
const getServerSnapshot = () => "light";

export const ThemeProvider = ({ children }) => {
  const mode = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  // Re-apply a stored choice after hydration (CSS handles the system default).
  useEffect(() => {
    const stored = getStoredTheme();
    if (!stored) return;

    document.documentElement.dataset.theme = stored;
    document.documentElement.style.colorScheme = stored;
  }, []);

  const toggle = useCallback(() => {
    const next = getSnapshot() === "dark" ? "light" : "dark";

    document.documentElement.dataset.theme = next;
    document.documentElement.style.colorScheme = next;

    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch (e) {
      // Storage can be unavailable (private mode); the theme still applies.
    }
  }, []);

  return (
    <ThemeContext.Provider value={{ mode, toggle }}>
      {children}
    </ThemeContext.Provider>
  );
};
