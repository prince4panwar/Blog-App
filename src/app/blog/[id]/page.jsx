import React from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { connection } from "next/server";
import connect from "../../../utils/db";
import Post from "../../../models/Post";
import { getSafeImageUrl } from "../../../utils/image";
import {
  formatDate,
  getDisplayName,
  getInitials,
  getReadingTime,
  serializePost,
} from "../../../utils/format";
import ArticleProgress from "../../../components/blog/ArticleProgress";
import ShareBar from "../../../components/blog/ShareBar";
import Reveal from "../../../components/ui/Reveal";
import styles from "./page.module.css";

async function loadArticle(id) {
  await connection();

  try {
    await connect();
    const all = await Post.find().sort({ createdAt: -1 }).lean();
    const posts = all.map(serializePost);
    const index = posts.findIndex((post) => post._id === String(id));

    if (index === -1) return null;

    const post = posts[index];
    const newer = index > 0 ? posts[index - 1] : null;
    const older = index < posts.length - 1 ? posts[index + 1] : null;

    const byAuthor = posts.filter(
      (item) => item._id !== post._id && item.username === post.username
    );
    const others = posts.filter(
      (item) => item._id !== post._id && item.username !== post.username
    );

    return {
      post,
      newer,
      older,
      related: [...byAuthor, ...others].slice(0, 3),
    };
  } catch (error) {
    console.error("Article: could not load post", error);
    return null;
  }
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const data = await loadArticle(id);

  if (!data) {
    return { title: "Story not found" };
  }

  return {
    title: data.post.title,
    description: data.post.desc || "",
  };
}

const ArticleBody = ({ content }) => {
  const paragraphs = (content || "")
    .split(/\n\s*\n/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);

  if (paragraphs.length === 0) {
    return <p className={styles.emptyBody}>This story has no content yet.</p>;
  }

  return (
    <div className={styles.body}>
      {paragraphs.map((paragraph, index) => (
        <p key={index} className={styles.paragraph}>
          {paragraph}
        </p>
      ))}
    </div>
  );
};

const BlogPost = async ({ params }) => {
  const { id } = await params;
  const data = await loadArticle(id);

  if (!data) {
    notFound();
  }

  const { post, newer, older, related } = data;
  const author = getDisplayName(post.username);
  const readMinutes = getReadingTime(post.content);

  return (
    <div className={styles.page}>
      <ArticleProgress />

      <article className={`${styles.article} container`}>
        <Reveal className={styles.header} y={18}>
          <div className={styles.headerTop}>
            <Link href="/blog" className={styles.backLink}>
              <ArrowLeft size={14} aria-hidden="true" />
              All stories
            </Link>
            <div className={styles.headerMeta}>
              {post.createdAt ? (
                <time dateTime={post.createdAt}>
                  {formatDate(post.createdAt)}
                </time>
              ) : null}
              <span className={styles.metaDot} aria-hidden="true" />
              <span>{readMinutes} min read</span>
            </div>
          </div>

          <h1 className={styles.title}>{post.title}</h1>
          {post.desc ? <p className={styles.lead}>{post.desc}</p> : null}

          <div className={styles.byline}>
            <span className={styles.avatar} aria-hidden="true">
              {getInitials(author)}
            </span>
            <div className={styles.bylineText}>
              <span className={styles.authorName}>{author}</span>
              <span className={styles.authorRole}>Writer</span>
            </div>
            <ShareBar title={post.title} />
          </div>
        </Reveal>

        <Reveal y={34} className={styles.cover}>
          <div className={styles.coverInner}>
            <Image
              src={getSafeImageUrl(post.img)}
              alt={post.title}
              fill
              priority
              sizes="(max-width: 900px) 100vw, 1120px"
              className={styles.coverImage}
            />
            <span className={styles.coverGlow} aria-hidden="true" />
          </div>
        </Reveal>

        <div className={styles.readingColumn}>
          <ArticleBody content={post.content} />

          <div className={styles.articleFooter}>
            <p className={styles.footerNote}>
              Thanks for reading. Published by {author}
              {post.createdAt ? ` on ${formatDate(post.createdAt)}` : ""}.
            </p>
            <ShareBar title={post.title} />
          </div>

          {newer || older ? (
            <nav className={styles.pager} aria-label="More stories">
              {newer ? (
                <Link href={`/blog/${newer._id}`} className={styles.pagerLink}>
                  <span className={styles.pagerLabel}>
                    <ArrowLeft size={13} aria-hidden="true" />
                    Newer story
                  </span>
                  <span className={styles.pagerTitle}>{newer.title}</span>
                </Link>
              ) : (
                <span className={styles.pagerPlaceholder} />
              )}

              {older ? (
                <Link
                  href={`/blog/${older._id}`}
                  className={`${styles.pagerLink} ${styles.pagerLinkNext}`}
                >
                  <span className={styles.pagerLabel}>
                    Older story
                    <ArrowRight size={13} aria-hidden="true" />
                  </span>
                  <span className={styles.pagerTitle}>{older.title}</span>
                </Link>
              ) : (
                <span className={styles.pagerPlaceholder} />
              )}
            </nav>
          ) : null}
        </div>
      </article>

      {related.length > 0 ? (
        <section className={`${styles.related} container`}>
          <div className={styles.relatedHeader}>
            <span className="eyebrow">Keep reading</span>
            <h2 className={styles.relatedTitle}>Related stories</h2>
          </div>

          <div className={styles.relatedGrid}>
            {related.map((item, index) => (
              <Reveal key={item._id} delay={Math.min(index * 0.06, 0.2)}>
                <article className={styles.relatedCard}>
                  <Link href={`/blog/${item._id}`} className={styles.relatedLink}>
                    <div className={styles.relatedMedia}>
                      <Image
                        src={getSafeImageUrl(item.img)}
                        alt={item.title}
                        fill
                        sizes="(max-width: 640px) 100vw, 33vw"
                        className={styles.relatedImage}
                      />
                    </div>
                    <div className={styles.relatedBody}>
                      <span className={styles.relatedMeta}>
                        {formatDate(item.createdAt)} ·{" "}
                        {getReadingTime(item.content)} min
                      </span>
                      <h3 className={styles.relatedCardTitle}>{item.title}</h3>
                      <span className={styles.relatedCta}>
                        Read story
                        <ArrowUpRight size={14} aria-hidden="true" />
                      </span>
                    </div>
                  </Link>
                </article>
              </Reveal>
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
};

export default BlogPost;
