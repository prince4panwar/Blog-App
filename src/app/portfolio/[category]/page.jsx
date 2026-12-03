import React from "react";
import styles from "./page.module.css";
import Button from "../../../components/Button/Button";
import Image from "next/image";
import { items } from "./data.js";
import { notFound } from "next/navigation";

// Generate static routes for all categories
export function generateStaticParams() {
  return Object.keys(items).map((category) => ({
    category,
  }));
}

// Get category data
const getData = (cat) => {
  const data = items[cat];

  if (data) {
    return data;
  }

  notFound();
};

// Category content
const CategoryContent = async ({ params }) => {
  const { category } = await params;
  const data = getData(category);

  return (
    <div className={styles.container}>
      <h2 className={styles.catTitle}>{category}</h2>

      {data.map((item) => (
        <div className={styles.item} key={item.id}>
          <div className={styles.imgContainer}>
            <Image
              className={styles.img}
              fill
              src={item.image}
              alt={item.title}
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>

          <div className={styles.content}>
            <span className={styles.itemMeta}>
              Project {String(item.id).padStart(2, "0")}
            </span>
            <h3 className={styles.title}>{item.title}</h3>
            <p className={styles.desc}>{item.desc}</p>
            <Button text="See More" url="#" />
          </div>
        </div>
      ))}
    </div>
  );
};

// Main category page
const Category = ({ params }) => {
  // `params` is a promise in this Next.js version, so the content component
  // resolves it while Suspense handles the pending state.
  return <CategoryContent params={params} />;
};

export default Category;
