"use client";
import React, { useEffect, useState } from "react";
import styles from "./page.module.css";
import useSWR from "swr";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowUpRight,
  FileText,
  Loader2,
  PenLine,
  Plus,
  Trash2,
} from "lucide-react";
import { getSafeImageUrl } from "../../utils/image";
import { formatDate, getReadingTime } from "../../utils/format";
import { useToast } from "../../components/toast/ToastProvider";
import { EASE_IN_OUT, EASE_OUT, SPRING_SOFT } from "../../utils/motion";

const fetcher = (...args) => fetch(...args).then((res) => res.json());

const PostSkeleton = () => (
  <div className={styles.postCard}>
    <div className={`skeleton ${styles.skeletonImage}`} />
    <div className={styles.skeletonBody}>
      <div className={`skeleton ${styles.skeletonTitle}`} />
      <div className={`skeleton ${styles.skeletonLine}`} />
      <div className={`skeleton ${styles.skeletonLineShort}`} />
    </div>
  </div>
);

const MyPosts = () => {
  const { data: session, status } = useSession();
  const router = useRouter();
  const { toast } = useToast();
  const [pendingDelete, setPendingDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const username = session?.user?.name || session?.user?.email;

  const { data, mutate, error, isLoading } = useSWR(
    username ? `/api/posts?username=${username}` : null,
    fetcher
  );

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/dashboard/login");
    }
  }, [status, router]);

  useEffect(() => {
    if (!pendingDelete) return;
    const onKeyDown = (event) => {
      if (event.key === "Escape" && !deleting) setPendingDelete(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [pendingDelete, deleting]);

  if (status === "loading") {
    return (
      <div className={`${styles.container} container`}>
        <div className={styles.header}>
          <div className={styles.headerText}>
            <div className={`skeleton ${styles.skeletonHeading}`} />
            <div className={`skeleton ${styles.skeletonSub}`} />
          </div>
        </div>
        <div className={styles.postsList}>
          {Array.from({ length: 3 }).map((_, index) => (
            <PostSkeleton key={index} />
          ))}
        </div>
      </div>
    );
  }

  if (status === "unauthenticated") {
    return null;
  }

  const posts = Array.isArray(data) ? data : [];

  const confirmDelete = async () => {
    if (!pendingDelete) return;
    setDeleting(true);

    try {
      const res = await fetch(`/api/posts/${pendingDelete._id}`, {
        method: "DELETE",
      });

      if (!res.ok) throw new Error("Delete failed");

      mutate();
      toast("Story deleted", { tone: "success" });
      setPendingDelete(null);
    } catch (err) {
      console.error(err);
      toast("The story could not be deleted. Please try again.", {
        tone: "error",
      });
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className={`${styles.container} container`}>
      <div className={styles.header}>
        <div className={styles.headerText}>
          <span className="eyebrow">Your desk</span>
          <h1 className={styles.title}>My posts</h1>
          <p className={styles.subtitle}>
            {isLoading
              ? "Gathering your stories…"
              : `${posts.length} ${posts.length === 1 ? "story" : "stories"} published under your name.`}
          </p>
        </div>
        <Link href="/blog/create" className={`btn btnPrimary ${styles.createBtn}`}>
          <PenLine size={16} aria-hidden="true" />
          Write new post
        </Link>
      </div>

      {isLoading ? (
        <div className={styles.postsList}>
          {Array.from({ length: 3 }).map((_, index) => (
            <PostSkeleton key={index} />
          ))}
        </div>
      ) : error ? (
        <div className={styles.emptyState}>
          <span className={styles.emptyIcon} aria-hidden="true">
            <FileText size={22} strokeWidth={1.6} />
          </span>
          <h2 className={styles.emptyTitle}>We couldn&apos;t load your posts</h2>
          <p className={styles.emptyDesc}>
            Something went wrong while reaching the archive. Try again in a
            moment.
          </p>
          <button
            type="button"
            className="btn btnOutline"
            onClick={() => mutate()}
          >
            Retry
          </button>
        </div>
      ) : posts.length === 0 ? (
        <div className={styles.emptyState}>
          <span className={styles.emptyIcon} aria-hidden="true">
            <FileText size={22} strokeWidth={1.6} />
          </span>
          <h2 className={styles.emptyTitle}>No stories yet</h2>
          <p className={styles.emptyDesc}>
            Everything you publish will be listed here, ready to edit or delete.
            Start with the first one.
          </p>
          <Link href="/blog/create" className="btn btnPrimary">
            <Plus size={16} aria-hidden="true" />
            Create your first post
          </Link>
        </div>
      ) : (
        <ul className={styles.postsList}>
          {posts.map((post, index) => (
            <motion.li
              key={post._id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: Math.min(index * 0.05, 0.3),
                ease: EASE_OUT,
              }}
              className={styles.postCard}
            >
              <div className={styles.imgContainer}>
                <Image
                  src={getSafeImageUrl(post.img)}
                  alt={post.title || ""}
                  fill
                  className={styles.img}
                  sizes="(max-width: 768px) 100vw, 200px"
                />
              </div>

              <div className={styles.postDetails}>
                <span className={styles.postMeta}>
                  {formatDate(post.createdAt)} ·{" "}
                  {getReadingTime(post.content)} min read
                </span>
                <Link href={`/blog/${post._id}`} className={styles.postTitle}>
                  {post.title}
                </Link>
                <p className={styles.postDesc}>{post.desc}</p>
              </div>

              <div className={styles.actions}>
                <Link href={`/blog/${post._id}`} className={styles.viewBtn}>
                  View
                  <ArrowUpRight size={14} aria-hidden="true" />
                </Link>
                <button
                  className={styles.deleteBtn}
                  onClick={() => setPendingDelete(post)}
                  title="Delete post"
                  aria-label={`Delete ${post.title}`}
                >
                  <Trash2 size={15} aria-hidden="true" />
                </button>
              </div>
            </motion.li>
          ))}
        </ul>
      )}

      <AnimatePresence>
        {pendingDelete ? (
          <motion.div
            className={styles.dialogBackdrop}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: EASE_IN_OUT }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="delete-title"
          >
            <motion.div
              className={styles.dialog}
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.98 }}
              transition={SPRING_SOFT}
            >
              <h2 id="delete-title" className={styles.dialogTitle}>
                Delete this story?
              </h2>
              <p className={styles.dialogDesc}>
                “{pendingDelete.title}” will be permanently removed. This cannot
                be undone.
              </p>
              <div className={styles.dialogActions}>
                <button
                  type="button"
                  className="btn btnGhost"
                  onClick={() => setPendingDelete(null)}
                  disabled={deleting}
                >
                  Cancel
                </button>
                <button
                  type="button"
                  className={`btn ${styles.dialogDelete}`}
                  onClick={confirmDelete}
                  disabled={deleting}
                >
                  {deleting ? (
                    <Loader2 size={15} className={styles.spinner} aria-hidden="true" />
                  ) : (
                    <Trash2 size={15} aria-hidden="true" />
                  )}
                  {deleting ? "Deleting…" : "Delete story"}
                </button>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
};

export default MyPosts;
