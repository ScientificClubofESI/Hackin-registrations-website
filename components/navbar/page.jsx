"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import logo from "./assets/Group.svg";
import styles from "./Navbar.module.css";
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"], weight: ["400", "700"] });

const links = [
  { label: "Home", href: "#home" },
  { label: "Agenda", href: "#agenda" },
  { label: "Contact Us", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`${styles.navbar} ${scrolled ? styles.scrolled : ""}`}>
      <a href="#home" className={styles.logo} aria-label="HackIN home">
        <Image src={logo} alt="HackIN" priority />
      </a>

      <nav
        id="nav-menu"
        className={`${styles.menu} ${open ? styles.open : ""}`}
        aria-label="Main navigation"
      >
        <ul className={styles.links}>
          {links.map((link) => (
            <li key={link.href}>
              <a href={link.href} onClick={() => setOpen(false)}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href="#register"
          className={`${styles.button} ${styles.buttonMobile}`}
          onClick={() => setOpen(false)}
        >
          Register now
        </a>
      </nav>

      <a href="/register" className={`${styles.button} ${styles.buttonDesktop}`}>
        Register now
      </a>

      <button
        className={styles.burger}
        onClick={() => setOpen((o) => !o)}
        aria-label="Toggle menu"
        aria-expanded={open}
        aria-controls="nav-menu"
      >
        <span />
        <span />
        <span />
      </button>
    </header>
  );
}