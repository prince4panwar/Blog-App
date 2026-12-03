import React from "react";
import styles from "./page.module.css";

const Layout = ({ children }) => {
  return (
    <div className={`${styles.layout} container`}>
      <header className={styles.layoutHeader}>
        <span className="eyebrow">Selected work</span>
        <h1 className={styles.mainTitle}>Our works</h1>
      </header>
      {children}
    </div>
  );
};

export default Layout;
