// Single source for the landing page copy. Edit here; the layout lives in app/page.tsx.

export const contact = {
  email: "me@juniyadi.id",
  mailto: "mailto:me@juniyadi.id?subject=Role%20opportunity",
  resume: "/resume/Resume-JuniYadi.pdf",
  linkedin: "https://www.linkedin.com/in/juniyadi",
};

export const tagline =
  "I keep apps online, make releases faster and safer, and lower cloud bills.";

export const terminalRows = [
  { key: "position", value: "Lead DevOps Engineer", strong: true },
  { key: "tools", value: "AWS and Kubernetes", strong: true },
  { key: "based in", value: "Indonesia (UTC+7)" },
  { key: "open to", value: "Remote or Singapore" },
  { key: "notice", value: "1 month" },
];

export const contactCommand = "contact";

// Plain words first, technical keywords in `tech`. Never put real cost figures here.
export const results = [
  {
    title: "Cut cloud costs by more than half",
    detail: "Done in 6 months by running fewer, cheaper servers.",
    tech: "AWS · EKS · Spot",
    color: "#ffa04d",
  },
  {
    title: "Problems fixed fast",
    detail: "When something breaks, service is back in under 10 minutes on average.",
    tech: "MTTR · incident lead",
    color: "#3fe8a8",
  },
  {
    title: "Upgrades nobody notices",
    detail: "Core systems were upgraded with no app downtime.",
    tech: "Kubernetes control plane · Karpenter",
    color: "#5a9bff",
  },
  {
    title: "Releases 4x faster",
    detail: "Updates now go out automatically, in 5 minutes instead of 20.",
    tech: "Jenkins · ArgoCD",
    color: "#4fe0ff",
  },
  {
    title: "Security checked every time",
    detail: "Each new version is scanned, and serious problems are fixed right away.",
    tech: "Trivy · CVE patching",
    color: "#ff6392",
  },
  {
    title: "Helped 2 engineers grow",
    detail: "Through written guides and regular knowledge sharing.",
    tech: "Runbooks · documentation",
    color: "#bd8cff",
  },
];

export const topProjects = [
  {
    name: "TrivyUI",
    category: "Security",
    color: "#ff6392",
    stack: "TypeScript · Bun · MCP",
    href: "https://github.com/JuniYadi/TrivyUI",
    headline: "Shows security problems in one place, so a team knows what to fix.",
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
    stack: "Tauri · Rust · React · TypeScript",
    href: "https://github.com/JuniYadi/bentobox",
    headline: "One desktop app to work with several AI coding assistants.",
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
    headline: "Add-ons that keep AI-written code under control.",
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
  repo?: string;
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
    repo: "https://github.com/JuniYadi/python-pulumi",
  },
  {
    name: "Email bounce monitor",
    category: "Serverless",
    color: "#4fe0ff",
    description: "Tracks bounces and complaints from AWS email sending in real time.",
  },
  {
    name: "Portfolio website",
    category: "Web app",
    color: "#bd8cff",
    description: "This website, built with Next.js, TypeScript and Tailwind CSS.",
    repo: "https://github.com/JuniYadi/juniyadi.id",
  },
  {
    name: "Weather app",
    category: "Web app",
    color: "#4fe0ff",
    description: "A small app that shows current weather and forecasts for locations worldwide.",
    href: "https://weather.juniyadi.id",
    repo: "https://github.com/JuniYadi/weather-app",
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
