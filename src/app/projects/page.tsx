import type { Metadata } from "next";
import { landingMono, landingSans } from "@/lib/fonts";
import { otherProjects, topProjects } from "@/lib/profile";
import styles from "../landing.module.css";

export const metadata: Metadata = {
  title: "Projects | Juni Yadi",
  description: "Projects by Juni Yadi: container security, AI coding tools, infrastructure and web apps.",
  alternates: { canonical: "/projects" },
};

const tint = (color: string) => ({ color, borderColor: color });

export default function ProjectsPage() {
  return (
    <div className={`${styles.landing} ${landingSans.variable} ${landingMono.variable}`}>
      <div className={styles.wrap}>
        <div className={`${styles.sections} ${styles.solo}`}>
          <section className={styles.section}>
            <h1 className={styles.pageTitle}>All projects</h1>
            {topProjects.map((project) => (
              <article key={project.name} className={styles.project}>
                <div className={styles.projectHead}>
                  <span aria-hidden="true" className={styles.accent} style={{ background: project.color }} />
                  <h2>{project.name}</h2>
                  <div className={styles.meta}>
                    <span className={styles.pill} style={tint(project.color)}>
                      {project.category}
                    </span>
                    <span className={styles.stack}>{project.stack}</span>
                    <a href={project.href} className={styles.repo}>
                      {project.href.replace("https://", "")}
                    </a>
                  </div>
                </div>
                <div>
                  <p className={styles.headline}>{project.headline}</p>
                  <ul className={styles.points}>
                    {project.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </section>

          <section className={styles.section}>
            <h2>Also built</h2>
            <ul className={styles.also}>
              {otherProjects.map((project) => (
                <li key={project.name}>
                  <div className={styles.alsoName}>{project.name}</div>
                  <p>
                    {project.description}
                    {project.href && (
                      <>
                        {" "}
                        <a href={project.href} aria-label={`Visit ${project.name}`}>
                          Visit
                        </a>
                      </>
                    )}
                    {project.repo && (
                      <>
                        {" "}
                        <a href={project.repo} aria-label={`${project.name} on GitHub`}>
                          GitHub
                        </a>
                      </>
                    )}
                  </p>
                  <div className={styles.alsoTag}>
                    <span className={styles.pill} style={tint(project.color)}>
                      {project.category}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}
