"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowUpRight,
  ChevronDown,
  PenLine,
  RotateCcw,
  Search,
  SearchX,
  X,
} from "lucide-react";
import { getSafeImageUrl } from "../../utils/image";
import { useReducedMotion } from "../../utils/useReducedMotion";
import { EASE_OUT } from "../../utils/motion";
import {
  formatDate,
  getDisplayName,
  getInitials,
  getReadingTime,
} from "../../utils/format";
import styles from "./blogExplorer.module.css";

const sortOptions = [
  { value: "newest", label: "Newest first" },
  { value: "oldest", label: "Oldest first" },
  { value: "title", label: "Title A–Z" },
  { value: "longest", label: "Longest read" },
];

const sortPosts = (posts, sort) => {
  const list = [...posts];

  switch (sort) {
    case "oldest":
      return list.sort(
        (a, b) => new Date(a.createdAt || 0) - new Date(b.createdAt || 0)
      );
    case "title":
      return list.sort((a, b) => a.title.localeCompare(b.title));
    case "longest":
      return list.sort(
        (a, b) => getReadingTime(b.content) - getReadingTime(a.content)
      );
    default:
      return list.sort(
        (a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0)
      );
  }
};

const BlogCard = ({ post, index, reduce }) => (
  <motion.article
    layout
    initial={reduce ? false : { opacity: 0, y: 22 }}
    animate={{ opacity: 1, y: 0 }}
    exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.97 }}
    transition={{ duration: reduce ? 0 : 0.55, delay: reduce ? 0 : Math.min(index * 0.04, 0.24), ease: EASE_OUT }}
    className={styles.card}
  >
    <Link href={`/blog/${post._id}`} className={styles.cardLink}>
      <div className={styles.cardMedia}>
        <Image
          src={getSafeImageUrl(post.img)}
          alt={post.title}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className={styles.cardImage}
        />
        <span className={styles.readBadge}>
          {getReadingTime(post.content)} min read
        </span>
      </div>

      <div className={styles.cardBody}>
        <div className={styles.cardMeta}>
          <span className={styles.avatar} aria-hidden="true">
            {getInitials(getDisplayName(post.username))}
          </span>
          <span className={styles.author}>{getDisplayName(post.username)}</span>
          {post.createdAt ? (
            <>
              <span className={styles.dot} aria-hidden="true" />
              <time dateTime={post.createdAt}>{formatDate(post.createdAt)}</time>
            </>
          ) : null}
        </div>

        <h2 className={styles.cardTitle}>{post.title}</h2>
        {post.desc ? <p className={styles.cardDesc}>{post.desc}</p> : null}

        <span className={styles.cardCta}>
          Read story
          <ArrowUpRight size={15} aria-hidden="true" />
        </span>
      </div>
    </Link>
  </motion.article>
);

const BlogExplorer = ({ posts, initialQuery = "" }) => {
  const reduce = useReducedMotion();
  const [query, setQuery] = useState(initialQuery);
  const [sort, setSort] = useState("newest");
  const [author, setAuthor] = useState("all");

  const authors = useMemo(() => {
    const set = new Set();
    posts.forEach((post) => {
      if (post.username) set.add(post.username);
    });
    return Array.from(set).sort((a, b) => a.localeCompare(b));
  }, [posts]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();

    const matches = posts.filter((post) => {
      const matchesAuthor = author === "all" || post.username === author;
      if (!matchesAuthor) return false;
      if (!q) return true;
      return `${post.title} ${post.desc} ${post.username} ${post.content}`
        .toLowerCase()
        .includes(q);
    });

    return sortPosts(matches, sort);
  }, [posts, query, sort, author]);

  const hasFilters = query.trim() !== "" || author !== "all" || sort !== "newest";

  const clearFilters = () => {
    setQuery("");
    setAuthor("all");
    setSort("newest");
  };

  return (
    <section className={styles.explorer}>
      <div className={styles.toolbar}>
        <div className={styles.searchField}>
          <Search size={17} className={styles.searchIcon} aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search titles, authors, content…"
            className={styles.searchInput}
            aria-label="Search stories"
          />
          {query ? (
            <button
              type="button"
              onClick={() => setQuery("")}
              className={styles.clearSearch}
              aria-label="Clear search"
            >
              <X size={14} aria-hidden="true" />
            </button>
          ) : null}
        </div>

        <div className={styles.selects}>
          <div className={styles.selectField}>
            <select
              value={sort}
              onChange={(event) => setSort(event.target.value)}
              className={styles.select}
              aria-label="Sort stories"
            >
              {sortOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            <ChevronDown
              size={15}
              className={styles.selectIcon}
              aria-hidden="true"
            />
          </div>

          {authors.length > 0 ? (
            <div className={styles.selectField}>
              <select
                value={author}
                onChange={(event) => setAuthor(event.target.value)}
                className={styles.select}
                aria-label="Filter by author"
              >
                <option value="all">All writers</option>
                {authors.map((name) => (
                  <option key={name} value={name}>
                    {getDisplayName(name)}
                  </option>
                ))}
              </select>
              <ChevronDown
                size={15}
                className={styles.selectIcon}
                aria-hidden="true"
              />
            </div>
          ) : null}
        </div>
      </div>

      <div className={styles.statusRow}>
        <p className={styles.count} aria-live="polite">
          {filtered.length} {filtered.length === 1 ? "story" : "stories"}
          {query.trim() ? ` for “${query.trim()}”` : ""}
        </p>

        {hasFilters ? (
          <button type="button" onClick={clearFilters} className={styles.clearAll}>
            <RotateCcw size={13} aria-hidden="true" />
            Clear filters
          </button>
        ) : null}
      </div>

      {posts.length === 0 ? (
        <div className={styles.empty}>
          <span className={styles.emptyIcon} aria-hidden="true">
            <PenLine size={22} strokeWidth={1.6} />
          </span>
          <h2 className={styles.emptyTitle}>No stories yet</h2>
          <p className={styles.emptyDesc}>
            The archive is empty. Sign in and publish the first story — it will
            show up here immediately.
          </p>
          <Link href="/blog/create" className="btn btnPrimary">
            Write the first story
          </Link>
        </div>
      ) : filtered.length === 0 ? (
        <div className={styles.empty}>
          <span className={styles.emptyIcon} aria-hidden="true">
            <SearchX size={22} strokeWidth={1.6} />
          </span>
          <h2 className={styles.emptyTitle}>Nothing matches that search</h2>
          <p className={styles.emptyDesc}>
            Try a shorter keyword, a different writer, or clear the filters to
            see every story.
          </p>
          <button type="button" onClick={clearFilters} className="btn btnOutline">
            Clear filters
          </button>
        </div>
      ) : (
        <motion.div layout className={styles.grid}>
          <AnimatePresence mode="popLayout" initial={false}>
            {filtered.map((post, index) => (
              <BlogCard
                key={post._id}
                post={post}
                index={index}
                reduce={reduce}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      )}
    </section>
  );
};

export default BlogExplorer;
