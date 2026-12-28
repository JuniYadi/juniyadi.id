import type { Metadata } from "next";
import { landingMono, landingSans } from "@/lib/fonts";
import resume from "./resume.json";
import styles from "./about.module.css";

const title = "About Juni Yadi: Lead DevOps Engineer Resume (AWS, Kubernetes)";
const description =
  "Resume of Juni Yadi, Lead DevOps Engineer in Indonesia (UTC+7): AWS, Kubernetes and Terraform experience, projects, skills, certifications and education.";
const url = "https://www.juniyadi.id/about";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: {
    title,
    description,
    url,
    siteName: "Juni Yadi",
    type: "profile",
    images: ["/profile-white.jpg"],
  },
};

const pdf = "/resume/Resume-JuniYadi.pdf";

export default function AboutPage() {
  const { profile, summary, experience, projects, skills, certifications, education, languages } = resume;
  const { contact } = profile;

  return (
    <div className={`dark ${landingSans.variable} ${landingMono.variable} ${styles.about}`}>
      <div className={styles.wrap}>
        <header className={styles.header}>
          <h1>{profile.name}</h1>
          <p className={styles.role}>
            {profile.title} · {profile.focus}
          </p>
          <p className={styles.muted}>{profile.location}</p>
          <ul className={styles.facts}>
            {profile.availability.map((fact) => (
              <li key={fact}>{fact}</li>
            ))}
          </ul>
          <div className={styles.links}>
            <a href={pdf} download className={styles.button}>
              Download PDF
            </a>
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
            <a href={contact.linkedin} rel="me noopener noreferrer" target="_blank">
              LinkedIn
            </a>
            <a href={contact.github} rel="me noopener noreferrer" target="_blank">
              GitHub
            </a>
          </div>
        </header>

        <section className={styles.section}>
          <h2>Summary</h2>
          {summary.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </section>

        <section className={styles.section}>
          <h2>Experience</h2>
          {experience.map((job) => (
            <article key={`${job.title} ${job.period}`} className={styles.job}>
              <h3>{job.title}</h3>
              <p className={styles.meta}>
                {job.company} · <span>{job.period}</span>
              </p>
              <ul>
                {job.responsibilities.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </section>

        <section className={styles.section}>
          <h2>Projects</h2>
          {projects.map((project) => (
            <article key={project.title} className={styles.project}>
              <h3>{project.title}</h3>
              <p className={styles.meta}>{project.technologies}</p>
              <p>{project.description}</p>
              {project.link && (
                <a href={project.link} target="_blank" rel="noopener noreferrer">
                  {project.link.replace("https://", "")}
                </a>
              )}
            </article>
          ))}
        </section>

        <section className={styles.section}>
          <h2>Skills</h2>
          <dl className={styles.skills}>
            {skills.map((group) => (
              <div key={group.category}>
                <dt>{group.category}</dt>
                <dd>{group.items}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className={styles.section}>
          <h2>Certifications</h2>
          <ul className={styles.plain}>
            {certifications.map((cert) => (
              <li key={cert.title}>
                <strong>{cert.title}</strong>
                <span>{cert.date}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className={styles.section}>
          <h2>Education</h2>
          <ul className={styles.plain}>
            {education.map((item) => (
              <li key={item.degree}>
                <strong>{item.degree}</strong>
                <span>
                  {item.university} · {item.period}
                </span>
              </li>
            ))}
          </ul>
        </section>

        <section className={styles.section}>
          <h2>Languages</h2>
          <p>{languages.join(" · ")}</p>
        </section>
      </div>
    </div>
  );
}
