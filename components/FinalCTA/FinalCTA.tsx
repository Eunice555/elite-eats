"use client";

import Link from "next/link";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import styles from "./FinalCTA.module.css";

export function FinalCTA() {
  const ref = useScrollReveal<HTMLElement>();

  return (
    <section
      ref={ref}
      id="cta"
      className={styles.section}
      aria-labelledby="cta-heading"
    >
      <div className={styles.container}>
        <h2 id="cta-heading" className={styles.heading}>
          Ready for a memorable meal?
        </h2>
        <p className={styles.subhead}>
          Reserve your table or call us for same-day availability. We cannot
          wait to welcome you.
        </p>
        <div className={styles.actions}>
          <a
            href="tel:+1234567890"
            className={styles.ctaPrimary}
            aria-label="Call to reserve a table"
          >
            Reserve a table
          </a>
          <Link href="#features" className={styles.ctaSecondary}>
            View menu
          </Link>
        </div>
      </div>
    </section>
  );
}
