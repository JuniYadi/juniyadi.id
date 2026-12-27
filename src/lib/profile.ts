// Single source for the landing page copy. Edit here; the layout lives in app/page.tsx.

export const contact = {
  email: "me@juniyadi.id",
  mailto: "mailto:me@juniyadi.id?subject=Role%20opportunity",
  resume: "/resume/Resume-JuniYadi.pdf",
  linkedin: "https://www.linkedin.com/in/juniyadi/",
  github: "https://github.com/JuniYadi",
};

export const availability = "Open to remote roles (UTC+7) and relocation to Singapore";

export const metrics = [
  { value: "86%", label: "lower AWS spend", detail: "USD 35K to 5K a month" },
  { value: "<10 min", label: "MTTR", detail: "as incident lead on EKS" },
  { value: "75%", label: "faster deploys", detail: "20 minutes to 5" },
  { value: "20+", label: "microservices", detail: "on production EKS" },
];

export const caseStudies = [
  {
    title: "Cutting an AWS bill by 86%",
    context: "EdTech platform, 2022 to 2024",
    stack: ["AWS", "EKS", "Terraform", "Spot"],
    startLabel: "Problem",
    start: "Five on-demand EKS clusters were running, and AWS cost USD 35K a month.",
    action:
      "Consolidated them into two (dev/staging and production), rightsized EKS and EC2, moved suitable workloads to Spot and added cost monitoring.",
    result: "USD 5K a month within six months, about USD 360K saved per year.",
  },
  {
    title: "TrivyUI: vulnerability results people can act on",
    context: "Own tool",
    stack: ["TypeScript", "Bun", "Trivy", "Jenkins", "MCP"],
    startLabel: "Goal",
    start: "See the Trivy scan results from every Jenkins build in one place.",
    action:
      "Built a dashboard that collects Trivy JSON from Jenkins builds, with daily trends, per-repository and per-stage tracking, and a read-only MCP server.",
    result:
      "Deploys are blocked on HIGH and CRITICAL CVEs, and Claude Code can query vulnerabilities per image tag.",
    link: { href: "https://github.com/JuniYadi/TrivyUI", label: "Source on GitHub" },
  },
  {
    title: "BentoBox: a desktop app for coding agents",
    context: "Own product",
    stack: ["Tauri", "Rust", "React", "TypeScript"],
    startLabel: "Goal",
    start: "Run several coding agents from one desktop app.",
    action:
      "Built one app that runs Claude Code, Codex, OpenCode and others over the Agent Client Protocol.",
    result:
      "Git worktree sessions, GitHub and Jira integration and MCP server management in one window.",
    link: { href: "https://github.com/JuniYadi/bentobox", label: "Source on GitHub" },
  },
];

export const experience = [
  {
    period: "Aug 2024 to now",
    role: "Lead DevOps Engineer",
    company: "PT Pintar Pemenang Asia (EdTech)",
    summary:
      "Own reliability of two EKS clusters. Led and mentored a team of 2 DevOps engineers. Zero application downtime during control-plane upgrades.",
  },
  {
    period: "Aug 2022 to Aug 2024",
    role: "DevOps Engineer",
    company: "PT Pintar Pemenang Asia (EdTech)",
    summary:
      "Cost program, GitOps pipelines, private VPC networking and observability for 20+ services.",
  },
  {
    period: "Jul 2021 to Aug 2022",
    role: "DevOps Engineer",
    company: "PT Aku Cinta Memiles",
    summary:
      "Moved an overloaded production database to Amazon RDS with high availability and backups.",
  },
  {
    period: "May 2019 to Jul 2021",
    role: "Backend and Serverless Engineer",
    company: "Pojokan Projects (remote)",
    summary: "APIs in Node.js, TypeScript and Laravel, and serverless backends on AWS Lambda.",
  },
];

export const skills = [
  { group: "Cloud", items: "AWS (EKS, ECS, EC2, Lambda, API Gateway, VPC, RDS), Cloudflare" },
  { group: "Containers", items: "Kubernetes, Docker, Helm, Istio, Karpenter" },
  { group: "Infrastructure as code", items: "Terraform, CloudFormation, Ansible, Pulumi" },
  { group: "Delivery", items: "GitHub Actions, ArgoCD, GitOps, Jenkins" },
  { group: "Observability", items: "Prometheus, Grafana, Elastic APM, EFK, CloudWatch" },
  { group: "Security", items: "IAM, HashiCorp Vault, Trivy, Teleport" },
  { group: "Programming", items: "Python, Bash, TypeScript, Node.js, PHP (Laravel)" },
];

export const certifications = [
  {
    name: "AWS Certified Cloud Practitioner",
    status: "Apr 2024, valid to Apr 2027",
    links: [
      { label: "PDF", href: "/certification/aws-certified-cloud-practitioner.pdf" },
      { label: "Credly", href: "https://www.credly.com/badges/7bb2e44c-ce2e-4c7e-b5c1-d3399b29c18d/public_url" },
    ],
  },
  {
    name: "AWS Certified SysOps Administrator, Associate",
    status: "Nov 2022, expired Nov 2025",
    links: [
      { label: "PDF", href: "/certification/aws-certified-sysops-administrator-associate-certificate.pdf" },
      { label: "Credly", href: "https://www.credly.com/badges/d062ab2b-e41e-45d9-8a88-86413ea19a14/public_url" },
    ],
  },
  {
    name: "AWS Academy Cloud Operations",
    status: "Oct 2022",
    links: [
      { label: "Credly", href: "https://www.credly.com/badges/8d64b694-75e8-4165-8cb4-f38f0a825e78/public_url" },
    ],
  },
];
