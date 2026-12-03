import React from "react";
import Link from "next/link";
import { PenLine } from "lucide-react";
import { connection } from "next/server";
import connect from "../../utils/db";
import Post from "../../models/Post";
import { serializePost } from "../../utils/format";
import BlogExplorer from "../../components/blog/BlogExplorer";
import styles from "./page.module.css";

export const metadata = {
  title: "Stories",
  description:
    "Every story published on Writely — search the archive, sort by date and read at your own pace.",
};

async function loadPosts() {
  await connection();

  try {
    await connect();
    const posts = await Post.find().sort({ createdAt: -1 }).lean();
    return posts.map(serializePost);
  } catch (error) {
    console.error("Blog: could not load posts", error);
    return [];
  }
}

const Blog = async ({ searchParams }) => {
  const posts = await loadPosts();
  const params = (await searchParams) || {};
  const initialQuery = typeof params.q === "string" ? params.q : "";

  return (
    <div className={`${styles.page} container`}>
      <header className={styles.header}>
        <div className={styles.headerMain}>
          <span className="eyebrow">The archive</span>
          <h1 className={styles.title}>Articles &amp; stories</h1>
          <p className={styles.lead}>
            Long-form thinking on design, development and the craft of building
            for the web. {posts.length > 0 ? `${posts.length} stories and counting.` : ""}
          </p>
        </div>

        <Link href="/blog/create" className={`btn btnPrimary ${styles.write}`}>
          <PenLine size={16} aria-hidden="true" />
          Write a story
        </Link>
      </header>

      <BlogExplorer posts={posts} initialQuery={initialQuery} />
    </div>
  );
};

export default Blog;
