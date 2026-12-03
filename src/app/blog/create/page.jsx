"use client";
import React, { useState } from "react";
import styles from "./page.module.css";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ImageIcon, Loader2, Lock } from "lucide-react";

const CreateBlog = () => {
  const { data: session, status } = useSession();
  const router = useRouter();

  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [img, setImg] = useState("");
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const isValidImageUrl = (url) => {
    return (
      typeof url === "string" &&
      (url.startsWith("http://") ||
        url.startsWith("https://") ||
        url.startsWith("/"))
    );
  };

  if (status === "loading") {
    return (
      <div className={`${styles.statePage} container`}>
        <div className={styles.stateCard}>
          <div className={`skeleton ${styles.stateBar}`} />
          <div className={`skeleton ${styles.stateTitle}`} />
          <div className={`skeleton ${styles.stateLine}`} />
          <div className={`skeleton ${styles.stateButton}`} />
        </div>
      </div>
    );
  }

  if (status === "unauthenticated") {
    return (
      <div className={`${styles.statePage} container`}>
        <div className={styles.stateCard}>
          <span className={styles.stateIcon} aria-hidden="true">
            <Lock size={20} strokeWidth={1.7} />
          </span>
          <h1 className={styles.stateTitle}>Sign in to start writing</h1>
          <p className={styles.stateDesc}>
            You need an account to create and publish a story. It only takes a
            minute.
          </p>
          <Link href="/dashboard/login" className="btn btnPrimary">
            Sign in to continue
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
    );
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/posts", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title,
          desc,
          img,
          content,
          username: session?.user?.name || session?.user?.email || "Anonymous",
        }),
      });

      if (!res.ok) {
        const errText = await res.text();
        throw new Error(errText || "Failed to create post");
      }

      const data = await res.json();
      router.push(data?._id ? `/blog/${data._id}` : "/blog");
      router.refresh();
    } catch (err) {
      setError(err.message || "Something went wrong!");
      setLoading(false);
    }
  };

  return (
    <div className={`${styles.page} container`}>
      <div className={styles.topbar}>
        <Link href="/blog" className={styles.backLink}>
          <ArrowLeft size={14} aria-hidden="true" />
          Back to stories
        </Link>
        <span className={styles.draft}>Draft</span>
      </div>

      <header className={styles.header}>
        <span className="eyebrow">The writing desk</span>
        <h1 className={styles.heading}>Compose a new story</h1>
        <p className={styles.subheading}>
          Give it a title, a short summary and a cover image. You can publish
          straight away — it appears in the archive immediately.
        </p>
      </header>

      <form className={styles.form} onSubmit={handleSubmit}>
        {error ? (
          <p className={styles.errorMessage} role="alert">
            {error}
          </p>
        ) : null}

        <div className={styles.field}>
          <label className={styles.label} htmlFor="post-title">
            Title
          </label>
          <input
            id="post-title"
            type="text"
            placeholder="A headline worth stopping for"
            className={styles.input}
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>

        <div className={styles.field}>
          <label className={styles.label} htmlFor="post-desc">
            Short description
          </label>
          <input
            id="post-desc"
            type="text"
            placeholder="One sentence that appears on the story cards"
            className={styles.input}
            value={desc}
            onChange={(e) => setDesc(e.target.value)}
            required
          />
        </div>

        <div className={styles.field}>
          <label className={styles.label} htmlFor="post-img">
            Cover image URL
          </label>
          <input
            id="post-img"
            type="text"
            placeholder="https://images.pexels.com/… or https://images.unsplash.com/…"
            className={styles.input}
            value={img}
            onChange={(e) => setImg(e.target.value)}
            required
          />
          {isValidImageUrl(img) ? (
            <div className={styles.previewContainer}>
              <span className={styles.previewLabel}>
                <ImageIcon size={13} aria-hidden="true" />
                Cover preview
              </span>
              <div className={styles.previewImageWrapper}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={img}
                  alt="Cover preview"
                  className={styles.previewImage}
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                  onLoad={(e) => {
                    e.currentTarget.style.display = "block";
                  }}
                />
              </div>
            </div>
          ) : null}
        </div>

        <div className={styles.field}>
          <label className={styles.label} htmlFor="post-content">
            Story
          </label>
          <textarea
            id="post-content"
            placeholder="Write your article here. Separate paragraphs with a blank line."
            className={styles.textArea}
            rows={14}
            value={content}
            onChange={(e) => setContent(e.target.value)}
            required
          />
          <span className={styles.hint}>
            {content.trim() ? content.trim().split(/\s+/).length : 0} words
          </span>
        </div>

        <div className={styles.actions}>
          <button type="submit" className={`btn btnPrimary ${styles.publish}`} disabled={loading}>
            {loading ? (
              <>
                <Loader2 size={16} className={styles.spinner} aria-hidden="true" />
                Publishing…
              </>
            ) : (
              <>
                Publish story
                <ArrowRight size={16} aria-hidden="true" />
              </>
            )}
          </button>
          <Link href="/blog" className="btn btnGhost">
            Cancel
          </Link>
        </div>
      </form>
    </div>
  );
};

export default CreateBlog;
