import React from "react";
import styles from "./page.module.css";
import Image from "next/image";
import Button from "../../components/Button/Button";

const About = () => {
  return (
    <div className={`${styles.container} container`}>
      <div className={styles.imgContainer}>
        <Image
          src="https://plus.unsplash.com/premium_photo-1791976785052-ed9c3dfac898?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
          fill={true}
          alt="The studio at work"
          className={styles.img}
          sizes="100vw"
          priority
        />
        <div className={styles.imgOverlay} aria-hidden="true" />
        <div className={styles.imgText}>
          <span className={styles.imgEyebrow}>About the studio</span>
          <h1 className={styles.imgTitle}>Digital storytellers</h1>
          <h2 className={styles.imgDesc}>
            Handcrafting award winning digital experiences
          </h2>
        </div>
      </div>

      <div className={styles.textContainer}>
        <div className={styles.item}>
          <span className="eyebrow">Who we are</span>
          <h2 className={styles.title}>A small team with long attention spans</h2>
          <p className={styles.desc}>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Ducimus
            quae dolor, optio voluptatibus magnam iure esse tempora beatae. A
            suscipit eos. Animi quibusdam c um omnis officiis voluptatum quo ea
            eveniet? Lorem ipsum dolor sit amet consectetur adipisicing elit.
            Ducimus quae dolor, optio voluptatibus magnam iure esse tempora
            beatae, a suscipit eos. Animi quibusdam cum omnis officiis
            <br />
            <br />
            voluptatum quo ea eveniet? Lorem ipsum dolor sit amet consectetur
            adipisicing elit. Ducimus quae dolor, optio voluptatibus magnam iure
            esse tempora beatae, a suscipit eos. Animi quibusdam cum omnis
            officiis voluptatum quo ea eveniet?
          </p>
        </div>

        <div className={styles.item}>
          <span className="eyebrow">What we do</span>
          <h2 className={styles.title}>Design, build, refine — repeat</h2>
          <p className={styles.desc}>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Ducimus
            quae dolor, optio voluptatibus magnam iure esse tempora beatae, a
            suscipit eos. Animi quibusdam cum omnis officiis voluptatum quo ea
            eveniet? Lorem ipsum dolor sit amet consectetur adipisicing elit.
          </p>

          <ul className={styles.list}>
            <li>Creative illustrations</li>
            <li>Dynamic websites</li>
            <li>Fast and handy</li>
            <li>Mobile apps</li>
          </ul>

          <Button url="/contact" text="Contact" />
        </div>
      </div>
    </div>
  );
};

export default About;
