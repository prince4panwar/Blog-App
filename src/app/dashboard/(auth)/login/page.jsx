"use client";
import React, { useEffect, useState, Suspense } from "react";
import styles from "./page.module.css";
import { signIn, useSession } from "next-auth/react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { ArrowRight, Loader2 } from "lucide-react";

const LoginForm = () => {
  const session = useSession();
  const router = useRouter();
  const params = useSearchParams();
  const [submitError, setSubmitError] = useState("");
  const [loading, setLoading] = useState(false);

  const error = submitError || params.get("error") || "";
  const success = params.get("success") || "";

  useEffect(() => {
    if (session.status === "authenticated") {
      router.push("/dashboard");
    }
  }, [session.status, router]);

  if (session.status === "loading") {
    return (
      <div className={styles.loading}>
        <Loader2 size={18} className={styles.spinner} aria-hidden="true" />
        <span>Checking your session…</span>
      </div>
    );
  }

  if (session.status === "authenticated") {
    return null;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    const email = e.target[0].value;
    const password = e.target[1].value;
    setSubmitError("");
    setLoading(true);

    try {
      const res = await signIn("credentials", {
        email,
        password,
        redirect: false,
      });

      if (res?.error) {
        setSubmitError("Invalid email or password");
      } else {
        router.push("/dashboard");
      }
    } catch (err) {
      setSubmitError("Something went wrong");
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
              The quiet corner of the internet where good writing lives.
            </h2>
            <p className={styles.brandDesc}>
              Sign in to manage your stories, keep your drafts together and
              publish to the archive.
            </p>
          </div>
          <span className={styles.brandNote}>Est. 2023 · Reader supported</span>
        </aside>

        <div className={styles.formSide}>
          <span className="eyebrow">Members</span>
          <h1 className={styles.title}>Welcome back</h1>
          <p className={styles.subtitle}>
            Sign in to see your dashboard and continue where you left off.
          </p>

          {success ? (
            <p className={styles.success} role="status">
              {success}
            </p>
          ) : null}

          <form onSubmit={handleSubmit} className={styles.form}>
            <div className={styles.field}>
              <label className={styles.label} htmlFor="login-email">
                Email
              </label>
              <input
                id="login-email"
                type="text"
                placeholder="you@studio.com"
                required
                className={styles.input}
                autoComplete="email"
              />
            </div>

            <div className={styles.field}>
              <label className={styles.label} htmlFor="login-password">
                Password
              </label>
              <input
                id="login-password"
                type="password"
                placeholder="••••••••"
                required
                className={styles.input}
                autoComplete="current-password"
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
                  Signing in…
                </>
              ) : (
                <>
                  Sign in
                  <ArrowRight size={16} aria-hidden="true" />
                </>
              )}
            </button>
          </form>

          <div className={styles.divider}>
            <span>or</span>
          </div>

          <button
            onClick={() => {
              signIn("google");
            }}
            className={`btn btnOutline ${styles.google}`}
            type="button"
          >
            Continue with Google
          </button>

          <p className={styles.switch}>
            New here?{" "}
            <Link className={styles.link} href="/dashboard/register">
              Create an account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

const Login = () => {
  return (
    <Suspense
      fallback={
        <div className={styles.loading}>
          <Loader2 size={18} className={styles.spinner} aria-hidden="true" />
          <span>Loading…</span>
        </div>
      }
    >
      <LoginForm />
    </Suspense>
  );
};

export default Login;
