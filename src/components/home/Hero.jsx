"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowRight, ArrowUpRight, PenLine } from "lucide-react";
import HeroScene from "../three/HeroScene";
import { formatDate, getDisplayName, getInitials } from "../../utils/format";
import { useReducedMotion } from "../../utils/useReducedMotion";
import { EASE_OUT } from "../../utils/motion";
import styles from "./hero.module.css";

const headline = ["Stories", "worth", "slowing", "down", "for."];

const Hero = ({ featured, storyCount, authorCount, averageRead }) => {
  const reduce = useReducedMotion();
  const visualRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: visualRef,
    offset: ["start start", "end start"],
  });
  // A few dozen pixels of depth — transform only, so it never shifts layout.
  const sceneY = useTransform(scrollYProgress, [0, 1], [0, 42]);

  const fadeUp = (delay = 0) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.85, delay, ease: EASE_OUT },
        };

  return (
    <section className={`${styles.hero} container`}>
      <div className={styles.copy}>
        <motion.span className={`eyebrow ${styles.eyebrow}`} {...fadeUp(0.05)}>
          The Writely journal
        </motion.span>

        <h1 className={styles.title}>
          {headline.map((word, index) => (
            <span key={word} className={styles.wordMask}>
              <motion.span
                className={styles.word}
                initial={reduce ? false : { y: "115%", opacity: 0 }}
                animate={{ y: "0%", opacity: 1 }}
                transition={{
                  duration: 1,
                  delay: 0.12 + index * 0.08,
                  ease: EASE_OUT,
                }}
              >
                {word}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.p className={styles.lead} {...fadeUp(0.42)}>
          An editorial space for design, development and the craft of building
          things for the web — written by the community, read at your own pace.
        </motion.p>

        <motion.div className={styles.actions} {...fadeUp(0.52)}>
          <Link href="/blog" className="btn btnPrimary btnLg">
            Explore articles
            <ArrowRight size={17} aria-hidden="true" />
          </Link>
          <Link
            href={featured ? `/blog/${featured._id}` : "/blog"}
            className="btn btnGhost btnLg"
          >
            Start reading
          </Link>
        </motion.div>

        <motion.dl className={styles.stats} {...fadeUp(0.62)}>
          <div className={styles.stat}>
            <dt>Stories</dt>
            <dd>{String(storyCount).padStart(2, "0")}</dd>
          </div>
          <div className={styles.stat}>
            <dt>Writers</dt>
            <dd>{String(authorCount).padStart(2, "0")}</dd>
          </div>
          <div className={styles.stat}>
            <dt>Avg. read</dt>
            <dd>
              {averageRead}
              <span className={styles.statUnit}> min</span>
            </dd>
          </div>
        </motion.dl>
      </div>

      <div className={styles.visual} ref={visualRef}>
        <motion.div
          className={styles.sceneWrap}
          style={reduce ? undefined : { y: sceneY }}
          initial={reduce ? false : { opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.15, delay: 0.1, ease: EASE_OUT }}
        >
          <HeroScene />
        </motion.div>

        {featured ? (
          <motion.div
            className={styles.featureCard}
            initial={reduce ? false : { opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.65, ease: EASE_OUT }}
          >
            <span className={styles.featureLabel}>Latest story</span>
            <Link href={`/blog/${featured._id}`} className={styles.featureLink}>
              <h2 className={styles.featureTitle}>{featured.title}</h2>
              <div className={styles.featureMeta}>
                <span className={styles.avatar} aria-hidden="true">
                  {getInitials(getDisplayName(featured.username))}
                </span>
                <span className={styles.featureAuthor}>
                  {getDisplayName(featured.username)}
                </span>
                <span aria-hidden="true">·</span>
                <time dateTime={featured.createdAt || undefined}>
                  {formatDate(featured.createdAt)}
                </time>
                <ArrowUpRight
                  size={15}
                  className={styles.featureArrow}
                  aria-hidden="true"
                />
              </div>
            </Link>
          </motion.div>
        ) : (
          <motion.div
            className={styles.featureCard}
            initial={reduce ? false : { opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.6, ease: EASE_OUT }}
          >
            <span className={styles.featureLabel}>The first page</span>
            <p className={styles.featureEmpty}>
              The journal is waiting for its first story. Write the opening
              piece.
            </p>
            <Link href="/blog/create" className={`btn btnPrimary btnSm ${styles.featureCta}`}>
              <PenLine size={15} aria-hidden="true" />
              Write a story
            </Link>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default Hero;
