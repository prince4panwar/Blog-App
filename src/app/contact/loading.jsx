import React from "react";
import styles from "./loading.module.css";

const Loading = () => {
  return (
    <div className={`${styles.container} container`}>
      <div className={styles.header}>
        <div className={`skeleton ${styles.eyebrow}`} />
        <div className={`skeleton ${styles.title}`} />
        <div className={`skeleton ${styles.lead}`} />
      </div>

      <div className={styles.content}>
        <div className={`skeleton ${styles.image}`} />
        <div className={styles.form}>
          {Array.from({ length: 3 }).map((_, index) => (
            <div key={index} className={`skeleton ${styles.field}`} />
          ))}
          <div className={`skeleton ${styles.button}`} />
        </div>
      </div>
    </div>
  );
};

export default Loading;
