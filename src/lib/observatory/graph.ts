import type {
  DevCompassSampleNode,
  GraphEdge,
  GraphNode,
  ObservatoryGraph,
} from "@/types/observatory";

/**
 * Generates the deterministic spatial ProjectNetwork representing Ajay's verified
 * portfolio projects, production services/employers, and core technologies.
 */
export function generateObservatoryGraph(): ObservatoryGraph {
  const nodes: GraphNode[] = [
    {
      id: "devcompass",
      label: "DevCompass",
      kind: "project",
      position: [0.0, 0.35, 0.4],
      href: "/work/devcompass",
      summary:
        "Open-source v7.0.0 30-command CLI, 9-tool MCP server, GitHub Action & Next.js 16 docs site for JS/TS, Python/Go/Rust/Java, and container security (local GitHub Advisory DB, AST reachability, Sigstore provenance, policy floors & verified auto-fix).",
      metricsLabel: "v7.0.0 · 30 Commands",
    },
    {
      id: "indiapharmahub",
      label: "IndiaPharmaHub",
      kind: "project",
      position: [-2.45, 1.05, 0.9],
      href: "/experience/details/3",
      summary:
        "B2B pharma/biopharma outsourcing marketplace at Mumbai Biocluster (344 of 347 commits; 55 Prisma models, NextAuth v5, Razorpay GST, SSE).",
      metricsLabel: "Sole Developer",
    },
    {
      id: "yantra",
      label: "Yantra",
      kind: "project",
      position: [-2.75, -0.55, -0.55],
      href: "/experience/details/3",
      summary:
        "Admin-mediated lab instrument booking & sample testing marketplace (175 of 175 commits; 57 Prisma models, blind-matching & GST billing).",
      metricsLabel: "Sole Developer",
    },
    {
      id: "ems",
      label: "Biocluster EMS",
      kind: "project",
      position: [-1.45, -1.65, 1.15],
      href: "/experience/details/3",
      summary:
        "Event Management System co-developed across Express/Prisma (115 models) & Next.js 16 featuring multi-floor SVG venue maps, Abstracts, and live games.",
      metricsLabel: "146 commits",
    },
    {
      id: "hrms",
      label: "Internal HRMS",
      kind: "project",
      position: [-3.35, 0.28, -1.45],
      href: "/experience/details/3",
      summary:
        "Internal HR operations platform covering attendance, FY leave accruals, PDF salary slips, and Skill KPIs (149 of 149 commits; 47 models).",
      metricsLabel: "Sole Developer",
    },
    {
      id: "fns",
      label: "FNS Platform",
      kind: "project",
      position: [2.55, 1.08, -0.45],
      href: "/experience/details/2",
      summary:
        "Flagship renewable energy forecasting & scheduling platform managing 3.22+ GW across 34+ sites with >92% forecast accuracy.",
      metricsLabel: "3.22+ GW managed",
    },
    {
      id: "excelflow",
      label: "ExcelFlow",
      kind: "project",
      position: [2.9, -0.48, 0.85],
      href: "/experience/details/2",
      summary:
        "Parallel BullMQ + PostgreSQL ingestion pipeline processing 15MB+ multi-sheet XLSB telemetry across 33 solar and wind plants.",
      metricsLabel: "33 plants",
    },
    {
      id: "crime-predict",
      label: "Crime Predict",
      kind: "project",
      position: [1.35, -1.68, -1.2],
      href: "/work/crime-predict",
      summary:
        "Full-stack crime data visualization and legal-reference platform built with React, Python/Django, JWT, and SQLite3.",
    },
    {
      id: "linkedin-clone",
      label: "LinkedIn Clone",
      kind: "project",
      position: [2.15, 0.18, 1.85],
      href: "/work/linkedin-clone",
      summary:
        "Social networking build featuring NextAuth.js Google OAuth, dynamic feed CRUD, events, and Tailwind CSS theming.",
    },
    {
      id: "study-partner",
      label: "Study Partner",
      kind: "project",
      position: [0.45, -1.85, 1.95],
      href: "/work/study-partner",
      summary:
        "Android Java & SQLite learning application built to widen programming education access in tier-2 Indian cities.",
    },
    {
      id: "mumbai-biocluster",
      label: "Mumbai Biocluster",
      kind: "service",
      position: [-2.1, 0.18, 0.12],
      href: "/experience/details/3",
      summary:
        "ICT Mumbai Research Foundation (May 2026 – Present): Section-8 biotech hub operating IndiaPharmaHub, Yantra, HRMS, EMS, and PCG 2026.",
    },
    {
      id: "renewalytics",
      label: "Renewalytics",
      kind: "service",
      position: [2.25, 0.28, 0.1],
      href: "/experience/details/2",
      summary:
        "Renewable energy forecasting & grid compliance (Mar 2025 – Mar 2026): FNS, ExcelFlow, and RealSync across 13+ state networks.",
    },
    {
      id: "shypbuddy",
      label: "ShypBUDDY",
      kind: "service",
      position: [1.15, 1.52, 1.3],
      href: "/experience/details/1",
      summary:
        "E-commerce shipping logistics internship (Mar – Sep 2024): Order management, Shopify sync, and 7+ 3PL courier integrations.",
    },
    {
      id: "nextjs-ts",
      label: "Next.js & TypeScript",
      kind: "technology",
      position: [-0.55, 1.65, -0.45],
      href: "/#skills",
      summary:
        "Server-first App Router rendering, Server Actions, strict TypeScript architectures, and performance-tuned hydration.",
    },
    {
      id: "postgres-prisma",
      label: "PostgreSQL & Prisma",
      kind: "technology",
      position: [-0.85, -0.65, -1.65],
      href: "/#skills",
      summary:
        "Relational schema architecture across 47–115 models, pg_trgm search, EXCLUDE constraints, and transactional integrity.",
    },
    {
      id: "redis-bullmq",
      label: "Redis & BullMQ",
      kind: "technology",
      position: [0.95, 1.25, -1.5],
      href: "/#skills",
      summary:
        "TTL-jitter caching, Lua rate limiters, SSE pub/sub revival, and parallel worksheet processing queues.",
    },
    {
      id: "nodejs-d3",
      label: "Node.js & AST / D3.js",
      kind: "technology",
      position: [0.58, 0.25, 1.75],
      href: "/#skills",
      summary:
        "30-command CLI tooling, oxc-parser AST reachability/dead-code analysis, Sigstore verification, SQLite snapshots, stdio MCP server, and 5-layout D3 v7 dependency graphs powering DevCompass.",
    },
    {
      id: "aws-infra",
      label: "AWS, PM2 & Nginx",
      kind: "technology",
      position: [-1.4, 1.32, -1.55],
      href: "/#skills",
      summary:
        "S3 presigned uploads, Sharp media resizing, EC2/VPS hardening, PM2 watchdogs, and automated database backups.",
    },
  ];

  const edges: GraphEdge[] = [
    { source: "mumbai-biocluster", target: "indiapharmahub", relation: "operates" },
    { source: "mumbai-biocluster", target: "yantra", relation: "operates" },
    { source: "mumbai-biocluster", target: "ems", relation: "operates" },
    { source: "mumbai-biocluster", target: "hrms", relation: "operates" },
    { source: "renewalytics", target: "fns", relation: "operates" },
    { source: "renewalytics", target: "excelflow", relation: "operates" },
    { source: "shypbuddy", target: "nextjs-ts", relation: "built-with" },
    { source: "nodejs-d3", target: "devcompass", relation: "powers" },
    { source: "nextjs-ts", target: "devcompass", relation: "documents" },
    { source: "nextjs-ts", target: "indiapharmahub", relation: "powers" },
    { source: "nextjs-ts", target: "yantra", relation: "powers" },
    { source: "nextjs-ts", target: "hrms", relation: "powers" },
    { source: "nextjs-ts", target: "ems", relation: "powers" },
    { source: "nextjs-ts", target: "fns", relation: "powers" },
    { source: "nextjs-ts", target: "linkedin-clone", relation: "powers" },
    { source: "postgres-prisma", target: "indiapharmahub", relation: "persists" },
    { source: "postgres-prisma", target: "yantra", relation: "persists" },
    { source: "postgres-prisma", target: "hrms", relation: "persists" },
    { source: "postgres-prisma", target: "ems", relation: "persists" },
    { source: "postgres-prisma", target: "excelflow", relation: "persists" },
    { source: "redis-bullmq", target: "indiapharmahub", relation: "streams" },
    { source: "redis-bullmq", target: "excelflow", relation: "queues" },
    { source: "redis-bullmq", target: "fns", relation: "caches" },
    { source: "aws-infra", target: "indiapharmahub", relation: "hosts" },
    { source: "aws-infra", target: "yantra", relation: "hosts" },
    { source: "aws-infra", target: "hrms", relation: "hosts" },
    { source: "devcompass", target: "nextjs-ts", relation: "audits" },
    { source: "devcompass", target: "postgres-prisma", relation: "monitors" },
    { source: "crime-predict", target: "postgres-prisma", relation: "models" },
    { source: "study-partner", target: "nodejs-d3", relation: "companion" },
  ];

  return { nodes, edges };
}

