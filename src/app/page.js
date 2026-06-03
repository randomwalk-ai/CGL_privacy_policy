import BackgroundLife from "@/components/BackgroundLife";
import Link from "next/link";
import styles from "./page.module.css";

export default function Home() {
  return (
    <div className={styles.wrapper}>
      {/* Passive Game of Life Canvas Background */}
      <BackgroundLife />

      {/* Main Glass Card Hub */}
      <div className={styles.cardContainer}>
        <div className={styles.card}>
          <div className={styles.logoWrapper}>
            <svg
              className={styles.logoIconLarge}
              viewBox="0 0 100 100"
              fill="none"
            >
              {/* App logo from high-res image */}
              <rect x="2" y="2" width="96" height="96" rx="28" fill="#030303" stroke="rgba(0, 255, 136, 0.15)" strokeWidth="2" />
              
              {/* Row 0 */}
              <rect x="25.5" y="12.5" width="10" height="10" rx="2.5" fill="#090909" stroke="rgba(0, 255, 136, 0.08)" strokeWidth="1" />
              <rect x="38.5" y="12.5" width="10" height="10" rx="2.5" fill="#090909" stroke="rgba(0, 255, 136, 0.08)" strokeWidth="1" />
              <rect x="51.5" y="12.5" width="10" height="10" rx="2.5" fill="var(--primary)" /> {/* (0, 3) ACTIVE */}
              <rect x="64.5" y="12.5" width="10" height="10" rx="2.5" fill="#090909" stroke="rgba(0, 255, 136, 0.08)" strokeWidth="1" />
              
              {/* Row 1 */}
              <rect x="12.5" y="25.5" width="10" height="10" rx="2.5" fill="#090909" stroke="rgba(0, 255, 136, 0.08)" strokeWidth="1" />
              <rect x="25.5" y="25.5" width="10" height="10" rx="2.5" fill="#090909" stroke="rgba(0, 255, 136, 0.08)" strokeWidth="1" />
              <rect x="38.5" y="25.5" width="10" height="10" rx="2.5" fill="#090909" stroke="rgba(0, 255, 136, 0.08)" strokeWidth="1" />
              <rect x="51.5" y="25.5" width="10" height="10" rx="2.5" fill="#090909" stroke="rgba(0, 255, 136, 0.08)" strokeWidth="1" />
              <rect x="64.5" y="25.5" width="10" height="10" rx="2.5" fill="var(--primary)" /> {/* (1, 4) ACTIVE */}
              <rect x="77.5" y="25.5" width="10" height="10" rx="2.5" fill="#090909" stroke="rgba(0, 255, 136, 0.08)" strokeWidth="1" />
              
              {/* Row 2 */}
              <rect x="12.5" y="38.5" width="10" height="10" rx="2.5" fill="#090909" stroke="rgba(0, 255, 136, 0.08)" strokeWidth="1" />
              <rect x="25.5" y="38.5" width="10" height="10" rx="2.5" fill="#090909" stroke="rgba(0, 255, 136, 0.08)" strokeWidth="1" />
              <rect x="38.5" y="38.5" width="10" height="10" rx="2.5" fill="#090909" stroke="rgba(0, 255, 136, 0.08)" strokeWidth="1" />
              <rect x="51.5" y="38.5" width="10" height="10" rx="2.5" fill="#090909" stroke="rgba(0, 255, 136, 0.08)" strokeWidth="1" />
              <rect x="64.5" y="38.5" width="10" height="10" rx="2.5" fill="#090909" stroke="rgba(0, 255, 136, 0.08)" strokeWidth="1" />
              <rect x="77.5" y="38.5" width="10" height="10" rx="2.5" fill="var(--primary)" /> {/* (2, 5) ACTIVE */}
              
              {/* Row 3 */}
              <rect x="12.5" y="51.5" width="10" height="10" rx="2.5" fill="#090909" stroke="rgba(0, 255, 136, 0.08)" strokeWidth="1" />
              <rect x="25.5" y="51.5" width="10" height="10" rx="2.5" fill="var(--primary)" /> {/* (3, 1) ACTIVE */}
              <rect x="38.5" y="51.5" width="10" height="10" rx="2.5" fill="#090909" stroke="rgba(0, 255, 136, 0.08)" strokeWidth="1" />
              <rect x="51.5" y="51.5" width="10" height="10" rx="2.5" fill="#090909" stroke="rgba(0, 255, 136, 0.08)" strokeWidth="1" />
              <rect x="64.5" y="51.5" width="10" height="10" rx="2.5" fill="var(--primary)" /> {/* (3, 4) ACTIVE */}
              <rect x="77.5" y="51.5" width="10" height="10" rx="2.5" fill="#090909" stroke="rgba(0, 255, 136, 0.08)" strokeWidth="1" />
              
              {/* Row 4 */}
              <rect x="12.5" y="64.5" width="10" height="10" rx="2.5" fill="#090909" stroke="rgba(0, 255, 136, 0.08)" strokeWidth="1" />
              <rect x="25.5" y="64.5" width="10" height="10" rx="2.5" fill="#090909" stroke="rgba(0, 255, 136, 0.08)" strokeWidth="1" />
              <rect x="38.5" y="64.5" width="10" height="10" rx="2.5" fill="var(--primary)" /> {/* (4, 2) ACTIVE */}
              <rect x="51.5" y="64.5" width="10" height="10" rx="2.5" fill="#090909" stroke="rgba(0, 255, 136, 0.08)" strokeWidth="1" />
              <rect x="64.5" y="64.5" width="10" height="10" rx="2.5" fill="#090909" stroke="rgba(0, 255, 136, 0.08)" strokeWidth="1" />
              <rect x="77.5" y="64.5" width="10" height="10" rx="2.5" fill="#090909" stroke="rgba(0, 255, 136, 0.08)" strokeWidth="1" />
              
              {/* Row 5 */}
              <rect x="25.5" y="77.5" width="10" height="10" rx="2.5" fill="#090909" stroke="rgba(0, 255, 136, 0.08)" strokeWidth="1" />
              <rect x="38.5" y="77.5" width="10" height="10" rx="2.5" fill="#090909" stroke="rgba(0, 255, 136, 0.08)" strokeWidth="1" />
              <rect x="51.5" y="77.5" width="10" height="10" rx="2.5" fill="var(--primary)" /> {/* (5, 3) ACTIVE */}
              <rect x="64.5" y="77.5" width="10" height="10" rx="2.5" fill="#090909" stroke="rgba(0, 255, 136, 0.08)" strokeWidth="1" />

              {/* Glowing Tiny Dots inside cells */}
              <circle cx="43.5" cy="30.5" r="1.2" fill="var(--primary)" opacity="0.75" /> {/* (1, 2) */}
              <circle cx="82.5" cy="30.5" r="1.2" fill="var(--primary)" opacity="0.75" /> {/* (1, 5) */}
              <circle cx="17.5" cy="56.5" r="1.2" fill="var(--primary)" opacity="0.75" /> {/* (3, 0) */}
              <circle cx="17.5" cy="69.5" r="1.2" fill="var(--primary)" opacity="0.75" /> {/* (4, 0) */}
              <circle cx="82.5" cy="69.5" r="1.2" fill="var(--primary)" opacity="0.75" /> {/* (4, 5) */}

              {/* Glowing Tiny Stars scattered around outside */}
              <circle cx="41.0" cy="9.0" r="1.2" fill="var(--primary)" opacity="0.6" />
              <circle cx="62.5" cy="9.5" r="1.2" fill="var(--primary)" opacity="0.6" />
              <circle cx="9.0" cy="20.0" r="1.2" fill="var(--primary)" opacity="0.6" />
              <circle cx="88.0" cy="20.0" r="1.2" fill="var(--primary)" opacity="0.6" />
              <circle cx="36.0" cy="91.0" r="1.2" fill="var(--primary)" opacity="0.6" />
              <circle cx="13.0" cy="81.5" r="1.2" fill="var(--primary)" opacity="0.6" />
              <circle cx="86.0" cy="81.5" r="1.2" fill="var(--primary)" opacity="0.6" />
            </svg>
          </div>

          <h1 className={styles.title}>
            Life <span className={styles.accent}>Lab</span>
          </h1>
          <p className={styles.subtitle}>
            Random Walk AI
          </p>

          <p className={styles.description}>
            Explore complex, organic, and self-replicating systems. Life Lab is a cellular automata 
            mobile application that runs Conway&apos;s Game of Life entirely locally on your device.
          </p>

          <div className={styles.actions}>
            <a href="mailto:support@randomwalk.ai" className={styles.primaryBtn}>
              Contact Support
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
