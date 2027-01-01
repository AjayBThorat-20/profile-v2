import {
  certificationsData,
  coCurricularActivitiesData,
  educationData,
  skillsData,
} from "@/constants/about";
import { currentlyWorkingOnData, experienceData } from "@/constants/experience";
import { projectsData } from "@/constants/project";
import {
  getProductionPlatformsCount,
  getSkillUsage,
  getYearsOfExperienceLabel,
} from "@/lib/experience";
import { generateObservatoryGraph } from "@/lib/observatory/graph";
import { getWorkSlug } from "@/lib/work";
import type { AssistantCitation, GroundedKnowledgeEntry } from "./types";

function flattenDetailData(
  data: string | Record<string, string[]> | undefined
): string[] {
  if (!data) return [];
  if (typeof data === "string") return [data];
  return Object.values(data).flatMap((items) => items);
}

export interface PortfolioKnowledgeSnapshot {
  entries: GroundedKnowledgeEntry[];
  yearsExperience: string;
  platformsCount: number;
  skillsList: string[];
}

export function buildPortfolioKnowledgeSnapshot(): PortfolioKnowledgeSnapshot {
  const yearsExperience = getYearsOfExperienceLabel();
  const platformsCount = getProductionPlatformsCount();
  const skillsList = skillsData.map((s) => s.text);
  const graph = generateObservatoryGraph();

  const mbc = experienceData.find((e) => e.id === 3);
  const renew = experienceData.find((e) => e.id === 2);
  const shyp = experienceData.find((e) => e.id === 1);
  const devcompass = projectsData.find((p) => p.id === 4);
  const crimePredict = projectsData.find((p) => p.id === 1);
  const linkedinClone = projectsData.find((p) => p.id === 2);
  const studyPartner = projectsData.find((p) => p.id === 3);

  const entries: GroundedKnowledgeEntry[] = [
    {
      id: "summary",
      intent: "summary",
      title: "Ajay Bhimrao Thorat — Full Stack Engineer Overview",
      summary: `Ajay Thorat is a Software Engineer and Full Stack Developer in Mumbai, India with ${yearsExperience} years of experience across ${platformsCount} production company platforms and open-source software, specializing in Next.js, React, TypeScript, Node.js, PostgreSQL, Prisma, and Redis.`,
      facts: [
        `Current Role: ${mbc?.title ?? "Junior Full Stack Developer"} at ${mbc?.name ?? "ICT Mumbai Research Foundation (Mumbai Biocluster)"} (${mbc?.duration ?? "18 May 2026 - Present"}).`,
        `Production Scope: ${platformsCount} production company platforms shipped across Mumbai Biocluster, Renewalytics Services Pvt. Ltd., and ShypBUDDY.`,
        `Open-Source Flagship: Creator & maintainer of DevCompass v7.0.0 (64 tagged releases, 30 CLI commands, 9-tool MCP server, 537 passing unit tests at 88.45% line coverage, plus a 17-route Next.js 16 docs platform at devcompass.ajaythorat.com).`,
        `Education: ${educationData[0]?.course} (${educationData[0]?.passingYear}) and ${educationData[1]?.course} (${educationData[1]?.passingYear}) at University of Mumbai.`,
        `Current Focus: ${currentlyWorkingOnData[0]?.description ?? "Maintaining DevCompass"} — ${currentlyWorkingOnData[0]?.hiddenDisc ?? ""}`.trim(),
      ],
      keywords: [
        "who is ajay",
        "about ajay",
        "overview",
        "summary",
        "introduce",
        "background",
        "profile",
        "experience",
        "years",
        "mumbai",
        "recruiter",
        "resume",
        "cv",
      ],
      citations: [
        { label: "About & Trajectory", href: "/#about", kind: "section" },
        { label: "Resume (PDF)", href: "/Resume/Ajay_Thorat.pdf", kind: "external" },
        { label: "Mumbai Biocluster Role", href: "/experience/details/3", kind: "route" },
      ],
      actions: [
        { type: "scroll", label: "View About Chapter", chapterId: "about", href: "/#about" },
        { type: "focus-node", label: "Inspect DevCompass Node", nodeId: "devcompass" },
        { type: "open-contact", label: "Contact Ajay", chapterId: "contact", href: "/#contact" },
      ],
      focusNodeId: "nextjs-ts",
    },
    {
      id: "devcompass",
      intent: "devcompass",
      title: "DevCompass v7.0.0 — Supply-Chain Security CLI, MCP Server & Docs Platform",
      summary:
        devcompass?.discription ??
        "Open-source v7.0.0 30-command CLI, hardened 9-tool MCP server, GitHub Action, TypeScript API, and 17-route Next.js 16 documentation site for JS/TS, Python/Go/Rust/Java, and container security.",
      facts: [
        "Scale & Releases: v7.0.0 across 64 tagged releases with 30 CLI commands, 9 stdio MCP tools (`allowedRoots` containment), 2 schema resources, TypeScript SDK (`types/index.d.ts`), official GitHub Action (`v7.0.0`), and a 17-route Next.js 16 docs site (`devcompass.ajaythorat.com` / `devcompass-document`).",
        "Polyglot, Containers & Local Advisory DB: Zero-config `ScanPlan` (`scan`, `discover`, `doctor`) across `npm`/`pnpm`/`yarn`/`bun`, Python, Go, Rust, and Java (`polyglot`), Dockerfiles, Compose, OCI/Docker `.tar.gz` layers, Alpine APK, Debian/Distroless DPKG, and Linux RPM SQLite (`rpmdb.sqlite`) images (`container`), backed by local CC BY 4.0 GitHub Advisory DB SQLite snapshots (`cve sync`), OSV, CISA KEV, FIRST EPSS, and NVD CVSS.",
        "AST Reachability, Pre-Install Guard & Provenance: `oxc-parser` AST + Python/Go call-graph reachability feeding SARIF `codeFlows` and CycloneDX 1.5 VEX, Knip + AST dead-code scanning (`unused`), pre-install `.tgz` malware & AI slopsquatting inspection (`check`/`protect`), full Sigstore TUF/Rekor DSSE provenance verification, offline 5-layout D3 v7 graphs, and `--verify` auto-rollback fixes + `--migrate-syntax` / `fix undo` with optional 4-LLM guidance.",
        "Enterprise Governance & Security Hardening: Non-overridable org -> team -> project policy floors (`policy`), continuous drift webhooks (`monitor`), self-hosted RBAC posture dashboard (`team`), SHA-256/Ed25519 Release Evidence Bundles (`release replay`), salted scrypt + AES-256-GCM local storage (`0700`/`0600`), `cross-spawn`/`execFile` argv safety, CodeQL, OpenSSF Scorecard, SLSA provenance v1, 537 passing unit tests (88.45% line coverage, 85% CI floor), 297 JS / 10 JSON lint checks, and 26 aggressive concurrency tests.",
      ],
      keywords: [
        "devcompass",
        "v7",
        "v7.0.0",
        "cli",
        "npm",
        "mcp",
        "mcp server",
        "polyglot",
        "python",
        "go",
        "rust",
        "java",
        "container",
        "docker",
        "dockerfile",
        "rpm",
        "rpmdb",
        "apk",
        "dpkg",
        "cve",
        "osv",
        "nvd",
        "kev",
        "epss",
        "reachability",
        "oxc",
        "oxc-parser",
        "knip",
        "unused",
        "deadcode",
        "sigstore",
        "provenance",
        "slopsquatting",
        "preinstall",
        "protect",
        "policy",
        "monitor",
        "team",
        "release",
        "sarif",
        "sbom",
        "cyclonedx",
        "vex",
        "spdx",
        "d3",
        "dependency",
        "vulnerabilities",
        "codemod",
        "scrypt",
        "execfile",
        "open source",
        "ollama",
        "doctor",
        "setup",
        "advisory",
      ],
      citations: [
        { label: "DevCompass Case Study", href: "/open-source/devcompass", kind: "route" },
        { label: "Work Breakdown", href: "/work/devcompass", kind: "route" },
        { label: "Docs (devcompass.ajaythorat.com)", href: "https://devcompass.ajaythorat.com/", kind: "external" },
        { label: "npm Package", href: "https://www.npmjs.com/package/devcompass", kind: "external" },
        { label: "CLI GitHub Repository", href: "https://github.com/AjayBThorat-20/devcompass", kind: "external" },
        { label: "Docs Site Repo", href: "https://github.com/AjayBThorat-20/devcompass-document", kind: "external" },
      ],
      actions: [
        { type: "focus-node", label: "Inspect DevCompass Node", nodeId: "devcompass" },
        { type: "scroll", label: "Open Intelligence Lab", chapterId: "intelligence", href: "/#intelligence" },
        { type: "navigate", label: "Read Full Case Study", href: "/open-source/devcompass" },
      ],
      focusNodeId: "devcompass",
    },
    {
      id: "biocluster",
      intent: "biocluster",
      title: "ICT Mumbai Research Foundation (Mumbai Biocluster)",
      summary: `Ajay's current role (${mbc?.duration ?? "18 May 2026 - Present"}) at a Section-8 nonprofit biotech facility at ICT Mumbai. Sole full-stack developer of IndiaPharmaHub, Yantra, and Internal HRMS, plus core contributor to EMS and PCG 2026 operations.`,
      facts: [
        "IndiaPharmaHub (344 of 347 commits): B2B pharma/biopharma outsourcing marketplace rebuilt onto unified Next.js 16 + Prisma 7 (55 models) + NextAuth v5 + Redis Lua rate-limiting & SSE pub/sub + AWS S3 presigned URLs + Razorpay webhooks (CLS reduced 0.112 -> 0.006, 611 test files).",
        "Yantra (175 of 175 commits): Admin-mediated lab instrument booking & sample testing marketplace with 57 Prisma models, Custom vs Quick Study flows, blind-matching protections, PostgreSQL EXCLUDE overlap constraints + advisory locks, and consecutive GST invoicing (INV/YY-YY/XXXXXX).",
        "Internal HRMS (149 of 149 commits): 47 Prisma models covering FY leave accruals, HR PDF salary slips, Skill KPIs, Redis live-access permissions (keeping cookies under 4 KB), 138+ Jest tests, and 27 Playwright specs (initial dashboard HTML cut 605 KB -> 141 KB).",
        "Event Management System (EMS, 146 commits): Co-developed across Express/Prisma (115 models) & Next.js 16 featuring multi-floor interactive SVG venue maps, Tiptap Abstract reviews, attendance badge templates, and SSE live quizzes/polls.",
        "PCG 2026 Symposium (28–29 Sep 2026): Supported 400+ delegates and 70+ speakers, managing speaker logistics and collecting direct industry feedback on IndiaPharmaHub and Yantra.",
      ],
      keywords: [
        "mumbai biocluster",
        "biocluster",
        "ict mumbai",
        "indiapharmahub",
        "iph",
        "yantra",
        "hrms",
        "ems",
        "event management",
        "pcg 2026",
        "current job",
        "current role",
        "pharma",
        "razorpay",
      ],
      citations: [
        { label: "Mumbai Biocluster Role Details", href: "/experience/details/3", kind: "route" },
        { label: "IndiaPharmaHub Live", href: "https://www.indiapharmahub.com/", kind: "external" },
        { label: "Yantra Live", href: "https://yantra.mumbaibiocluster.org/", kind: "external" },
      ],
      actions: [
        { type: "focus-node", label: "Focus Mumbai Biocluster", nodeId: "mumbai-biocluster" },
        { type: "focus-node", label: "Focus IndiaPharmaHub", nodeId: "indiapharmahub" },
        { type: "navigate", label: "Open Role Breakdown", href: "/experience/details/3" },
      ],
      focusNodeId: "mumbai-biocluster",
    },
    {
      id: "renewalytics",
      intent: "renewalytics",
      title: "Renewalytics Services Pvt. Ltd. — Clean-Energy Telemetry",
      summary: `Junior Full Stack Developer (${renew?.duration ?? "18 March 2025 - 09 March 2026"}) building AI-powered renewable energy forecasting and scheduling platforms managing 3.22+ GW across 34+ sites and 13+ state grid networks.`,
      facts: [
        "FNS (Forecasting & Scheduling Platform): Real-time clean-energy asset scheduling and telemetry portal achieving >92% forecast accuracy across 3.22+ GW capacity with Highcharts analytics.",
        "ExcelFlow: Parallel BullMQ + Redis + PostgreSQL ingestion pipeline built to parse 15MB+ multi-sheet XLSB telemetry workbooks reliably across 33 solar and wind plants.",
        "RealSync: Automated synchronization and dispatch tooling linking grid compliance feeds with client monitoring dashboards.",
      ],
      keywords: [
        "renewalytics",
        "fns",
        "excelflow",
        "realsync",
        "energy",
        "solar",
        "wind",
        "gw",
        "3.22",
        "bullmq",
        "highcharts",
        "xlsb",
        "telemetry",
        "forecast",
      ],
      citations: [
        { label: "Renewalytics Role Details", href: "/experience/details/2", kind: "route" },
      ],
      actions: [
        { type: "focus-node", label: "Inspect Renewalytics Node", nodeId: "renewalytics" },
        { type: "focus-node", label: "Inspect FNS Node", nodeId: "fns" },
        { type: "navigate", label: "Read Renewalytics Details", href: "/experience/details/2" },
      ],
      focusNodeId: "renewalytics",
    },
    {
      id: "shypbuddy",
      intent: "shypbuddy",
      title: "ShypBUDDY PVT. LTD — E-Commerce Logistics Internship",
      summary: `Full-Stack Developer Intern (${shyp?.duration ?? "March 2024 - September 2024"}) engineering order management pipelines, Shopify synchronization, and 7+ 3PL courier API integrations.`,
      facts: [
        ...(shyp ? flattenDetailData(shyp.details[0]?.data).slice(0, 2) : []),
        "Tech Stack: Next.js, Supabase, Prisma ORM, Clerk Auth, Tailwind CSS, Shopify Admin/Webhook APIs, and 7+ 3PL courier APIs.",
      ],
      keywords: [
        "shypbuddy",
        "intern",
        "internship",
        "shopify",
        "courier",
        "logistics",
        "shipping",
        "3pl",
        "supabase",
        "clerk",
      ],
      citations: [
        { label: "ShypBUDDY Internship Details", href: "/experience/details/1", kind: "route" },
      ],
      actions: [
        { type: "focus-node", label: "Inspect ShypBUDDY Node", nodeId: "shypbuddy" },
        { type: "navigate", label: "Open Internship Breakdown", href: "/experience/details/1" },
      ],
      focusNodeId: "shypbuddy",
    },
    {
      id: "projects",
      intent: "projects",
      title: "Open-Source & Featured Engineering Projects",
      summary: `Ajay's portfolio highlights ${projectsData.length} public engineering builds alongside ${platformsCount} production company platforms: DevCompass (open-source npm CLI), Crime Predict, LinkedIn Clone, and Study Partner.`,
      facts: projectsData.map(
        (p) => `${p.title} (${p.kind}): ${p.techStack} — Case study at /work/${getWorkSlug(p.id)}.`
      ),
      keywords: [
        "project",
        "projects",
        "portfolio work",
        "crime predict",
        "crime-predict",
        "linkedin",
        "study partner",
        "android",
        "django",
        "case study",
      ],
      citations: projectsData.map((p) => ({
        label: p.title,
        href: `/work/${getWorkSlug(p.id)}`,
        kind: "route" as const,
      })),
      actions: [
        { type: "scroll", label: "Jump to Selected Work", chapterId: "projects", href: "/#projects" },
        { type: "focus-node", label: "Inspect Topology Graph", nodeId: "devcompass" },
      ],
      focusNodeId: "devcompass",
    },
    {
      id: "skills",
      intent: "skills",
      title: "Technical Stack & Production Frequency",
      summary: `Ajay works across ${skillsList.length} verified core technologies spanning Next.js, React, TypeScript, Node.js, PostgreSQL, Prisma ORM, Redis, BullMQ, Express, Python/Django, Docker, AWS S3/EC2, Razorpay, Highcharts, and Jest.`,
      facts: [
        `Top Core Stack: ${skillsList.slice(0, 12).join(", ")}.`,
        `Data & Infra Stack: ${skillsList.slice(12).join(", ")}.`,
        `Production Usage Counts Across Portfolio & Roles: Next.js (${getSkillUsage("Next.js")}), TypeScript (${getSkillUsage("TypeScript")}), Node.js (${getSkillUsage("Node.js")}), Prisma ORM (${getSkillUsage("Prisma ORM")}), PostgreSQL (${getSkillUsage("PostgreSQL")}), Redis (${getSkillUsage("Redis")}), AWS S3 (${getSkillUsage("AWS S3")}).`,
      ],
      keywords: [
        "skill",
        "skills",
        "tech stack",
        "stack",
        "technology",
        "technologies",
        "nextjs",
        "next.js",
        "react",
        "typescript",
        "nodejs",
        "node.js",
        "postgres",
        "postgresql",
        "prisma",
        "redis",
        "docker",
        "aws",
        "python",
        "django",
        "mongodb",
        "mysql",
        "tailwind",
        "gsap",
      ],
      citations: [
        { label: "Stack & Connections Chapter", href: "/#connections", kind: "section" },
        { label: "DevCompass Case Study", href: "/work/devcompass", kind: "route" },
      ],
      actions: [
        { type: "scroll", label: "View Stack & Connections", chapterId: "connections", href: "/#connections" },
        { type: "focus-node", label: "Highlight Next.js & TS Node", nodeId: "nextjs-ts" },
      ],
      focusNodeId: "nextjs-ts",
    },
    {
      id: "education",
      intent: "education",
      title: "Education, Certifications & Co-Curriculars",
      summary: `${educationData[0]?.course} (${educationData[0]?.passingYear}) and ${educationData[1]?.course} (${educationData[1]?.passingYear}) from the University of Mumbai, plus NPTEL and Postman certifications.`,
      facts: [
        ...educationData
          .slice(0, 2)
          .map((e) => `${e.course} — ${e.college} (${e.passingYear})`),
        ...certificationsData.map(
          (c) => `Certification: ${c.title} by ${c.organization} (${c.year})`
        ),
        ...coCurricularActivitiesData.map(
          (a) => `Co-Curricular: ${a.Name} — ${a.description}`
        ),
      ],
      keywords: [
        "education",
        "degree",
        "mca",
        "bsc",
        "college",
        "university",
        "mumbai university",
        "hiray",
        "patkar",
        "certification",
        "certifications",
        "nptel",
        "postman",
      ],
      citations: [
        { label: "Education & Credentials", href: "/#about", kind: "section" },
      ],
      actions: [
        { type: "scroll", label: "Jump to About & Credentials", chapterId: "about", href: "/#about" },
      ],
    },
    {
      id: "observatory",
      intent: "observatory",
      title: "Portfolio Architecture & AI Super Assistant",
      summary:
        "This portfolio runs on Next.js 16 (App Router) and React 19 with a clean 2D editorial layout, GSAP entrance motion, grounded AI assistant with interactive topic filtering, and Schema.org + llms.txt optimization.",
      facts: [
        `Architecture Topology: ${graph.nodes.length} typed nodes and ${graph.edges.length} edges mapping Ajay's employers, production platforms, and stack layers.`,
        "AI Assistant Stack: Single-column command sheet (`ObservatoryAssistant`) with monochrome `thinking-orbs` semantic status indicators, GSAP dialog animation, and citation-grounded retrieval over live TypeScript portfolio data.",
        "SEO, GEO & AEO: Unified JSON-LD schemas (Person, WebSite, ProfilePage, SoftwareApplication, ItemList), /llms.txt index, and AI crawler permissions.",
      ],
      keywords: [
        "gsap",
        "portfolio",
        "how is this built",
        "how was this built",
        "architecture of this site",
        "orb",
        "assistant",
        "seo",
        "geo",
        "aeo",
        "stack of this site",
      ],
      citations: [
        { label: "Portfolio Overview", href: "/#home", kind: "section" },
        { label: "Engineering Notes", href: "/#notes", kind: "section" },
        { label: "llms.txt Machine Context", href: "/llms.txt", kind: "external" },
      ],
      actions: [
        { type: "scroll", label: "View Engineering Notes", chapterId: "notes", href: "/#notes" },
        { type: "scroll", label: "Explore System Connections", chapterId: "connections", href: "/#connections" },
      ],
      focusNodeId: "nextjs-ts",
    },
    {
      id: "contact",
      intent: "contact",
      title: "Direct Contact & Availability",
      summary:
        "Ajay Thorat is based in Mumbai, Maharashtra, India and is open to full-stack engineering roles, distributed-system architecture work, and technical collaboration.",
      facts: [
        "Direct Email: ajaythorat988@gmail.com",
        "Portfolio Contact Section: ajaythorat.com/#contact",
        "Profiles: LinkedIn (ajaythorat-dev), GitHub (AjayBThorat-20), npm (~ajaybthorat-20)",
      ],
      keywords: [
        "contact",
        "hire",
        "email",
        "reach out",
        "talk to",
        "human",
        "ajay directly",
        "availability",
        "available",
        "role",
        "job",
        "linkedin",
        "github",
        "schedule",
        "call",
        "salary",
        "rate",
        "pricing",
      ],
      citations: [
        { label: "Contact Section", href: "/#contact", kind: "section" },
        { label: "Email Ajay", href: "mailto:ajaythorat988@gmail.com", kind: "external" },
        { label: "LinkedIn", href: "https://www.linkedin.com/in/ajaythorat-dev/", kind: "external" },
      ] satisfies AssistantCitation[],
      actions: [
        { type: "open-contact", label: "Go to Contact Form", chapterId: "contact", href: "/#contact" },
      ],
    },
  ];

  // Add project-specific entries for companion work cards so matching specific projects works sharply
  for (const project of [crimePredict, linkedinClone, studyPartner].filter(
    Boolean
  )) {
    if (!project) continue;
    const slug = getWorkSlug(project.id);
    entries.push({
      id: slug,
      intent: "projects",
      title: `${project.title} — ${project.kind}`,
      summary: project.discription,
      facts: [
        `Type: ${project.kind}`,
        `Tech Stack: ${project.techStack}`,
        `Repository: ${project.url}`,
      ],
      keywords: [
        project.title.toLowerCase(),
        slug,
        ...project.techStack.toLowerCase().split(", "),
      ],
      citations: [
        { label: `${project.title} Case Study`, href: `/work/${slug}`, kind: "route" },
        { label: "GitHub Repository", href: project.url, kind: "external" },
      ],
      actions: [
        { type: "focus-node", label: `Inspect ${project.title} Node`, nodeId: slug },
        { type: "navigate", label: "Open Case Study", href: `/work/${slug}` },
      ],
      focusNodeId: slug,
    });
  }

  return { entries, yearsExperience, platformsCount, skillsList };
}
