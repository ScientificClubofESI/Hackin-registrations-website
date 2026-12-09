import Image from "next/image";
import { Outfit } from "next/font/google";

import { REGISTRATIONS_CLOSED } from "@/lib/registration-status";
import ellipse from "./assets/Ellipse 7.png";
import HeroLogo3D from "./HeroLogo3D";
import styles from "./Hero.module.css";

const outfit = Outfit({ subsets: ["latin"], weight: ["400", "500", "600"] });

function CalendarIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="3" y="5" width="18" height="16" rx="3" stroke="currentColor" strokeWidth="1.8" />
      <path d="M3 10h18M8 3v4M16 3v4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="8" cy="14" r="1" fill="currentColor" />
      <circle cx="12" cy="14" r="1" fill="currentColor" />
      <circle cx="16" cy="14" r="1" fill="currentColor" />
      <circle cx="8" cy="18" r="1" fill="currentColor" />
      <circle cx="12" cy="18" r="1" fill="currentColor" />
    </svg>
  );
}

function PinIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="10" r="2.6" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}

export default function Hero() {
  return (
    <section id="home" className={`${styles.hero} ${outfit.className} `}>
      <Image src={ellipse} alt="" className={styles.ellipse} aria-hidden="true" />

      <div className={`${styles.content} relative z-[1] max-w-[640px] ml-4 lg:ml-10 ${styles.heroStagger}`}>

        <h1 className={styles.title}>
          <span>
            <span className={styles.accent}>BUILD</span> something and
          </span>
          <span>
            <span className={styles.accent}>MEET</span> everyone.
          </span>
        </h1>

        <p className={styles.description}>
          Three days to solve a real problem with a team of five, with mentors,
          workshops and midnight snacks on your side. Open to every CSE member,
          from first timers to veterans.
        </p>

        <ul className={styles.info}>
          <li>
            <CalendarIcon />
            <span>10-12 December 2026</span>
          </li>
          <li>
            <PinIcon />
            <span>Esi Algiers</span>
          </li>
        </ul>

        {REGISTRATIONS_CLOSED ? (
          <span
            className={`${styles.button} ${styles.buttonClosed}`}
            aria-disabled="true"
          >
            Registrations Closed
          </span>
        ) : (
          <a href="/register" className={styles.button}>
            Register now
          </a>
        )}
      </div>

      <div className={styles.visual}>
        <HeroLogo3D />
      </div>
    </section>
  );
}