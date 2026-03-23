"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./Stats.module.css";

const STATS = [
  { value: 15000, suffix: "+", label: "Happy diners" },
  { value: 12, suffix: "+", label: "Years of excellence" },
  { value: 98, suffix: "%", label: "Would recommend us" },
  { value: 50, suffix: "+", label: "Menu items" },
];

function easeOutExpo(t: number): number {
  return t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
}

function useCountUp(
  end: number,
  duration: number,
  startOn: boolean
): number {
  const [count, setCount] = useState(0);
  const startRef = useRef<number | null>(null);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    if (!startOn || end === 0) return;

    const animate = (timestamp: number) => {
      if (!startRef.current) startRef.current = timestamp;
      const elapsed = timestamp - startRef.current;
      const progress = Math.min(elapsed / duration, 1);
      const eased = easeOutExpo(progress);
      setCount(Math.floor(eased * end));

      if (progress < 1) {
        rafRef.current = requestAnimationFrame(animate);
      }
    };

    rafRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafRef.current);
  }, [end, duration, startOn]);

  return count;
}

export function Stats() {
  const ref = useRef<HTMLElement>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setRevealed(true);
            el.classList.add("revealed");
          }
        });
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      id="stats"
      className={styles.section}
      aria-labelledby="stats-heading"
    >
      <div className={styles.container}>
        <h2 id="stats-heading" className={styles.heading}>
          By the numbers
        </h2>
        <div className={styles.grid}>
          {STATS.map((stat) => (
            <StatItem
              key={stat.label}
              value={stat.value}
              suffix={stat.suffix}
              label={stat.label}
              startOn={revealed}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function StatItem({
  value,
  suffix,
  label,
  startOn,
}: {
  value: number;
  suffix: string;
  label: string;
  startOn: boolean;
}) {
  const count = useCountUp(value, 2000, startOn);

  return (
    <div className={styles.stat}>
      <span className={styles.statValue}>
        {count.toLocaleString()}
        {suffix}
      </span>
      <span className={styles.statLabel}>{label}</span>
    </div>
  );
}
