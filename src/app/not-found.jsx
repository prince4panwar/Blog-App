import React from "react";
import Link from "next/link";
import { ArrowLeft, BookOpen } from "lucide-react";
import styles from "./notFound.module.css";

export const metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <div className={`${styles.container} container`}>
      <div className={styles.glow} aria-hidden="true" />
      <span className="eyebrow">Error 404</span>
      <h1 className={styles.title}>This page left the press early.</h1>
      <p className={styles.desc}>
        The story you are looking for may have been unpublished, renamed, or it
        never existed. The archive is still a good place to start.
      </p>
      <div className={styles.actions}>
        <Link href="/blog" className="btn btnPrimary">
          <BookOpen size={16} aria-hidden="true" />
          Browse stories
        </Link>
        <Link href="/" className="btn btnOutline">
          <ArrowLeft size={16} aria-hidden="true" />
          Back home
        </Link>
      </div>
    </div>
  );
}
