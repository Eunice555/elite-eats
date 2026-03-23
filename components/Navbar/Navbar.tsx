"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import styles from "./Navbar.module.css";

const NAV_LINKS = [
  { href: "#features", label: "Features" },
  { href: "#showcase", label: "Showcase" },
  { href: "#stats", label: "Stats" },
  { href: "#cta", label: "Reserve" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_LINKS.map((l) => l.href.slice(1)).filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.3, rootMargin: "-20% 0px -60% 0px" }
    );
    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const handleLinkClick = () => setIsOpen(false);

  return (
    <header
      className={`${styles.navbar} ${isScrolled ? styles.scrolled : ""}`}
      role="banner"
    >
      <div className={styles.container}>
        <Link href="#" className={styles.brand} onClick={handleLinkClick}>
          <span className={styles.brandName}>Elite</span>
          <span className={styles.brandAccent}>Eats</span>
        </Link>

        <nav className={styles.nav} aria-label="Primary navigation">
          <ul className={styles.navList}>
            {NAV_LINKS.map(({ href, label }) => (
              <li key={href}>
                <a
                  href={href}
                  className={`${styles.navLink} ${activeSection === href.slice(1) ? styles.active : ""}`}
                  onClick={handleLinkClick}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <Link
          href="#cta"
          className={styles.cta}
          onClick={handleLinkClick}
        >
          Reserve a table
        </Link>

        <button
          type="button"
          className={styles.menuToggle}
          aria-expanded={isOpen}
          aria-controls="mobileMenu"
          aria-label="Toggle menu"
          onClick={() => setIsOpen(!isOpen)}
        >
          <span className={`${styles.hamburger} ${isOpen ? styles.open : ""}`} />
          <span className={`${styles.hamburger} ${isOpen ? styles.open : ""}`} />
          <span className={`${styles.hamburger} ${isOpen ? styles.open : ""}`} />
        </button>
      </div>

      <div
        id="mobileMenu"
        className={`${styles.mobileMenu} ${isOpen ? styles.mobileOpen : ""}`}
        aria-hidden={!isOpen}
      >
        <nav className={styles.mobileNav} aria-label="Mobile navigation">
          <ul className={styles.mobileList}>
            {NAV_LINKS.map(({ href, label }) => (
              <li key={href}>
                <a
                  href={href}
                  className={styles.mobileLink}
                  onClick={handleLinkClick}
                >
                  {label}
                </a>
              </li>
            ))}
            <li>
              <Link
                href="#cta"
                className={styles.mobileCta}
                onClick={handleLinkClick}
              >
                Reserve a table
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
