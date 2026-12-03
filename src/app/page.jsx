import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Layers,
  PenLine,
  FileText,
} from "lucide-react";
import { connection } from "next/server";
import connect from "../utils/db";
import Post from "../models/Post";
import { getSafeImageUrl } from "../utils/image";
import {
  formatDate,
  getDisplayName,
  getInitials,
  getReadingTime,
  serializePost,
} from "../utils/format";
import Hero from "../components/home/Hero";
import JoinCard from "../components/home/JoinCard";
import Reveal from "../components/ui/Reveal";
import TiltCard from "../components/ui/TiltCard";
import styles from "./page.module.css";

const exploreCards = [
  {
    href: "/blog",
    title: "Every story",
    desc: "The full archive, newest first, with search and sorting.",
    icon: BookOpen,
  },
  {
    href: "/posts",
    title: "Your desk",
    desc: "Manage everything you have published, all in one place.",
    icon: FileText,
  },
  {
    href: "/blog/create",
    title: "Start writing",
    desc: "Publish a new story with a cover image in a few minutes.",
    icon: PenLine,
  },
  {
    href: "/portfolio",
    title: "The studio",
    desc: "Selected work, illustrations and product experiments.",
    icon: Layers,
  },
];

async function loadPosts() {
  await connection();

  try {
    await connect();
    const posts = await Post.find().sort({ createdAt: -1 }).lean();
    return posts.map(serializePost);
  } catch (error) {
    console.error("Home: could not load posts", error);
    return [];
  }
}

const Meta = ({ post, className = "" }) => (
  <div className={`${styles.meta} ${className}`}>
    <span className={styles.authorAvatar} aria-hidden="true">
      {getInitials(getDisplayName(post.username))}
    </span>
    <span className={styles.authorName}>{getDisplayName(post.username)}</span>
    {post.createdAt ? (
      <>
        <span className={styles.metaDot} aria-hidden="true" />
        <time dateTime={post.createdAt}>{formatDate(post.createdAt)}</time>
      </>
    ) : null}
    <span className={styles.metaDot} aria-hidden="true" />
    <span>{getReadingTime(post.content)} min read</span>
  </div>
);

const StoryCard = ({ post }) => (
  <article className={styles.card}>
    <TiltCard className={styles.cardTilt}>
      <Link href={`/blog/${post._id}`} className={styles.cardLink}>
        <div className={styles.cardMedia}>
          <Image
            src={getSafeImageUrl(post.img)}
            alt={post.title}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className={styles.cardImage}
          />
          <span className={styles.cardRead}>
            {getReadingTime(post.content)} min
          </span>
        </div>
        <div className={styles.cardBody}>
          <Meta post={post} />
          <h3 className={styles.cardTitle}>{post.title}</h3>
          {post.desc ? <p className={styles.cardDesc}>{post.desc}</p> : null}
          <span className={styles.cardCta}>
            Read story
            <ArrowUpRight size={15} aria-hidden="true" />
          </span>
        </div>
      </Link>
    </TiltCard>
  </article>
);

