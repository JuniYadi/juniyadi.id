import type { Metadata } from "next";
import localFont from "next/font/local";
import Image from "next/image";
import Link from "next/link";
import Blog from "@/components/Blog";
import {
  availability,
  caseStudies,
  certifications,
  contact,
  experience,
  metrics,
  skills,
} from "@/lib/profile";

const sans = localFont({ src: "./fonts/GeistVF.woff", weight: "100 900" });
const mono = localFont({ src: "./fonts/GeistMonoVF.woff", weight: "100 900" });

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const wrap = "max-w-5xl mx-auto px-5 sm:px-8";
const label = `${mono.className} text-xs uppercase tracking-[0.18em] text-orange-700 dark:text-orange-400`;
const rule = "border-t border-stone-300 dark:border-stone-800";
const textLink =
  "underline decoration-stone-400 underline-offset-4 hover:decoration-orange-600 dark:decoration-stone-600 dark:hover:decoration-orange-400";
const muted = "text-stone-600 dark:text-stone-400";
const primaryButton =
  "inline-flex items-center justify-center rounded-md px-6 py-3 font-semibold bg-stone-900 text-stone-50 hover:bg-orange-700 dark:bg-stone-100 dark:text-stone-900 dark:hover:bg-orange-400 transition-colors";
const secondaryButton =
  "inline-flex items-center justify-center rounded-md px-6 py-3 font-semibold border border-stone-400 hover:border-stone-900 dark:border-stone-600 dark:hover:border-stone-100 transition-colors";

function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className={`${wrap} scroll-mt-20`}>
      <div className={`${rule} grid gap-6 py-14 md:grid-cols-[11rem_1fr] md:gap-10`}>
        <h2 className={label}>{title}</h2>
        <div>{children}</div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <div
      className={`${sans.className} bg-stone-50 text-stone-900 dark:bg-stone-950 dark:text-stone-100`}
    >
      {/* Hero */}
      <header className={`${wrap} pt-14 pb-12 md:pt-24`}>
        <div className="flex items-center gap-4">
          <Image
            src="/profile-white.jpg"
            alt="Juni Yadi"
            width={64}
            height={64}
            priority
            className="h-16 w-16 rounded-full object-cover"
          />
          <div>
            <p className="text-lg font-semibold">Juni Yadi</p>
            <p className={muted}>Lead DevOps Engineer, AWS and Kubernetes</p>
          </div>
        </div>

        <h1 className="mt-10 max-w-3xl text-4xl font-bold leading-[1.08] tracking-tight sm:text-6xl">
          I keep production up and the AWS bill down.
        </h1>
        <p className={`mt-6 max-w-2xl text-lg leading-relaxed ${muted}`}>
          7+ years in cloud and backend engineering, including 5+ running AWS
          production platforms with EKS, Terraform and GitOps. I also build my
          own developer and AI tooling.
        </p>

        <p className="mt-6 flex items-start gap-3">
          <span aria-hidden className="mt-2 h-2.5 w-2.5 shrink-0 rounded-full bg-emerald-500" />
          <span className="font-medium">{availability}</span>
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
          <a href={contact.mailto} className={primaryButton}>
            Email me about a role
          </a>
          <a href={contact.resume} className={secondaryButton}>
            Download resume
          </a>
          <a
            href={contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className={`${textLink} py-2 text-center sm:ml-3`}
          >
            LinkedIn
          </a>
        </div>

        <dl className={`${rule} mt-14 grid grid-cols-2 gap-x-6 gap-y-8 pt-8 md:grid-cols-4`}>
          {metrics.map((metric) => (
            <div key={metric.label} className="flex flex-col">
              <dt className="order-2 mt-1 font-semibold">{metric.label}</dt>
              <dd className={`${mono.className} order-1 text-3xl font-semibold sm:text-4xl`}>
                {metric.value}
              </dd>
              <dd className={`order-3 text-sm ${muted}`}>{metric.detail}</dd>
            </div>
          ))}
        </dl>
      </header>

      <Section id="work" title="Selected work">
        <div className="space-y-14">
          {caseStudies.map((study) => (
            <article key={study.title}>
              <p className={`text-sm ${muted}`}>{study.context}</p>
              <h3 className="mt-1 text-2xl font-bold tracking-tight">{study.title}</h3>
              <dl className="mt-5 space-y-4">
                {[
                  [study.startLabel, study.start],
                  ["What I did", study.action],
                  ["Result", study.result],
                ].map(([term, text]) => (
                  <div key={term} className="grid gap-1 sm:grid-cols-[7rem_1fr] sm:gap-4">
                    <dt className={`${mono.className} text-sm ${muted} sm:pt-0.5`}>{term}</dt>
                    <dd className={`leading-relaxed ${term === "Result" ? "font-semibold" : ""}`}>
                      {text}
                    </dd>
                  </div>
                ))}
              </dl>
              <div className={`${mono.className} mt-4 flex flex-wrap items-center gap-2 text-xs`}>
                {study.stack.map((item) => (
                  <span key={item} className="rounded border border-stone-300 px-2 py-1 dark:border-stone-700">
                    {item}
                  </span>
                ))}
                {study.link && (
                  <a
                    href={study.link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${textLink} ml-2 py-1`}
                  >
                    {study.link.label}
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section id="experience" title="Experience">
        <ol className="space-y-8">
          {experience.map((job) => (
            <li key={`${job.company}-${job.period}`}>
              <p className={`${mono.className} text-sm ${muted}`}>{job.period}</p>
              <h3 className="mt-1 text-lg font-bold">{job.role}</h3>
              <p className={muted}>{job.company}</p>
              <p className="mt-2 leading-relaxed">{job.summary}</p>
            </li>
          ))}
        </ol>
        <p className="mt-8">
          <Link href="/about" className={textLink}>
            Full work history
          </Link>
        </p>
      </Section>

      <Section id="certifications" title="Certifications">
        <ul className="space-y-5">
          {certifications.map((cert) => (
            <li key={cert.name}>
              <p className="font-semibold">{cert.name}</p>
              <p className={`text-sm ${muted}`}>
                {cert.status}
                {cert.links.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${textLink} ml-4`}
                  >
                    {item.label}
                  </a>
                ))}
              </p>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="skills" title="Skills">
        <dl className="space-y-4">
          {skills.map((skill) => (
            <div key={skill.group} className="grid gap-1 sm:grid-cols-[12rem_1fr] sm:gap-4">
              <dt className="font-semibold">{skill.group}</dt>
              <dd className={muted}>{skill.items}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section id="writing" title="Writing">
        <Blog />
      </Section>

      <section id="contact" className="bg-stone-900 text-stone-50 dark:bg-stone-900">
        <div className={`${wrap} py-16`}>
          <h2 className="max-w-2xl text-3xl font-bold tracking-tight sm:text-4xl">
            Hiring for a DevOps, SRE or platform role?
          </h2>
          <p className="mt-4 max-w-xl text-stone-300">
            Send me the role and the team. {availability}.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={contact.mailto}
              className="inline-flex items-center justify-center rounded-md bg-stone-50 px-6 py-3 font-semibold text-stone-900 transition-colors hover:bg-orange-400"
            >
              {contact.email}
            </a>
            <a
              href={contact.resume}
              className="inline-flex items-center justify-center rounded-md border border-stone-600 px-6 py-3 font-semibold transition-colors hover:border-stone-50"
            >
              Download resume
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
