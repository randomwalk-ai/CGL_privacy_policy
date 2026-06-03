"use client";

import styles from "./privacy.module.css";

export default function PrivacyPolicy() {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className={styles.wrapper}>
      <article className={styles.article}>
        {/* Header Block */}
        <header className={styles.header}>
          <div className={styles.topRow}>
            <span className={styles.badge}>Legal Document</span>
            <button onClick={handlePrint} className={styles.printBtn} title="Print Privacy Policy">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="6 9 6 2 18 2 18 9" />
                <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
                <rect x="6" y="14" width="12" height="8" />
              </svg>
              <span>Print Page</span>
            </button>
          </div>
          
          <h1 className={styles.title}>Privacy Policy</h1>
          
          <div className={styles.metadataGrid}>
            <div className={styles.metaCard}>
              <span className={styles.metaLabel}>Company</span>
              <span className={styles.metaValue}>Random Walk AI</span>
            </div>
            <div className={styles.metaCard}>
              <span className={styles.metaLabel}>App Name</span>
              <span className={styles.metaValue}>Life Lab</span>
            </div>
            <div className={styles.metaCard}>
              <span className={styles.metaLabel}>Effective Date</span>
              <span className={styles.metaValue}>01-04-2026</span>
            </div>
            <div className={styles.metaCard}>
              <span className={styles.metaLabel}>Approved By</span>
              <span className={styles.metaValue}>Executive Team</span>
            </div>
          </div>
        </header>

        <hr className={styles.divider} />

        {/* Content Block */}
        <main className={styles.content}>
          <section className={styles.section}>
            <h2>1. Purpose</h2>
            <p>
              The purpose of this Privacy Policy is to communicate Random Walk’s commitment to protecting 
              personal information of users, customers, and third parties. It ensures compliance with 
              global privacy laws such as GDPR, CCPA, and other applicable data protection regulations.
            </p>
          </section>

          <section className={styles.section}>
            <h2>2. Scope</h2>
            <p>This policy applies to:</p>
            <ul>
              <li>All data collected, processed, or stored by the Life Lab mobile application.</li>
              <li>Employees, contractors, and third-party processors handling data for Random Walk AI.</li>
              <li>All systems, applications, and platforms where data resides.</li>
            </ul>
          </section>

          <section className={styles.section}>
            <h2>3. Definitions</h2>
            <ul className={styles.defList}>
              <li>
                <strong>Personal Data:</strong> Any information relating to an identified or identifiable individual.
              </li>
              <li>
                <strong>Data Subject:</strong> An individual whose personal data is processed.
              </li>
              <li>
                <strong>Processing:</strong> Any operation performed on data (collection, storage, use, transfer, deletion).
              </li>
              <li>
                <strong>Controller / Processor:</strong> Roles defined under GDPR describing data ownership and processing responsibilities.
              </li>
            </ul>
          </section>

          <hr className={styles.sectionDivider} />

          <section className={styles.section}>
            <h2>4. Policy Statements</h2>

            <div className={styles.subSection}>
              <h3>4.1 Data Collection</h3>
              <p>
                The Life Lab Android game operates entirely locally on your device. The app does not collect, 
                transmit, or store any personal data (such as names, emails, IP addresses, location data, or device identifiers). 
                We only save non-personal gameplay progress and high scores locally on your device via shared preferences.
              </p>
            </div>

            <div className={styles.subSection}>
              <h3>4.2 Data Usage</h3>
              <p>
                Local data (high scores, tutorial states) is used solely to enhance your local gaming experience. 
                No personal data is used or analyzed, as none is collected.
              </p>
            </div>

            <div className={styles.subSection}>
              <h3>4.3 Data Sharing</h3>
              <p>
                We do not share, sell, rent, or distribute any personal data to third parties. Sharing gameplay 
                stats (e.g., using the in-game share button) is initiated entirely by you and uses standard system 
                share sheets locally.
              </p>
            </div>

            <div className={styles.subSection}>
              <h3>4.4 Data Retention</h3>
              <p>
                Non-personal gameplay progress is stored locally on your device and will be retained until you 
                clear the app cache, uninstall the game, or manually reset the score in settings.
              </p>
            </div>

            <div className={styles.subSection}>
              <h3>4.5 Data Security</h3>
              <p>
                Although no personal data is collected or transmitted, we follow industry best practices to 
                secure local storage configuration.
              </p>
            </div>

            <div className={styles.subSection}>
              <h3>4.6 Data Subject Rights</h3>
              <p>
                As no personal data is collected, stored, or processed by Random Walk AI for Life Lab, rights 
                such as deletion, rectification, or access are fully realized by uninstalling the application or 
                resetting data locally.
              </p>
            </div>

            <div className={styles.subSection}>
              <h3>4.7 Children&apos;s Privacy</h3>
              <p>
                Life Lab does not knowingly collect any personal information from children. If you believe a 
                child has provided us with personal information, please contact us.
              </p>
            </div>

            <div className={styles.subSection}>
              <h3>4.8 Breach Notification</h3>
              <p>
                Since the application processes no personal data and has no backend server storing user information, 
                the risk of a personal data breach is non-existent. However, we maintain standard incident 
                response protocols.
              </p>
            </div>
          </section>

          <hr className={styles.sectionDivider} />

          <section className={styles.section}>
            <h2>5. Roles & Responsibilities</h2>
            <ul>
              <li><strong>Data Protection Officer (DPO):</strong> Ensures compliance with privacy regulations.</li>
              <li><strong>IT & Security Teams:</strong> Maintain security of systems and deployment pipelines.</li>
              <li><strong>Employees:</strong> Handle user support inquiries responsibly and report incidents immediately.</li>
            </ul>
          </section>

          <section className={styles.section}>
            <h2>6. Monitoring & Compliance</h2>
            <p>
              Privacy audits of our software products will be conducted annually. Non-compliance will be escalated 
              to executive management.
            </p>
          </section>

          <section className={styles.section}>
            <h2>7. Enforcement</h2>
            <p>
              Violation of this policy may result in disciplinary action, termination, or legal penalties.
            </p>
          </section>

          <section className={styles.section}>
            <h2>8. Review & Maintenance</h2>
            <p>
              This Privacy Policy will be reviewed annually and updated to reflect evolving legal, regulatory, 
              and contractual obligations.
            </p>
          </section>
        </main>

        <hr className={styles.divider} />

        {/* Footer Contact Info */}
        <footer className={styles.footer}>
          <h3>Contact Us</h3>
          <p>
            For any questions or inquiries, please contact the <strong>Random Walk AI</strong> support team.
          </p>
          <a href="mailto:support@randomwalk.ai" className={styles.contactLink}>
            support@randomwalk.ai
          </a>
        </footer>
      </article>
    </div>
  );
}
