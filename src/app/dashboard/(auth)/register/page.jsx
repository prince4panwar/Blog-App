"use client";
import React, { Suspense, useState } from "react";
import styles from "./page.module.css";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowRight, Loader2 } from "lucide-react";

const RegisterForm = () => {
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const router = useRouter();
  const params = useSearchParams();
  const initialEmail = params.get("email") || "";

  const handleSubmit = async (e) => {
    e.preventDefault();
    const name = e.target[0].value;
    const email = e.target[1].value;
    const password = e.target[2].value;

    setError(null);
    setLoading(true);

    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          password,
        }),
      });

      if (res.status === 201) {
        router.push("/dashboard/login?success=Account has been created");
        return;
      }

      const message = await res.text();
      setError(message || "Something went wrong!");
    } catch (err) {
      console.error(err);
      setError("Something went wrong!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={`${styles.page} container`}>
      <div className={styles.card}>
        <aside className={styles.brand}>
          <span className={styles.brandLogo}>
            Writely<span className={styles.logoDot}>.</span>
          </span>
          <div className={styles.brandBody}>
            <h2 className={styles.brandTitle}>
              Write something worth reading.
            </h2>
            <p className={styles.brandDesc}>
              Create an account to publish stories, keep your work organised and
              join the writers in the archive.
            </p>
          </div>
          <span className={styles.brandNote}>Free · No noise · Yours</span>
        </aside>

        <div className={styles.formSide}>
          <span className="eyebrow">New members</span>
          <h1 className={styles.title}>Create an account</h1>
          <p className={styles.subtitle}>
            Three fields and you are in. You can start writing immediately.
          </p>

          <form onSubmit={handleSubmit} className={styles.form}>
            <div className={styles.field}>
              <label className={styles.label} htmlFor="register-name">
                Username
              </label>
              <input
                id="register-name"
                type="text"
                placeholder="How your byline will read"
                required
                className={styles.input}
                autoComplete="username"
              />
            </div>

            <div className={styles.field}>
              <label className={styles.label} htmlFor="register-email">
                Email
              </label>
              <input
                id="register-email"
                type="email"
                placeholder="you@studio.com"
                required
                className={styles.input}
                autoComplete="email"
                defaultValue={initialEmail}
              />
            </div>

            <div className={styles.field}>
              <label className={styles.label} htmlFor="register-password">
                Password
              </label>
              <input
                id="register-password"
                type="password"
                placeholder="Choose a password"
                required
                className={styles.input}
                autoComplete="new-password"
              />
            </div>

            {error ? (
              <p className={styles.error} role="alert">
                {error}
              </p>
            ) : null}

            <button className={`btn btnPrimary ${styles.button}`} disabled={loading}>
              {loading ? (
                <>
                  <Loader2 size={16} className={styles.spinner} aria-hidden="true" />
                  Creating account…
                </>
              ) : (
                <>
                  Create account
                  <ArrowRight size={16} aria-hidden="true" />
                </>
              )}
            </button>
          </form>

          <p className={styles.switch}>
            Already have an account?{" "}
            <Link className={styles.link} href="/dashboard/login">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

const Register = () => {
  return (
    <Suspense
      fallback={
        <div className={styles.loading}>
          <Loader2 size={18} className={styles.spinner} aria-hidden="true" />
          <span>Loading…</span>
        </div>
      }
    >
      <RegisterForm />
    </Suspense>
  );
};

export default Register;