const Home = async () => {
  const posts = await loadPosts();

  const featured = posts[0] || null;
  const grid = posts.slice(1, 7);
  const numbered = posts.slice(7, 12);

  const authors = new Set(
    posts.map((post) => (post.username || "anonymous").toLowerCase())
  );
  const averageRead = posts.length
    ? Math.max(
        1,
        Math.round(
          posts.reduce((sum, post) => sum + getReadingTime(post.content), 0) /
            posts.length
        )
      )
    : 0;

  return (
    <>
      <Hero
        featured={featured}
        storyCount={posts.length}
        authorCount={authors.size}
        averageRead={averageRead}
      />

      {featured ? (
        <section className={`${styles.section} container`}>
          <Reveal className={styles.sectionHeader}>
            <div>
              <span className="eyebrow">Featured</span>
              <h2 className={styles.sectionTitle}>Fresh off the press</h2>
            </div>
            <Link href="/blog" className={`btn btnOutline btnSm ${styles.headerAction}`}>
              All stories
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </Reveal>

          <Reveal y={30}>
            <article className={styles.featured}>
              <Link href={`/blog/${featured._id}`} className={styles.featuredLink}>
                <div className={styles.featuredMedia}>
                  <Image
                    src={getSafeImageUrl(featured.img)}
                    alt={featured.title}
                    fill
                    sizes="(max-width: 900px) 100vw, 52vw"
                    className={styles.featuredImage}
                    priority
                  />
                  <span className={styles.featuredTag}>Latest story</span>
                </div>

                <div className={styles.featuredBody}>
                  <Meta post={featured} />
                  <h3 className={styles.featuredTitle}>{featured.title}</h3>
                  {featured.desc ? (
                    <p className={styles.featuredDesc}>{featured.desc}</p>
                  ) : null}
                  <span className={styles.featuredCta}>
                    Read the story
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </span>
                </div>
              </Link>
            </article>
          </Reveal>
        </section>
      ) : null}

      {grid.length > 0 ? (
        <section className={`${styles.section} container`}>
          <Reveal className={styles.sectionHeader}>
            <div>
              <span className="eyebrow">The latest</span>
              <h2 className={styles.sectionTitle}>More from the journal</h2>
            </div>
            <Link href="/blog" className={`btn btnOutline btnSm ${styles.headerAction}`}>
              View archive
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </Reveal>

          <div className={styles.grid}>
            {grid.map((post, index) => (
              <Reveal key={post._id} delay={Math.min(index * 0.06, 0.3)} y={26}>
                <StoryCard post={post} />
              </Reveal>
            ))}
          </div>
        </section>
      ) : null}

      {numbered.length > 0 ? (
        <section className={`${styles.section} container`}>
          <Reveal className={styles.sectionHeader}>
            <div>
              <span className="eyebrow">The reading list</span>
              <h2 className={styles.sectionTitle}>Recently filed</h2>
            </div>
            <p className={styles.headerNote}>In publication order, newest first.</p>
          </Reveal>

          <ol className={styles.numberedList}>
            {numbered.map((post, index) => (
              <Reveal
                key={post._id}
                as="li"
                delay={Math.min(index * 0.05, 0.25)}
                className={styles.numberedItem}
              >
                <Link href={`/blog/${post._id}`} className={styles.numberedLink}>
                  <span className={styles.number}>
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className={styles.numberedBody}>
                    <span className={styles.numberedMeta}>
                      {formatDate(post.createdAt)}
                      {post.username ? ` · ${getDisplayName(post.username)}` : ""}
                    </span>
                    <span className={styles.numberedTitle}>{post.title}</span>
                  </span>
                  <span className={styles.numberedRead}>
                    {getReadingTime(post.content)} min
                  </span>
                  <ArrowUpRight
                    size={17}
                    className={styles.numberedArrow}
                    aria-hidden="true"
                  />
                </Link>
              </Reveal>
            ))}
          </ol>
        </section>
      ) : null}

      {posts.length === 0 ? (
        <section className={`${styles.section} container`}>
          <div className={styles.empty}>
            <span className="eyebrow">Nothing published yet</span>
            <h2 className={styles.emptyTitle}>The journal is a blank page.</h2>
            <p className={styles.emptyDesc}>
              There are no stories in the archive yet. Sign in and publish the
              opening piece — it will appear here right away.
            </p>
            <div className={styles.emptyActions}>
              <Link href="/blog/create" className="btn btnPrimary">
                <PenLine size={16} aria-hidden="true" />
                Write the first story
              </Link>
              <Link href="/dashboard/login" className="btn btnOutline">
                Sign in
              </Link>
            </div>
          </div>
        </section>
      ) : null}

      <section className={`${styles.section} container`}>
        <Reveal className={styles.sectionHeader}>
          <div>
            <span className="eyebrow">Where to next</span>
            <h2 className={styles.sectionTitle}>Wander the journal</h2>
          </div>
        </Reveal>

        <div className={styles.exploreGrid}>
          {exploreCards.map((card, index) => {
            const Icon = card.icon;
            return (
              <Reveal key={card.href} delay={Math.min(index * 0.07, 0.28)}>
                <Link href={card.href} className={styles.exploreCard}>
                  <span className={styles.exploreIcon}>
                    <Icon size={19} strokeWidth={1.7} aria-hidden="true" />
                  </span>
                  <span className={styles.exploreTitle}>{card.title}</span>
                  <span className={styles.exploreDesc}>{card.desc}</span>
                  <ArrowUpRight
                    size={16}
                    className={styles.exploreArrow}
                    aria-hidden="true"
                  />
                </Link>
              </Reveal>
            );
          })}
        </div>
      </section>

      <JoinCard />
    </>
  );
};

export default Home;
