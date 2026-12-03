import React from "react";
import Link from "next/link";
import { ArrowUpRight, BookOpen, Layers, Mail, PenLine } from "lucide-react";
import styles from "./footer.module.css";

const exploreLinks = [
  { label: "Home", href: "/" },
  { label: "Stories", href: "/blog" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

const accountLinks = [
  { label: "Sign in", href: "/dashboard/login" },
  { label: "Create account", href: "/dashboard/register" },
  { label: "Dashboard", href: "/dashboard" },
  { label: "My posts", href: "/posts" },
  { label: "Write a story", href: "/blog/create" },
];

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={`${styles.inner} container`}>
        <div className={styles.brand}>
          <Link href="/" className={styles.logo}>
            Writely<span className={styles.logoDot}>.</span>
          </Link>
          <p className={styles.tagline}>
            A journal of design, code and craft — written by the community, read
            at your own pace.
          </p>

          <div className={styles.socials}>
            <Link href="/blog" className={styles.social} aria-label="Read the stories">
              <BookOpen size={16} aria-hidden="true" />
            </Link>
            <Link href="/portfolio" className={styles.social} aria-label="Browse the portfolio">
              <Layers size={16} aria-hidden="true" />
            </Link>
            <Link href="/blog/create" className={styles.social} aria-label="Write a story">
              <PenLine size={16} aria-hidden="true" />
            </Link>
            <Link href="/contact" className={styles.social} aria-label="Contact the editors">
              <Mail size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>

        <nav className={styles.columns} aria-label="Footer">
          <div className={styles.column}>
            <h2 className={styles.columnTitle}>Explore</h2>
            <ul className={styles.list}>
              {exploreLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={styles.link}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.column}>
            <h2 className={styles.columnTitle}>Your account</h2>
            <ul className={styles.list}>
              {accountLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={styles.link}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </nav>

        <div className={styles.cta}>
          <span className={styles.ctaEyebrow}>Have something to say?</span>
          <p className={styles.ctaText}>
            Publish your first story in a couple of minutes.
          </p>
          <Link href="/blog/create" className={`btn btnPrimary ${styles.ctaButton}`}>
            Start writing
            <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>

      <div className={`${styles.bottom} container`}>
        <span>© {year} Writely. All rights reserved.</span>
        <span className={styles.bottomNote}>
          Built with Next.js — designed for slow reading.
        </span>
      </div>
    </footer>
  );
};

export default Footer;