/**
 * Deterministic simulated sample dependency graph for Chapter 03 (Intelligence)
 * DevCompass Lab. All findings are explicitly marked `simulated: true`.
 */
export const DEVCOMPASS_DEMO_GRAPH: readonly DevCompassSampleNode[] = [
  {
    id: "devcompass-cli",
    name: "devcompass v7.0.0",
    version: "CLI / MCP Workspace (Sample)",
    kind: "root",
    riskLevel: "low",
    findingLabel: "Simulated ScanPlan root · JS/TS + Python/Go + Container ready",
    suggestedAction:
      "Run `devcompass scan` or inspect transitive reachability paths before gating CI.",
    codemodPreview: "devcompass scan --incremental --fail-on high --reachable-only",
    dependencies: [
      "commander-sample",
      "d3-graph-sample",
      "sqlite-cache-sample",
    ],
    simulated: true,
  },
  {
    id: "commander-sample",
    name: "cli-parser-demo",
    version: "2.4.1 (Simulated)",
    kind: "direct",
    riskLevel: "low",
    findingLabel: "Simulated check · verified Sigstore provenance & MIT license",
    suggestedAction: "Retain pinned minor version; pre-install check passed cleanly.",
    codemodPreview: "devcompass check cli-parser-demo --strict",
    dependencies: ["arg-token-sample"],
    simulated: true,
  },
  {
    id: "d3-graph-sample",
    name: "graph-layout-demo",
    version: "1.9.0 (Simulated)",
    kind: "direct",
    riskLevel: "moderate",
    findingLabel:
      "Simulated advisory · transitive CVE flagged as `function-not-reached` via AST call graph",
    suggestedAction:
      "Preview non-breaking upgrade or pin transitive override with `--verify` test rollback.",
    codemodPreview: "devcompass fix --overrides --verify --dry-run",
    dependencies: ["quadtree-sample"],
    simulated: true,
  },
  {
    id: "sqlite-cache-sample",
    name: "local-store-demo",
    version: "0.8.4 (Simulated)",
    kind: "direct",
    riskLevel: "elevated",
    findingLabel: "Simulated CISA KEV finding · `function-reachable` from entry handler",
    suggestedAction:
      "Apply `--migrate-syntax` AST codemod preview before upgrading; one-command `fix undo` available.",
    codemodPreview:
      "- store.openSync(path)\n+ await store.open(path, { readonly: false })",
    dependencies: ["quadtree-sample", "arg-token-sample"],
    simulated: true,
  },
  {
    id: "quadtree-sample",
    name: "spatial-index-demo",
    version: "1.2.0 (Simulated)",
    kind: "transitive",
    riskLevel: "low",
    findingLabel: "Simulated transitive leaf · shared by 2 nodes",
    suggestedAction:
      "Deduplicate via lockfile resolution once parent updates.",
    codemodPreview: "No direct manifest edit needed (transitive).",
    dependencies: [],
    simulated: true,
  },
  {
    id: "arg-token-sample",
    name: "token-sanitizer-demo",
    version: "1.0.3 (Simulated)",
    kind: "transitive",
    riskLevel: "moderate",
    findingLabel:
      "Simulated transitive notice · verify argv escaping policy",
    suggestedAction:
      "Keep execFile argv boundary verified in CI test suite.",
    codemodPreview: "Verified argv array invocation (no shell interpolation).",
    dependencies: [],
    simulated: true,
  },
] as const;
