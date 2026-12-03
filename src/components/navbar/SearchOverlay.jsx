"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Loader2, Search, X } from "lucide-react";
import { formatDate, serializePost } from "../../utils/format";
import { useReducedMotion } from "../../utils/useReducedMotion";
import { EASE_IN_OUT, SPRING_SOFT } from "../../utils/motion";
import styles from "./searchOverlay.module.css";

const SearchPanel = ({ onClose }) => {
  const router = useRouter();
  const reduce = useReducedMotion();
  const inputRef = useRef(null);

  const [query, setQuery] = useState("");
  const [posts, setPosts] = useState([]);
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    const controller = new AbortController();

    fetch("/api/posts", { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error("Request failed");
        return res.json();
      })
      .then((data) => {
        const list = Array.isArray(data) ? data.map(serializePost) : [];
        list.sort(
          (a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0)
        );
        setPosts(list);
        setStatus("ready");
      })
      .catch((error) => {
        if (error.name === "AbortError") return;
        setStatus("error");
      });

    return () => controller.abort();
  }, []);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const focusTimer = setTimeout(() => inputRef.current?.focus(), 60);

    const onKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      clearTimeout(focusTimer);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [onClose]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return posts.slice(0, 6);

    return posts
      .filter((post) => {
        const haystack = `${post.title} ${post.desc} ${post.username} ${post.content}`;
        return haystack.toLowerCase().includes(q);
      })
      .slice(0, 6);
  }, [posts, query]);

  const handleSubmit = (event) => {
    event.preventDefault();
    if (results.length > 0) {
      router.push(`/blog/${results[0]._id}`);
      onClose();
      return;
    }
    router.push(
      query.trim() ? `/blog?q=${encodeURIComponent(query.trim())}` : "/blog"
    );
    onClose();
  };

  return (
    <motion.div
      className={styles.overlay}
      initial={reduce ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={reduce ? { duration: 0 } : { duration: 0.3, ease: EASE_IN_OUT }}
      role="dialog"
      aria-modal="true"
      aria-label="Search stories"
    >
      <button
        type="button"
        className={styles.backdrop}
        onClick={onClose}
        aria-label="Close search"
        tabIndex={-1}
      />

      <motion.div
        className={styles.panel}
        initial={reduce ? false : { opacity: 0, y: -18, scale: 0.985 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={reduce ? { opacity: 0 } : { opacity: 0, y: -12, scale: 0.99 }}
        transition={reduce ? { duration: 0 } : SPRING_SOFT}
      >
        <form className={styles.form} onSubmit={handleSubmit}>
          <Search size={19} className={styles.formIcon} aria-hidden="true" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search stories, authors, ideas…"
            className={styles.input}
            aria-label="Search query"
          />
          <button
            type="button"
            className={styles.closeButton}
            onClick={onClose}
            aria-label="Close search"
          >
            <X size={16} aria-hidden="true" />
          </button>
        </form>

        <div className={styles.results}>
          <div className={styles.resultsHeader}>
            <span>{query.trim() ? "Matching stories" : "Latest stories"}</span>
            {status === "ready" ? (
              <span className={styles.count}>{results.length}</span>
            ) : null}
          </div>

          {status === "loading" ? (
            <div className={styles.loading}>
              <Loader2 size={16} className={styles.spinner} aria-hidden="true" />
              Loading stories…
            </div>
          ) : null}

          {status === "error" ? (
            <p className={styles.empty}>
              Stories could not be loaded right now. Try browsing the{" "}
              <Link href="/blog" onClick={onClose} className={styles.inlineLink}>
                blog
              </Link>
              .
            </p>
          ) : null}

          {status === "ready" && results.length === 0 ? (
            <p className={styles.empty}>
              No stories match “{query.trim()}”. Try a different keyword.
            </p>
          ) : null}

          {status === "ready" && results.length > 0 ? (
            <ul className={styles.list}>
              {results.map((post) => (
                <li key={post._id}>
                  <Link
                    href={`/blog/${post._id}`}
                    className={styles.result}
                    onClick={onClose}
                  >
                    <span className={styles.resultMeta}>
                      {formatDate(post.createdAt)}
                      {post.username ? ` · ${post.username}` : ""}
                    </span>
                    <span className={styles.resultTitle}>{post.title}</span>
                    {post.desc ? (
                      <span className={styles.resultDesc}>{post.desc}</span>
                    ) : null}
                    <ArrowUpRight
                      size={15}
                      className={styles.resultArrow}
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          ) : null}
        </div>

        <div className={styles.footer}>
          <span>
            <kbd className={styles.kbd}>Enter</kbd> open first result
          </span>
          <span>
            <kbd className={styles.kbd}>Esc</kbd> close
          </span>
        </div>
      </motion.div>
    </motion.div>
  );
};

const SearchOverlay = ({ open, onClose }) => {
  return (
    <AnimatePresence>
      {open ? <SearchPanel onClose={onClose} /> : null}
    </AnimatePresence>
  );
};

export default SearchOverlay;
