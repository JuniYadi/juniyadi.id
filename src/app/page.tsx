import type { Metadata } from "next";
import Link from "next/link";
import dayjs from "dayjs";
import { OperatorEnum } from "fusionable/FusionCollection";
import ClusterMap from "@/components/landing/ClusterMap";
import Terminal from "@/components/landing/Terminal";
import { landingMono, landingSans } from "@/lib/fonts";
import { getAllPosts } from "@/lib/posts";
import { certifications, results, topProjects } from "@/lib/profile";
import styles from "./landing.module.css";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  // getAllPosts applies its limit before the filter, so slice after filtering drafts.
  const posts = getAllPosts(0, {
    key: "draft",
    operator: OperatorEnum.EQUALS,
    value: false,
  }).slice(0, 3);

  return (
    <div className={`${styles.landing} ${landingSans.variable} ${landingMono.variable}`}>
      <div className={styles.wrap}>
        <header className={styles.hero}>
          <Terminal />
          <div className={styles.map}>
            <ClusterMap />
          </div>
        </header>

        <div className={styles.sections}>
          <section className={styles.section}>
            <h2>How I help</h2>
            <ul className={styles.columns}>
              {results.map((result) => (
                <li key={result.title} className={styles.result} style={{ borderColor: result.color }}>
                  <h3>{result.title}</h3>
                  <p>{result.detail}</p>
                  <span className={styles.tech}>{result.tech}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className={styles.section}>
            <div className={styles.blogHead}>
              <h2>Side projects</h2>
              <Link href="/projects">All projects</Link>
            </div>
            <ul className={styles.columns}>
              {topProjects.map((project) => (
                <li key={project.name} className={styles.card}>
                  <span aria-hidden="true" className={styles.accent} style={{ background: project.color }} />
                  <h3>{project.name}</h3>
                  <p>{project.headline}</p>
                  <span className={styles.tech}>{project.stack}</span>
                  <a href={project.href} className={styles.repo} aria-label={`${project.name} on GitHub`}>
                    View on GitHub
                  </a>
                </li>
              ))}
            </ul>
          </section>

          <section className={styles.section}>
            <h2>Certifications</h2>
            <ul className={styles.columns}>
              {certifications.map((cert) => (
                <li key={cert.name} className={styles.cert}>
                  <span className={styles.when}>{cert.when}</span>
                  <h3>{cert.name}</h3>
                  <p>{cert.note}</p>
                </li>
              ))}
            </ul>
          </section>

          <section className={styles.section}>
            <div className={styles.blogHead}>
              <h2>Latest Writing</h2>
              <Link href="/blog">All posts</Link>
            </div>
            <ul className={styles.columns}>
              {posts.map((post) => (
                <li key={post.id}>
                  <Link href={`/blog/${post.fields.slug}`} className={styles.post}>
                    <span className={styles.when}>
                      {dayjs(post.fields.date).format("D MMM YYYY")} · {post.fields.category}
                    </span>
                    <span className={styles.postTitle}>{post.fields.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}
