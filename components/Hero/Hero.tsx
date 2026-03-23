"use client";

import Link from "next/link";
import styles from "./Hero.module.css";

export function Hero() {
  return (
    <section id="hero" className={styles.hero} aria-labelledby="hero-heading">
      <div className={styles.videoWrap}>
        <video
          className={styles.video}
          autoPlay
          muted
          loop
          playsInline
          poster="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1920&q=85"
          aria-hidden
        >
          <source
            src="https://videos.pexels.com/video-files/3335237/3335237-sd_640_360_25fps.mp4"
            type="video/mp4"
          />
        </video>
        <div className={styles.tint} />
      </div>
      <div className={styles.content}>
        <div className={styles.inner}>
          <div className={styles.accent} aria-hidden />
          <p className={styles.subhead}>Fine dining, made accessible</p>
          <h1 id="hero-heading" className={styles.headline}>
            Experience taste, comfort and quality in every dish
          </h1>
          <p className={styles.body}>
            From chef-crafted mains to seasonal specials, we bring artisan
            cooking to your table. Whether you are here for a quick lunch or a
            relaxed dinner, every bite delivers.
          </p>
          <div className={styles.actions}>
            <Link href="#cta" className={styles.ctaPrimary}>
              Reserve a table
            </Link>
            <Link href="#features" className={styles.ctaSecondary}>
              Explore our menu
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
