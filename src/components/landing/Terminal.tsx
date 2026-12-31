import styles from "@/app/landing.module.css";
import { contact, contactCommand, tagline, terminalRows } from "@/lib/profile";

const typed = (delay: number, duration = 0.3) => ({
  animationDelay: `${delay}s`,
  animationDuration: `${duration}s`,
});

function MailIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" className={styles.icon}>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3.5 6.5 12 13l8.5-6.5" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className={styles.icon} style={{ animationDelay: "3.9s" }}>
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.454C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z" />
    </svg>
  );
}

export default function Terminal() {
  const links = [
    { key: "email", href: contact.mailto, text: contact.email, icon: <MailIcon />, delay: 2.75 },
    { key: "linkedin", href: contact.linkedin, text: "linkedin.com/in/juniyadi", icon: <LinkedInIcon />, delay: 3.05 },
  ];

  return (
    <div className={styles.terminal}>
      <div className={styles.titleBar}>
        <span aria-hidden="true" className={styles.dots}>
          <span />
          <span />
          <span />
        </span>
        <span>bash</span>
        <span />
      </div>
      <div className={styles.screen}>
        <div className={`${styles.typed} ${styles.command}`} style={typed(0.1, 0.35)}>
          <span className={styles.prompt}>$</span> whoami
        </div>
        <h1 className={`${styles.typed} ${styles.name}`} style={typed(0.45, 0.4)}>
          Juni Yadi
        </h1>
        <p className={styles.tagline}>{tagline}</p>
        <dl className={styles.facts}>
          {terminalRows.map((row, i) => (
            <div key={row.key} className={`${styles.typed} ${styles.row}`} style={typed(0.85 + i * 0.25)}>
              <dt>{row.key}</dt>
              <dd className={row.strong ? styles.strong : undefined}>{row.value}</dd>
            </div>
          ))}
        </dl>
        <div className={`${styles.typed} ${styles.command} ${styles.commandContact}`} style={typed(2.3, 0.35)}>
          <span className={styles.prompt}>$</span> {contactCommand}
        </div>
        <div>
          {links.map((link) => (
            <div key={link.key} className={`${styles.typed} ${styles.typedLink}`} style={typed(link.delay)}>
              <a href={link.href} className={styles.contactLink}>
                <span className={styles.contactKey}>{link.key}</span>
                <span className={styles.contactValue}>
                  {link.icon}
                  <span>{link.text}</span>
                </span>
              </a>
            </div>
          ))}
        </div>
        <div className={styles.command} aria-hidden="true">
          <span className={styles.prompt}>$</span> <span className={styles.cursor} />
        </div>
      </div>
    </div>
  );
}
