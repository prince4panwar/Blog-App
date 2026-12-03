"use client";
import React, { useEffect } from "react";
import styles from "./page.module.css";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import useSWR from "swr";
import { motion } from "motion/react";
import {
  ArrowUpRight,
  BookOpen,
  FileText,
  PenLine,
  Sparkles,
} from "lucide-react";
import { getDisplayName, formatDate } from "../../utils/format";
import { EASE_OUT } from "../../utils/motion";

const fetcher = (...args) => fetch(...args).then((res) => res.json());

const cards = [
  {
    href: "/posts",
    icon: FileText,
    title: "My posts",
    desc: "View, manage and delete every article and blog you have published.",
    cta: "Manage my posts",
  },
  {
    href: "/blog/create",
    icon: PenLine,
    title: "Write a story",
    desc: "Compose and publish a new article with a cover image and full text.",
    cta: "Compose new story",
  },
  {
    href: "/blog",
    icon: BookOpen,
    title: "Explore stories",
    desc: "Browse everything the community has published, newest first.",
    cta: "Open the archive",
  },
];

const Dashboard = () => {
  const { data: session, status } = useSession();
  const router = useRouter();

  const username = session?.user?.name || session?.user?.email;

  const { data } = useSWR(
    username ? `/api/posts?username=${encodeURIComponent(username)}` : null,
    fetcher
  );

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/dashboard/login");
    }
  }, [status, router]);

  if (status === "loading") {
    return (
      <div className={`${styles.container} container`}>
        <div className={styles.loadingCard}>
          <div className={`skeleton ${styles.skeletonEyebrow}`} />
          <div className={`skeleton ${styles.skeletonTitle}`} />
          <div className={`skeleton ${styles.skeletonLine}`} />
        </div>
        <div className={styles.grid}>
          {Array.from({ length: 3 }).map((_, index) => (
            <div key={index} className={styles.skeletonCard} />
          ))}
        </div>
      </div>
    );
  }

  if (status === "unauthenticated") {
    return null;
  }

  const posts = Array.isArray(data) ? data : [];
  const userName = getDisplayName(session?.user?.name || "Author");
  const latest = posts[0]?.createdAt ? formatDate(posts[0].createdAt) : "—";

  return (
    <div className={`${styles.container} container`}>
      <section className={styles.welcome}>
        <div className={styles.welcomeText}>
          <span className="eyebrow">The dashboard</span>
          <h1 className={styles.title}>Welcome back, {userName}.</h1>
          <p className={styles.subtitle}>
            This is your control room — manage what you have published, start
            something new, or wander back into the archive.
          </p>
        </div>

        <div className={styles.stats}>
          <div className={styles.stat}>
            <span className={styles.statValue}>
              {Array.isArray(data) ? posts.length : "—"}
            </span>
            <span className={styles.statLabel}>Published</span>
          </div>
          <div className={styles.stat}>
            <span className={styles.statValue}>{latest}</span>
            <span className={styles.statLabel}>Latest story</span>
          </div>
        </div>
      </section>

      <div className={styles.grid}>
        {cards.map((card, index) => {
          const Icon = card.icon;
          return (
            <motion.div
              key={card.href}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.55,
                delay: index * 0.06,
                ease: EASE_OUT,
              }}
            >
              <Link href={card.href} className={styles.card}>
                <span className={styles.cardIcon} aria-hidden="true">
                  <Icon size={19} strokeWidth={1.7} />
                </span>
                <h2 className={styles.cardTitle}>{card.title}</h2>
                <p className={styles.cardDesc}>{card.desc}</p>
                <span className={styles.cardCta}>
                  {card.cta}
                  <ArrowUpRight size={15} aria-hidden="true" />
                </span>
              </Link>
            </motion.div>
          );
        })}
      </div>

      <div className={styles.note}>
        <Sparkles size={16} aria-hidden="true" />
        <p>
          Signed in as{" "}
          <strong>{session?.user?.email || session?.user?.name}</strong>
        </p>
        <Link href="/posts" className={styles.noteLink}>
          Review your stories
        </Link>
      </div>
    </div>
  );
};

export default Dashboard;
