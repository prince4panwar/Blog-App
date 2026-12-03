"use client";

import React, { createContext, useCallback, useContext, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CheckCircle2, Info, TriangleAlert, X } from "lucide-react";
import { SPRING } from "../../utils/motion";
import styles from "./toast.module.css";

const ToastContext = createContext({ toast: () => {} });

let idCounter = 0;

export const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([]);
  const timers = useRef(new Map());

  const dismiss = useCallback((id) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
    const timer = timers.current.get(id);
    if (timer) {
      clearTimeout(timer);
      timers.current.delete(id);
    }
  }, []);

  const toast = useCallback(
    (message, options = {}) => {
      const id = ++idCounter;
      const item = {
        id,
        message,
        title: options.title || "",
        tone: options.tone || "default",
      };

      setToasts((prev) => [...prev.slice(-2), item]);

      const timer = setTimeout(() => dismiss(id), options.duration || 4200);
      timers.current.set(id, timer);

      return id;
    },
    [dismiss]
  );

  return (
    <ToastContext.Provider value={{ toast, dismiss }}>
      {children}
      <div className={styles.viewport} aria-live="polite" aria-atomic="false">
        <AnimatePresence initial={false}>
          {toasts.map((item) => {
            const Icon =
              item.tone === "success"
                ? CheckCircle2
                : item.tone === "error"
                ? TriangleAlert
                : Info;

            return (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, y: 18, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.97 }}
                transition={SPRING}
                className={`${styles.toast} ${styles[item.tone] || ""}`}
                role="status"
              >
                <span className={styles.icon} aria-hidden="true">
                  <Icon size={17} strokeWidth={2} />
                </span>
                <span className={styles.body}>
                  {item.title ? (
                    <strong className={styles.title}>{item.title}</strong>
                  ) : null}
                  <span className={styles.message}>{item.message}</span>
                </span>
                <button
                  type="button"
                  className={styles.close}
                  onClick={() => dismiss(item.id)}
                  aria-label="Dismiss notification"
                >
                  <X size={14} aria-hidden="true" />
                </button>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
};

export const useToast = () => useContext(ToastContext);
