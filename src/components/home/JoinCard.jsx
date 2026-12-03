"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "motion/react";
import { ArrowRight, Sparkles } from "lucide-react";
import { useReducedMotion } from "../../utils/useReducedMotion";
import { EASE_OUT } from "../../utils/motion";
import styles from "./join.module.css";

const JoinCard = () => {
  const router = useRouter();
  const reduce = useReducedMotion();
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    const value = email.trim();

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      setError("Please enter a valid email address.");
      return;
    }

    setError("");
    // The existing registration flow handles the account; we only carry the
    // email over so the form is prefilled.
    router.push(`/dashboard/register?email=${encodeURIComponent(value)}`);
  };

  return (
    <section className={`${styles.wrap} container`}>
      <motion.div
        className={styles.card}
        initial={reduce ? false : { opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.85, ease: EASE_OUT }}
      >
        <div className={styles.glowA} aria-hidden="true" />
        <div className={styles.glowB} aria-hidden="true" />

        <div className={styles.content}>
          <span className={styles.badge}>
            <Sparkles size={13} aria-hidden="true" />
            Join the journal
          </span>
          <h2 className={styles.title}>
            Never miss the next <em>issue.</em>
          </h2>
          <p className={styles.desc}>
            Create a free account to publish your own stories, keep your drafts
            and published work in one place, and read everything the community
            is writing.
          </p>
        </div>

        <div className={styles.formWrap}>
          <form className={styles.form} onSubmit={handleSubmit} noValidate>
            <label htmlFor="join-email" className="srOnly">
              Email address
            </label>
            <input
              id="join-email"
              type="email"
              name="email"
              value={email}
              onChange={(event) => {
                setEmail(event.target.value);
                if (error) setError("");
              }}
              placeholder="you@studio.com"
              className={`${styles.input} ${error ? styles.inputError : ""}`}
              aria-invalid={Boolean(error)}
              aria-describedby={error ? "join-email-error" : undefined}
              autoComplete="email"
            />
            <button type="submit" className={`btn btnPrimary ${styles.submit}`}>
              Create free account
              <ArrowRight size={16} aria-hidden="true" />
            </button>
          </form>

          {error ? (
            <p id="join-email-error" className={styles.error} role="alert">
              {error}
            </p>
          ) : (
            <p className={styles.hint}>
              Already writing here?{" "}
              <Link href="/dashboard/login" className={styles.hintLink}>
                Sign in
              </Link>
            </p>
          )}
        </div>
      </motion.div>
    </section>
  );
};

export default JoinCard;
