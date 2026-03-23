"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import styles from "./MobileCTA.module.css";

export function MobileCTA() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("hero");
    if (!hero) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          setVisible(!e.isIntersecting);
        });
      },
      { threshold: 0.1, rootMargin: "0px" }
    );
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      className={`${styles.bar} ${visible ? styles.visible : ""}`}
      role="complementary"
    >
      <Link href="#cta" className={styles.cta}>
        Reserve a table
      </Link>
    </div>
  );
}
