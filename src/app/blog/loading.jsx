import React from "react";
import styles from "./loading.module.css";

export default function BlogLoading() {
  return (
    <div className={`${styles.container} container`}>
      <div className={styles.header}>
        <div className={`skeleton ${styles.eyebrow}`} />
        <div className={`skeleton ${styles.title}`} />
        <div className={`skeleton ${styles.lead}`} />
      </div>

      <div className={styles.filters}>
        <div className={`skeleton ${styles.filter}`} />
        <div className={`skeleton ${styles.filter}`} />
        <div className={`skeleton ${styles.filter}`} />
      </div>

      <div className={styles.grid}>
        {Array.from({ length: 6 }).map((_, index) => (
          <div key={index} className={styles.card}>
            <div className={`skeleton ${styles.image}`} />
            <div className={styles.cardBody}>
              <div className={`skeleton ${styles.meta}`} />
              <div className={`skeleton ${styles.cardTitle}`} />
              <div className={`skeleton ${styles.line}`} />
              <div className={`skeleton ${styles.lineShort}`} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
