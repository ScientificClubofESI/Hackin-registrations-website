"use client";

import { useEffect, useState } from "react";
import NavbarLogo from "./NavbarLogo";
import styles from "./Navbar.module.css";
import { Inter } from "next/font/google";
import { REGISTRATIONS_CLOSED } from "@/lib/registration-status";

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
        <NavbarLogo />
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
        {REGISTRATIONS_CLOSED ? (
          <span
            className={`${styles.button} ${styles.buttonClosed} ${styles.buttonMobile}`}
            aria-disabled="true"
          >
            Registrations Closed
          </span>
        ) : (
          <a
            href="/register"
            className={`${styles.button} ${styles.buttonMobile}`}
            onClick={() => setOpen(false)}
          >
            Register now
          </a>
        )}
      </nav>

      {REGISTRATIONS_CLOSED ? (
        <span
          className={`${styles.button} ${styles.buttonClosed} ${styles.buttonDesktop}`}
          aria-disabled="true"
        >
          Registrations Closed
        </span>
      ) : (
        <a href="/register" className={`${styles.button} ${styles.buttonDesktop}`}>
          Register now
        </a>
      )}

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