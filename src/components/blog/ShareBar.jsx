"use client";

import React, { useState } from "react";
import { Check, Link2 } from "lucide-react";
import { useToast } from "../toast/ToastProvider";
import styles from "./articleTools.module.css";

const ShareBar = ({ title }) => {
  const { toast } = useToast();
  const [copied, setCopied] = useState(false);

  const getUrl = () => window.location.href;
  const getTitle = () => title || document.title;

  const openShare = (template) => {
    const url = encodeURIComponent(getUrl());
    const text = encodeURIComponent(getTitle());

    const targets = {
      x: `https://twitter.com/intent/tweet?url=${url}&text=${text}`,
      linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${url}`,
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${url}`,
    };

    window.open(targets[template], "_blank", "noopener,noreferrer");
  };

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(getUrl());
      setCopied(true);
      toast("Link copied to clipboard", { tone: "success" });
      setTimeout(() => setCopied(false), 2200);
    } catch (error) {
      toast("Could not copy the link — copy it from the address bar.", {
        tone: "error",
      });
    }
  };

  return (
    <div className={styles.share}>
      <span className={styles.shareLabel}>Share</span>
      <button
        type="button"
        className={styles.shareButton}
        onClick={() => openShare("x")}
        aria-label="Share on X"
      >
        X
      </button>
      <button
        type="button"
        className={styles.shareButton}
        onClick={() => openShare("linkedin")}
        aria-label="Share on LinkedIn"
      >
        LinkedIn
      </button>
      <button
        type="button"
        className={styles.shareButton}
        onClick={() => openShare("facebook")}
        aria-label="Share on Facebook"
      >
        Facebook
      </button>
      <button
        type="button"
        className={`${styles.shareButton} ${styles.shareIcon}`}
        onClick={copyLink}
        aria-label="Copy link to this story"
        title="Copy link"
      >
        {copied ? (
          <Check size={14} aria-hidden="true" />
        ) : (
          <Link2 size={14} aria-hidden="true" />
        )}
      </button>
    </div>
  );
};

export default ShareBar;
