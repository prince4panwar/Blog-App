import React from "react";
import styles from "./page.module.css";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

const galleries = [
  {
    href: "/portfolio/illustrations",
    title: "Illustrations",
    meta: "Drawings & visual notes",
    image: "/illustration.png",
  },
  {
    href: "/portfolio/websites",
    title: "Websites",
    meta: "Sites, storefronts, editorial",
    image: "/websites.jpg",
  },
  {
    href: "/portfolio/applications",
    title: "Applications",
    meta: "Products & tools",
    image: "/apps.jpg",
  },
];

const Portfolio = () => {
  return (
    <div className={styles.container}>
      <h2 className={styles.selectTitle}>Choose a gallery</h2>

      <div className={styles.items}>
        {galleries.map((gallery) => (
          <Link key={gallery.href} href={gallery.href} className={styles.item}>
            <Image
              src={gallery.image}
              alt={gallery.title}
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              className={styles.image}
            />
            <span className={styles.overlay} aria-hidden="true" />
            <span className={styles.itemBody}>
              <span className={styles.itemMeta}>{gallery.meta}</span>
              <span className={styles.title}>{gallery.title}</span>
            </span>
            <ArrowUpRight
              size={18}
              className={styles.itemArrow}
              aria-hidden="true"
            />
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Portfolio;
