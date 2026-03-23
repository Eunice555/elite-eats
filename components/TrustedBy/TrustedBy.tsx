"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";
import styles from "./TrustedBy.module.css";

const LOGOS = [
  { name: "Food & Wine", width: 120 },
  { name: "Michelin Guide", width: 110 },
  { name: "Eater", width: 90 },
  { name: "Zagat", width: 100 },
];

export function TrustedBy() {
  const ref = useScrollReveal<HTMLElement>();

  return (
    <section
      ref={ref}
      id="trusted-by"
      className={styles.section}
      aria-labelledby="trusted-heading"
    >
      <div className={styles.container}>
        <p id="trusted-heading" className={styles.label}>
          Trusted by food lovers everywhere
        </p>
        <div className={styles.logoWrap}>
          <div className={styles.marquee}>
            {[...LOGOS, ...LOGOS].map((logo, i) => (
              <div key={i} className={styles.logoItem}>
                <span className={styles.logoText}>{logo.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
