import type { Metadata } from "next";
import { JetBrains_Mono, Sora } from "next/font/google";
import Link from "next/link";
import dayjs from "dayjs";
import { OperatorEnum } from "fusionable/FusionCollection";
import ClusterMap from "@/components/landing/ClusterMap";
import Terminal from "@/components/landing/Terminal";
import { getAllPosts } from "@/lib/posts";
import {
  certifications,
  otherProjects,
  projectsIntro,
  results,
  topProjects,
} from "@/lib/profile";
import styles from "./landing.module.css";

const sans = Sora({ subsets: ["latin"], weight: ["400", "700", "800"], variable: "--font-landing" });
const mono = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-landing-mono" });

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const tint = (color: string) => ({ color, borderColor: color });

export default function Home() {
  // getAllPosts applies its limit before the filter, so slice after filtering drafts.
  const posts = getAllPosts(0, {
    key: "draft",
    operator: OperatorEnum.EQUALS,
    value: false,
  }).slice(0, 3);

  return (
    <div className={`${styles.landing} ${sans.variable} ${mono.variable}`}>
      <div className={styles.wrap}>
        <header className={styles.hero}>
          <Terminal />
          <div className={styles.map}>
            <ClusterMap />
          </div>
        </header>

        <div className={styles.sections}>
          <section className={styles.section}>
            <h2>What I have done</h2>
            <ul className={styles.columns}>
              {results.map((result) => (
                <li key={result.title} className={styles.result} style={{ borderColor: result.color }}>
                  <h3>{result.title}</h3>
                  <p>{result.detail}</p>
                </li>
              ))}
            </ul>
          </section>

          <section className={styles.section}>
            <h2>What I built</h2>
            <p className={styles.intro}>{projectsIntro}</p>
            {topProjects.map((project) => (
              <article key={project.name} className={styles.project}>
                <div className={styles.projectHead}>
                  <span aria-hidden="true" className={styles.accent} style={{ background: project.color }} />
                  <h3>{project.name}</h3>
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
            <h3 className={styles.alsoTitle}>Also built</h3>
            <ul className={styles.also}>
              {otherProjects.map((project) => (
                <li key={project.name}>
                  <div className={styles.alsoName}>
                    {project.href ? <a href={project.href}>{project.name}</a> : project.name}
                  </div>
                  <p>{project.description}</p>
                  <div className={styles.alsoTag}>
                    <span className={styles.pill} style={tint(project.color)}>
                      {project.category}
                    </span>
                  </div>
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
              <h2>Latest from the blog</h2>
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
                    <span className={styles.postText}>{post.fields.description}</span>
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
