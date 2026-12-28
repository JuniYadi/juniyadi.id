// Single source for the landing page copy. Edit here; the layout lives in app/page.tsx.

export const contact = {
  email: "me@juniyadi.id",
  mailto: "mailto:me@juniyadi.id?subject=Role%20opportunity",
  resume: "/resume/Resume-JuniYadi.pdf",
  linkedin: "https://www.linkedin.com/in/juniyadi",
};

export const terminalRows = [
  { key: "position", value: "Lead DevOps Engineer", strong: true },
  { key: "skills", value: "AWS and Kubernetes", strong: true },
  { key: "timezone", value: "UTC+7" },
  { key: "available", value: "Remote, ID or SGP" },
  { key: "notice", value: "1 month" },
];

export const contactCommand = "cat ~/personal.txt | grep social";

// Never put real cost figures here.
export const results = [
  {
    title: "Cut the AWS bill by more than half",
    detail: "In 6 months: 2 clusters instead of 5, and cheaper capacity.",
    color: "#ffa04d",
  },
  {
    title: "Recovery in under 10 minutes",
    detail: "Mean time to recovery under 10 minutes, as incident lead.",
    color: "#3fe8a8",
  },
  {
    title: "Upgrades with zero downtime",
    detail: "Zero app downtime while upgrading the Kubernetes control plane.",
    color: "#5a9bff",
  },
  {
    title: "Automated releases",
    detail: "Manual releases became automatic. A deploy went from 20 minutes to 5.",
    color: "#4fe0ff",
  },
  {
    title: "Scanning in every build",
    detail: "Builds are scanned, and high and critical vulnerabilities are patched right away.",
    color: "#ff6392",
  },
  {
    title: "Mentored 2 engineers",
    detail: "Through runbooks, documentation and knowledge sharing.",
    color: "#bd8cff",
  },
];

export const projectsIntro = "Side projects in container security, AI coding agents and Rust.";

export const topProjects = [
  {
    name: "TrivyUI",
    category: "Security",
    color: "#ff6392",
    stack: "TypeScript, Bun, MCP",
    href: "https://github.com/JuniYadi/TrivyUI",
    headline: "Container security results your team can act on.",
    points: [
      "Collects Trivy scan results from Jenkins builds in one dashboard.",
      "A read-only MCP server lets Claude Code look up vulnerabilities for each image tag.",
      "From there it can raise a Dockerfile fix pull request or a Jira ticket.",
    ],
  },
  {
    name: "BentoBox",
    category: "AI",
    color: "#5a9bff",
    stack: "Tauri, Rust, React, TypeScript",
    href: "https://github.com/JuniYadi/bentobox",
    headline: "One desktop app for working with several coding agents.",
    points: [
      "Runs Claude Code, Codex, OpenCode and others over the Agent Client Protocol (ACP).",
      "Keeps each session in its own git worktree.",
      "Connects GitHub and Jira, and manages MCP servers.",
    ],
  },
  {
    name: "Claude Code plugins",
    category: "AI",
    color: "#3fe8a8",
    stack: "Node.js",
    href: "https://github.com/JuniYadi/claude-code",
    headline: "Guard rails and design tools for AI-assisted coding.",
    points: [
      "A plugin marketplace for Claude Code.",
      "decision-protocol holds code edits until the architecture decision is written down.",
      "design-studio is a local HTML design canvas.",
    ],
  },
];

export const otherProjects: {
  name: string;
  category: string;
  color: string;
  description: string;
  href?: string;
}[] = [
  {
    name: "Internal AI assistant",
    category: "AI",
    color: "#5a9bff",
    description:
      "An assistant I am building that answers engineers’ questions from code and documentation.",
  },
  {
    name: "CRM messaging module",
    category: "Web app",
    color: "#bd8cff",
    description:
      "Part of an internal CRM: WhatsApp, Facebook and Instagram messaging in one web app.",
  },
  {
    name: "pulumi-easy",
    category: "Infrastructure",
    color: "#ffa04d",
    description: "A prototype Python library that makes Pulumi definitions for AWS simpler.",
    href: "https://pypi.org/project/pulumi-easy",
  },
  {
    name: "Email bounce monitor",
    category: "Serverless",
    color: "#4fe0ff",
    description: "Tracks bounces and complaints from AWS email sending in real time.",
  },
];

export const certifications = [
  {
    when: "Passed 2022",
    name: "AWS Certified SysOps Administrator, Associate",
    note: "Expired November 2025",
  },
  {
    when: "Passed 2024",
    name: "AWS Certified Cloud Practitioner",
    note: "Valid to April 2027",
  },
  {
    when: "Completed 2022",
    name: "AWS Academy Cloud Operations",
    note: "AWS Academy Graduate",
  },
];
