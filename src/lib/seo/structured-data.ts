import { projectsData } from "@/constants/project";
import {
  getProductionPlatformsCount,
  getYearsOfExperienceLabel,
} from "@/lib/experience";

export const DEFAULT_SITE_URL = "https://ajaythorat.com";
export const PRIMARY_PORTRAIT_PATH = "/Images/Profile/ajay-thorat-1x1.jpg";
export const PORTRAIT_4X3_PATH = "/Images/Profile/ajay-thorat-4x3.jpg";

export function getPrimaryPortraitImageObject(siteUrl: string) {
  const url = `${siteUrl}${PRIMARY_PORTRAIT_PATH}`;
  return {
    "@type": "ImageObject",
    "@id": `${siteUrl}/#primaryimage`,
    url,
    contentUrl: url,
    width: 960,
    height: 960,
    encodingFormat: "image/jpeg",
    caption: "Ajay Thorat — Software Engineer and Full-Stack Developer in Mumbai",
    representativeOfPage: true,
  };
}

export interface PortfolioFaqItem {
  question: string;
  answer: string;
}

export function safeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export function getPortfolioFaqItems(): PortfolioFaqItem[] {
  const years = getYearsOfExperienceLabel();
  const platforms = getProductionPlatformsCount();

  return [
    {
      question: "What does Ajay Thorat specialize in?",
      answer: `Ajay Thorat is a software engineer and full stack developer in Mumbai with ${years} years of experience specializing in Next.js, React, TypeScript, Node.js, PostgreSQL, Prisma ORM, and Redis, having shipped ${platforms} production platforms end to end.`,
    },
    {
      question: "Where is Ajay Thorat based?",
      answer:
        "Ajay Thorat is based in Mumbai, Maharashtra, India, and collaborates on full-stack web engineering, distributed systems, and production platform architecture.",
    },
    {
      question: "What is Ajay Thorat's educational background?",
      answer:
        "Ajay Thorat holds a Master of Computer Application (MCA) from Hiray College, University of Mumbai (2024), and a Bachelor of Computer Science (B.Sc. CS) from Patkar Varde College, University of Mumbai (2022).",
    },
    {
      question: "Where does Ajay Thorat work?",
      answer:
        "Since May 2026, Ajay Thorat has worked as a Junior Full Stack Developer at ICT Mumbai Research Foundation (Mumbai Biocluster) in Mumbai, where he is the sole developer of IndiaPharmaHub, Yantra, and an internal HRMS, and a core contributor to Mumbai Biocluster's Event Management System (EMS).",
    },
    {
      question: "What is DevCompass?",
      answer:
        "DevCompass v7.0.0 is an open-source (MIT) 30-command CLI, hardened 9-tool stdio MCP server, GitHub Action, programmatic TypeScript API, and 17-route Next.js 16 documentation site (devcompass.ajaythorat.com) built and maintained by Ajay Thorat. Across 64 tagged releases, it provides zero-config scanning (`scan`, `discover`, `doctor`, `setup`), local CC BY 4.0 GitHub Advisory DB snapshots (`cve sync`), JS/TS + Python/Go/Rust/Java polyglot security, Docker/OCI & Alpine/DPKG/RPM SQLite container auditing, `oxc-parser` AST CVE reachability feeding SARIF `codeFlows` + CycloneDX 1.5 VEX + SPDX 2.3, Knip + AST dead-code detection (`unused`), pre-install `.tgz` malware & Sigstore TUF/Rekor DSSE provenance verification (`check`/`protect`), org policy floors (`policy`), drift monitoring (`monitor`), self-hosted team dashboards (`team`), SHA-256/Ed25519 Release Evidence Bundles (`release`), 5-layout D3 v7 graphs, and test-verified auto-rollback fixes (`fix --overrides --verify --migrate-syntax`) backed by 537 passing unit tests (88.45% coverage).",
    },
    {
      question: "How can I contact Ajay Thorat?",
      answer:
        "Ajay Thorat can be reached via email at ajaythorat988@gmail.com, through the contact section at ajaythorat.com/#contact, or via LinkedIn and GitHub.",
    },
  ];
}

