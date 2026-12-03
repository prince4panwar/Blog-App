import React from "react";
import styles from "./page.module.css";
import Image from "next/image";
import Button from "../../components/Button/Button";

export const metadata = {
  title: "Contact",
  description: "Get in touch with the Writely studio.",
};

const Contact = () => {
  return (
    <div className={`${styles.container} container`}>
      <header className={styles.header}>
        <span className="eyebrow">Say hello</span>
        <h1 className={styles.title}>Let&apos;s keep in touch</h1>
        <p className={styles.lead}>
          Questions about a story, a collaboration, or just a note about the
          design? We read everything.
        </p>
      </header>

      <div className={styles.content}>
        <div className={styles.imgContainer}>
          <Image
            src="/contact.png"
            alt="Illustration of a conversation"
            fill={true}
            className={styles.image}
            sizes="(max-width: 860px) 100vw, 50vw"
          />
        </div>

        <form className={styles.form}>
          <div className={styles.field}>
            <label className={styles.label} htmlFor="contact-name">
              Name
            </label>
            <input
              id="contact-name"
              type="text"
              name="name"
              placeholder="Your name"
              className={styles.input}
              autoComplete="name"
            />
          </div>

          <div className={styles.field}>
            <label className={styles.label} htmlFor="contact-email">
              Email
            </label>
            <input
              id="contact-email"
              type="email"
              name="email"
              placeholder="you@studio.com"
              className={styles.input}
              autoComplete="email"
            />
          </div>

          <div className={styles.field}>
            <label className={styles.label} htmlFor="contact-message">
              Message
            </label>
            <textarea
              id="contact-message"
              name="message"
              className={styles.textArea}
              placeholder="Tell us what is on your mind"
              cols="30"
              rows="6"
            ></textarea>
          </div>

          <div className={styles.actions}>
            <Button url="#" text="Send message" />
          </div>
        </form>
      </div>
    </div>
  );
};

export default Contact;
