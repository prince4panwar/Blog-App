import React from "react";
import styles from "./loading.module.css";

export default function ArticleLoading() {
  return (
    <div className={`${styles.page} container`}>
      <div className={styles.header}>
        <div className={styles.metaRow}>
          <div className={`skeleton ${styles.back}`} />
          <div className={`skeleton ${styles.meta}`} />
        </div>
        <div className={`skeleton ${styles.title}`} />
        <div className={`skeleton ${styles.titleShort}`} />
        <div className={`skeleton ${styles.lead}`} />
        <div className={styles.byline}>
          <div className={`skeleton ${styles.avatar}`} />
          <div className={styles.bylineText}>
            <div className={`skeleton ${styles.name}`} />
            <div className={`skeleton ${styles.role}`} />
          </div>
        </div>
      </div>

      <div className={`skeleton ${styles.cover}`} />

      <div className={styles.body}>
        {Array.from({ length: 6 }).map((_, index) => (
          <div
            key={index}
            className={`skeleton ${index % 3 === 2 ? styles.lineShort : styles.line}`}
          />
        ))}
      </div>
    </div>
  );
}
