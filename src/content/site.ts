/**
 * Every piece of copy on the site lives here. Components only render it.
 *
 * Source: public/rutik-narute-resume.pdf (Site Reliability Engineer resume).
 * Project links and Orin's resilience notes come from the previous portfolio.
 * Keep entries short: the resume carries the full detail.
 */

export const profile = {
  name: "Rutik Narute",
  role: "Site Reliability Engineer",
  location: "Los Angeles, CA",
  email: "rutiknarute25@gmail.com",
  resumeUrl: "/rutik-narute-resume.pdf",
  availability: "Open to SRE & platform roles",
  copyrightYear: 2026,
  links: {
    github: "https://github.com/rutiknarute",
    linkedin: "https://www.linkedin.com/in/rutiknarute",
  },
} as const;

export const seo = {
  title: `${profile.name} — ${profile.role}`,
  description:
    "Site Reliability Engineer in Los Angeles. Cloud-native services on Amazon EKS, Terraform-managed infrastructure, CI/CD with automated rollback, and observability with CloudWatch and OpenTelemetry.",
  keywords: [
    "Rutik Narute",
    "Site Reliability Engineer",
    "SRE",
    "DevOps",
    "Platform Engineering",
    "Amazon EKS",
    "Kubernetes",
    "Terraform",
    "CI/CD",
    "OpenTelemetry",
    "Los Angeles",
  ],
};

export const navItems = [
  { id: "overview", label: "Overview" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
] as const;

export const navIds = navItems.map((item) => item.id);

export const marquee = [
  "Amazon EKS",
  "Kubernetes",
  "Terraform",
  "Helm",
  "Docker",
  "GitLab CI/CD",
  "OpenTelemetry",
  "CloudWatch",
  "Python",
  "PostgreSQL",
];

export const overview = {
  about:
    "From data pipelines to full-stack apps to applied AI. Today I keep cloud-native services at Zyter deployable, observable and ready for production.",
};

export const education = [
  {
    degree: "M.S. Computer Science",
    school: "California State University, Los Angeles",
    period: "2024 — 2026",
  },
  {
    degree: "B.E. Information Technology",
    school: "Savitribai Phule Pune University",
    period: "2019 — 2023",
  },
];

export type Role = {
  /** Short, URL-safe name used in the hero terminal. */
  slug: string;
  role: string;
  company: string;
  start: string;
  end: string;
  current?: boolean;
  /** `**text**` marks a highlighted phrase. Keep each to one line. */
  bullets: string[];
  /** How many bullets show before "more". Defaults to all. */
  visibleBullets?: number;
  tags: string[];
};

export const experience: Role[] = [
  {
    slug: "zyter",
    role: "Software Engineer",
    company: "Zyter",
    start: "Aug 2026",
    end: "Present",
    current: true,
    bullets: [
      "Supported deployments on **Amazon EKS** with Docker, Helm and Terraform.",
      "Released through GitLab, CodeBuild and ECR with smoke tests and **automated rollback**.",
      "Tracked health, latency and inference costs with **CloudWatch and OpenTelemetry**.",
      "Investigated production failures; an offline replay showed **100% agreement**.",
      "Wrote **production readiness tests** in Pytest and Postman, validated in Jenkins.",
      "Raised extraction recall from **62.5% to 71.9%** at 100% precision on synthetic data.",
    ],
    visibleBullets: 3,
    tags: ["Amazon EKS", "Helm", "Terraform", "GitLab CI/CD", "OpenTelemetry"],
  },
  {
    slug: "latina-hustle",
    role: "Software Engineer Intern",
    company: "Latina Hustle",
    start: "Dec 2025",
    end: "Mar 2026",
    bullets: [
      "Automated e-commerce content workflows with **Python, AI models and MCP tools**.",
      "Fine-tuned a model with QLoRA on **2,700+ instruction pairs**.",
    ],
    tags: ["Python", "MCP", "QLoRA"],
  },
  {
    slug: "doorpe-services",
    role: "Software Engineer Intern",
    company: "DoorPeServices",
    start: "Jun 2024",
    end: "Aug 2024",
    bullets: [
      "Handled **incident response and root cause analysis** for Node.js services.",
      "Added GitHub Copilot to code review; incident resolution time fell **23%**.",
    ],
    tags: ["Node.js", "GraphQL", "Kubernetes"],
  },
  {
    slug: "cognizant",
    role: "Programmer Analyst Trainee",
    company: "Cognizant",
    start: "Jul 2023",
    end: "May 2024",
    bullets: [
      "Built **Python and SQL pipelines** into Snowflake with data quality checks.",
      "Migrated ETL pipelines from Informatica to **Azure Data Factory**.",
    ],
    tags: ["Python", "SQL", "Snowflake"],
  },
];

export type Project = {
  id: "atsift" | "orin";
  name: string;
  kicker: string;
  description: string;
  habitsLabel: string;
  habits: string[];
  metrics: { value: string; label: string }[];
  links: { live: string; source: string };
};

export const projects: Project[] = [
  {
    id: "atsift",
    name: "ATSift",
    kicker: "Real-time job intelligence",
    description:
      "Job discovery across 41,001 career boards on 16+ ATS platforms, with Boolean search and an AI agent.",
    habitsLabel: "Performance & reliability",
    habits: ["Concurrent, bounded scans", "Caching and fewer disk writes", "Incremental result streaming"],
    metrics: [
      { value: "7.33×", label: "faster scans" },
      { value: "41,001", label: "career boards" },
      { value: "16+", label: "ATS platforms" },
    ],
    links: {
      live: "https://atsift.vercel.app",
      source: "https://github.com/rutiknarute/atsift",
    },
  },
  {
    id: "orin",
    name: "Orin",
    kicker: "Supply chain compliance",
    description:
      "An AI-powered platform that maps suppliers, extracts certification data from PDFs and generates EU Digital Product Passports.",
    habitsLabel: "Built to degrade gracefully",
    habits: ["Time-bounded, read-only queries", "Snapshot fallback on timeout", "Swappable document analyzer"],
    metrics: [
      { value: "Multi-tier", label: "supplier mapping" },
      { value: "PDF → data", label: "OCR + LLM" },
      { value: "EU DPP", label: "passport records" },
    ],
    links: {
      live: "https://orin-five.vercel.app",
      source: "https://github.com/rutiknarute/orin",
    },
  },
];

export const sections = {
  experience: {
    title: "Every role, a little closer to production.",
  },
  projects: {
    title: "Side projects with production habits.",
  },
};

export const contact = {
  body: "Open to SRE, platform and DevOps roles. Email is the fastest way to reach me.",
};
