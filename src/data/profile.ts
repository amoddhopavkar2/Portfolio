// Shared profile, experience, and project details.
// Keep it in sync with LinkedIn and the resume: recruiters and background checks compare them.

import clauseguard from "../assets/projects/clauseguard.png"
import devcv from "../assets/projects/devcv.png"
import sample from "../assets/projects/devcv.jpg"
import powerup from "../assets/projects/powerup.png"

const employer = "Goldman Sachs"
const occupation = "Software Engineer"
const city = "Salt Lake City"

export const profile = {
  employer, occupation, city,
  name: "Amod Dhopavkar",
  role: `${occupation} at ${employer}`,
  location: `${city}, UT`,
  summary:
    "I build and run backend and platform systems: Java services on Kubernetes, data pipelines, REST APIs and auth. Promoted to Associate in 13 months.",
  email: "amoddhopavkar2@gmail.com",
  links: {
    resume: "/resume.pdf",
    github: "https://github.com/amoddhopavkar2",
    linkedin: "https://www.linkedin.com/in/amoddho2/",
  },
  seo: {
    title: `Amod Dhopavkar | ${occupation}`,
    description:
      `Amod Dhopavkar is a ${occupation.toLowerCase()} at ${employer} building backend and platform systems with Java, Spring Boot and Kubernetes.`,
    // Bump ?v= whenever og-image.png changes: LinkedIn caches preview images by URL.
    image: "/og-image.png?v=3",
    imageAlt: `Amod Dhopavkar, ${occupation.toLowerCase()} at ${employer}: backend and platform systems`,
  },
}

export type Impact = { value: string; label: string }

export const impact: Impact[] = [
  { value: "30+ → <5 min", label: "Kubernetes deploy time for a production backend and UI" },
  { value: "~16,000", label: "manual tasks eliminated each year" },
  { value: "47 repos", label: "prepared for a critical security-library upgrade" },
]

export type Role = { title: string; dates: string; bullets: (string | { text: string; href: string })[] }
export type Job = {
  company: string
  url?: string
  location?: string
  roles: Role[]
  summary?: string
}

// Current employer: full detail.
export const featuredJob: Job = {
  company: employer,
  url: "https://www.goldmansachs.com/",
  location: `${city}, UT`,
  roles: [
    {
      title: "Software Engineer, Associate",
      dates: "Jan 2026 – Present",
      bullets: [
        { text: "Cut deploy times for a production backend and UI from 30+ minutes to under 5, and CI/CD build times by 40–50% across the team's Kubernetes services.", href: "/writing/three-boring-kubernetes-fixes/" },
        "Designed the data model and built the REST APIs for a compliance rules engine. Shipped the interface and search tools for the new platform.",
        "Moved a compliance app to single sign-on, ending repeated logins for every business user, and blocked non-production accounts from production APIs.",
        "Drove a critical security-library upgrade across 47 repositories, preparing every change so owners only had to test and merge.",
      ],
    },
    {
      title: "Software Engineer, Analyst",
      dates: "Dec 2024 – Jan 2026",
      bullets: [
        "Sole owner of the employee data pipeline that feeds the firm's compliance apps; one enhancement saved 6+ months of headcount effort and ~16K manual tasks a year.",
        "Built self-service REST APIs that business users have called 5K+ times, retiring a weekly database support release.",
      ],
    },
  ],
}

// Earlier roles: one line each.
export const earlierJobs: Job[] = [
  {
    company: "DataRobot",
    url: "https://www.datarobot.com/",
    roles: [{ title: "Software Engineer Intern", dates: "May – Sep 2024", bullets: [] }],
    summary: "Streamlit front end over TensorFlow Serving; shared TypeScript component library.",
  },
  {
    company: "Addgene",
    url: "https://www.addgene.org/",
    roles: [{ title: "Software Engineer Intern", dates: "May – Dec 2023", bullets: [] }],
    summary: "Real-time order tracking over WebSockets; Redis caching and Postgres tuning.",
  },
  {
    company: "Northeastern University",
    url: "https://www.khoury.northeastern.edu/",
    roles: [{ title: "Graduate Teaching Assistant", dates: "Jan 2023 – Dec 2024", bullets: [] }],
    summary: "CS 3520, Programming in C++.",
  },
  {
    company: "Quantiphi",
    url: "https://quantiphi.com/",
    roles: [{ title: "Software Engineer", dates: "May 2021 – Aug 2022", bullets: [] }],
    summary: "Migrated a log-analytics pipeline from Elasticsearch to BigQuery with Apache Spark.",
  },
  {
    company: "Veritas Technologies",
    url: "https://www.veritas.com/",
    roles: [{ title: "Software Engineer", dates: "Aug 2020 – Mar 2021", bullets: [] }],
  },
]

export type Project = {
  name: string
  // One line for the homepage. The description is for the Projects page.
  tagline: string
  description: string
  image: ImageMetadata
  caption: string
  stack: string[]
  links: { label: string; url: string }[]
}

// The anchor for a project on /projects/.
export const projectSlug = (name: string) => name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "")

export const projects: Project[] = [
  {
    name: "ClauseGuard",
    tagline: "Flags the risky clauses in Terms of Service without sending a word of them anywhere.",
    image: clauseguard,
    caption: "ClauseGuard flags arbitration clauses in Uber’s terms of use.",
    description:
      "Privacy-first Chrome extension that scans Terms of Service fully offline and flags 40+ risky clause types, like forced arbitration and data sale, with severity scoring.",
    stack: ["JavaScript", "Chrome Extensions"],
    links: [
      {
        label: "Chrome Web Store",
        url: "https://chromewebstore.google.com/detail/clauseguard-terms-privacy/hobknhfcdglmcoognfmgmdclkofljhfi",
      },
      { label: "GitHub", url: "https://github.com/amoddhopavkar2/clauseguard" },
    ],
  },
  {
    name: "DevCV",
    tagline: "LaTeX résumés without touching the LaTeX.",
    image: devcv,
    caption: "Editing a sample résumé in DevCV before generating the PDF.",
    description:
      "Choose a LaTeX template, fill in your experience and generate a PDF without editing the LaTeX source.",
    stack: ["React", "TypeScript", "Node.js", "LaTeX"],
    links: [
      { label: "Sample résumé", url: sample.src },
      { label: "GitHub", url: "https://github.com/amoddhopavkar2/devcv.xyz" },
    ],
  },
  {
    name: "LeetCode PowerUp",
    tagline: "Video solutions and your own saved notes beside each problem.",
    image: powerup,
    caption: "PowerUp’s sidebar with sample data for Two Sum.",
    description:
      "A Chrome extension that puts video solutions beside each problem. Notes are saved locally so you can pick up where you left off. Load it from source with your own YouTube API key.",
    stack: ["JavaScript", "YouTube Data API", "Chrome Extensions"],
    links: [{ label: "GitHub", url: "https://github.com/amoddhopavkar2/leetcode-powerup" }],
  },
]

export const skills: { group: string; items: string[] }[] = [
  { group: "Languages", items: ["Java", "Python", "TypeScript", "JavaScript", "SQL"] },
  {
    group: "Backend",
    items: ["Spring Boot", "REST / OpenAPI", "Kafka", "Postgres", "MongoDB", "Redis", "Elasticsearch"],
  },
  { group: "Infrastructure", items: ["Kubernetes", "Argo CD", "Docker", "GitLab CI/CD", "AWS", "Nginx"] },
  { group: "AI tooling", items: ["Introduced custom Claude Code skills and hooks to my team’s repositories."] },
]