export function getPersonStructuredData(siteUrl: string, description: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${siteUrl}/#person`,
    name: "Ajay Thorat",
    alternateName: "Ajay Bhimrao Thorat",
    givenName: "Ajay",
    familyName: "Thorat",
    description,
    url: siteUrl,
    image: [
      getPrimaryPortraitImageObject(siteUrl),
      {
        "@type": "ImageObject",
        url: `${siteUrl}${PORTRAIT_4X3_PATH}`,
        contentUrl: `${siteUrl}${PORTRAIT_4X3_PATH}`,
        width: 1200,
        height: 900,
        encodingFormat: "image/jpeg",
        caption: "Ajay Thorat — Software Engineer and Full-Stack Developer in Mumbai",
      },
    ],
    jobTitle: "Full Stack Developer",
    hasOccupation: {
      "@type": "Occupation",
      name: "Full Stack Software Engineer",
      occupationLocation: {
        "@type": "City",
        name: "Mumbai",
      },
      skills:
        "Next.js, React, TypeScript, Node.js, PostgreSQL, Prisma ORM, Redis, BullMQ, Express.js, AWS, GSAP",
    },
    worksFor: {
      "@type": "Organization",
      name: "ICT Mumbai Research Foundation (Mumbai Biocluster)",
      url: "https://www.mumbaibiocluster.org/",
    },
    sameAs: [
      "https://www.linkedin.com/in/ajaythorat-dev/",
      "https://github.com/AjayBThorat-20",
      "https://www.npmjs.com/~ajaybthorat-20",
    ],
    knowsAbout: [
      "Next.js",
      "React",
      "Full Stack Development",
      "JavaScript",
      "TypeScript",
      "Node.js",
      "MongoDB",
      "PostgreSQL",
      "MySQL",
      "Prisma ORM",
      "Tailwind CSS",
      "Express.js",
      "Docker",
      "Redis",
      "BullMQ",
      "AWS",
      "Jest",
      "Vitest",
      "Highcharts",
      "GSAP",
      "RESTful APIs",
      "System Design",
      "Software Security",
    ],
    alumniOf: [
      {
        "@type": "CollegeOrUniversity",
        name: "University of Mumbai",
        sameAs: "https://en.wikipedia.org/wiki/University_of_Mumbai",
      },
    ],
    homeLocation: {
      "@type": "Place",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Mumbai",
        addressRegion: "Maharashtra",
        addressCountry: "IN",
      },
    },
    email: "ajaythorat988@gmail.com",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Mumbai",
      addressRegion: "Maharashtra",
      addressCountry: "IN",
    },
  };
}

export function getWebsiteStructuredData(siteUrl: string) {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteUrl}/#website`,
    name: "Ajay Thorat",
    alternateName: ["Ajay Thorat Portfolio", "ajaythorat.com"],
    url: siteUrl,
    inLanguage: "en",
    author: { "@id": `${siteUrl}/#person` },
    publisher: { "@id": `${siteUrl}/#person` },
  };
}

export function getProfilePageStructuredData(siteUrl: string, title: string) {
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": `${siteUrl}/#profilepage`,
    url: siteUrl,
    name: title,
    inLanguage: "en",
    dateModified: new Date().toISOString().split("T")[0],
    isPartOf: { "@id": `${siteUrl}/#website` },
    mainEntity: { "@id": `${siteUrl}/#person` },
    about: { "@id": `${siteUrl}/#person` },
    primaryImageOfPage: getPrimaryPortraitImageObject(siteUrl),
  };
}

export function getDevCompassSoftwareData(siteUrl: string) {
  const devcompass = projectsData.find((p) => p.id === 4);
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "@id": `${siteUrl}/open-source/devcompass#software`,
    name: "DevCompass",
    applicationCategory: "DeveloperApplication",
    applicationSubCategory: "Supply Chain Security CLI & MCP Server",
    operatingSystem: "Windows, macOS, Linux",
    softwareVersion: "7.0.0",
    description:
      devcompass?.discription ??
      "Open-source 30-command CLI, hardened 9-tool stdio MCP server, GitHub Action, TypeScript API, and Next.js 16 documentation site for multi-language (JS/TS, Python, Go, Rust, Java) and container dependency security.",
    featureList: [
      "Zero-config repository discovery and multi-language scanning across JS/TS, Python, Go, Rust, and Java",
      "Local CC BY 4.0 GitHub Advisory DB SQLite snapshots (cve sync), OSV, CISA KEV, FIRST EPSS, and NVD CVSS",
      "Container & OS CVE auditing across Dockerfiles, Compose, OCI/Docker tarballs, Alpine APK, Debian DPKG, and Linux RPM SQLite",
      "Conservative oxc-parser AST & Python/Go CVE reachability feeding SARIF codeFlows, CycloneDX 1.5 VEX, and SPDX 2.3",
      "Pre-install package vetting & guarded PM execution (check/protect) with .tgz malware & Sigstore TUF/Rekor DSSE provenance verification",
      "Hardened 9-tool stdio MCP JSON-RPC 2.0 server, org policy floors, drift monitoring, team dashboard, Ed25519 evidence replay, 5-layout D3 v7 graphs, and test-verified auto-fix",
    ],
    url: "https://devcompass.ajaythorat.com/",
    downloadUrl: "https://www.npmjs.com/package/devcompass",
    codeRepository: "https://github.com/AjayBThorat-20/devcompass",
    author: { "@id": `${siteUrl}/#person` },
    creator: { "@id": `${siteUrl}/#person` },
    programmingLanguage: ["JavaScript", "TypeScript", "Node.js", "Python", "Go", "Rust", "Java"],
    keywords: devcompass?.techStack,
    image: `${siteUrl}/Images/Projects/DevCompass/dashboard.jpeg`,
  };
}

export function getFaqStructuredData() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: getPortfolioFaqItems().map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function getProjectsListStructuredData(siteUrl: string) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: projectsData.map((project, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": project.id === 4 ? "SoftwareApplication" : "CreativeWork",
        name: project.title,
        description: project.discription,
        url: project.id === 4 ? `${siteUrl}/open-source/devcompass` : project.url,
        keywords: project.techStack,
        author: { "@id": `${siteUrl}/#person` },
        image: `${siteUrl}${project.pictures[0]?.picture}`,
      },
    })),
  };
}

export function getBreadcrumbStructuredData(
  items: { name: string; item: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((entry, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: entry.name,
      item: entry.item,
    })),
  };
}
