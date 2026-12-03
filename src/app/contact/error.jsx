"use client";
import React from "react";
import Link from "next/link";
import { RotateCcw, TriangleAlert } from "lucide-react";
import styles from "./error.module.css";

const Error = ({ error, reset }) => {
  return (
    <div className={`${styles.container} container`}>
      <span className={styles.icon} aria-hidden="true">
        <TriangleAlert size={22} strokeWidth={1.7} />
      </span>
      <h1 className={styles.title}>Something interrupted this page</h1>
      <p className={styles.desc}>
        {error?.message
          ? error.message
          : "The page could not be loaded. You can try again, or head back home."}
      </p>
      <div className={styles.actions}>
        {typeof reset === "function" ? (
          <button type="button" className="btn btnPrimary" onClick={() => reset()}>
            <RotateCcw size={16} aria-hidden="true" />
            Try again
          </button>
        ) : null}
        <Link href="/" className="btn btnOutline">
          Back home
        </Link>
      </div>
    </div>
  );
};

export default Error;
