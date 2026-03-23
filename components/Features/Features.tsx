"use client";

import Image from "next/image";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import styles from "./Features.module.css";

const FEATURES = [
  {
    id: "fresh",
    title: "Fresh ingredients, daily",
    body: "We source locally and seasonally. Every dish is built on produce that arrived today, with proteins and grains selected for taste and sustainability.",
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&q=85",
    alt: "Fresh salad bowl with vibrant vegetables and herbs",
  },
  {
    id: "crafted",
    title: "Artisan cooking, every time",
    body: "Our chefs bring years of experience from fine-dining kitchens. Each plate is composed with care, balancing flavor, texture, and visual appeal.",
    image: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=800&q=85",
    alt: "Chef preparing a gourmet dish in a professional kitchen",
  },
  {
    id: "atmosphere",
    title: "Warm, relaxed atmosphere",
    body: "Whether you are with family, colleagues, or on a date, our space is designed for comfort. No stuffiness, no rush - just good food and good company.",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=85",
    alt: "Cozy restaurant interior with warm lighting and tables",
  },
];

export function Features() {
  const ref = useScrollReveal<HTMLElement>();

  return (
    <section
      ref={ref}
      id="features"
      className={styles.section}
      aria-labelledby="features-heading"
    >
      <div className={styles.container}>
        <h2 id="features-heading" className={styles.heading}>
          Why diners love us
        </h2>
        <p className={styles.subhead}>
          From ingredients to ambiance, we focus on what makes a meal memorable.
        </p>

        <div className={styles.featureList}>
          {FEATURES.map((feature, i) => (
            <article
              key={feature.id}
              className={`${styles.feature} ${i % 2 === 1 ? styles.featureAlt : ""}`}
              style={{ transitionDelay: `${i * 0.12}s` }}
            >
              <div className={styles.featureImageWrap}>
                <Image
                  src={feature.image}
                  alt={feature.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className={styles.featureImage}
                />
              </div>
              <div className={styles.featureContent}>
                <h3 className={styles.featureTitle}>{feature.title}</h3>
                <p className={styles.featureBody}>{feature.body}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
