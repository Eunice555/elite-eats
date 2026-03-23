"use client";

import Image from "next/image";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import styles from "./Showcase.module.css";

export function Showcase() {
  const ref = useScrollReveal<HTMLElement>();

  return (
    <section
      ref={ref}
      id="showcase"
      className={styles.section}
      aria-labelledby="showcase-heading"
    >
      <div className={styles.container}>
        <h2 id="showcase-heading" className={styles.heading}>
          Every dish tells a story
        </h2>
        <p className={styles.subhead}>
          Our signature plates, plated with care and meant to be savored.
        </p>
        <div className={styles.visualWrap}>
          <div className={styles.imageWrap}>
            <Image
              src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=1200&q=85"
              alt="Artfully plated gourmet dish with fresh ingredients and elegant presentation"
              fill
              sizes="(max-width: 768px) 100vw, 100vw"
              priority={false}
            />
          </div>
          <div className={styles.accent} aria-hidden />
        </div>
      </div>
    </section>
  );
}
