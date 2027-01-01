"use client";

import Link from "next/link";
import React, { useMemo, useState } from "react";
import { FaArrowRight } from "react-icons/fa";
import RevealText from "@/Components/UI/RevealText";
import { skillsData } from "@/constants/about";
import { getSkillSourceCount, getSkillUsage } from "@/lib/experience";
import { generateObservatoryGraph } from "@/lib/observatory/graph";
import {
  useHoveredNodeId,
  useNetworkKindFilter,
  useSelectedNodeId,
} from "@/lib/observatory/store";
import { observatoryStore } from "@/lib/observatory/timeline";
import type { NodeKind } from "@/types/observatory";

interface Discipline {
  index: string;
  title: string;
  summary: string;
  evidence: string;
  stack: string[];
}

const DISCIPLINES: Discipline[] = [
  {
    index: "01",
    title: "Frontend Engineering",
    summary:
      "Server-rendered React and Next.js App Router architectures engineered for hydration safety, minimal layout shift, and interactive domain tooling.",
    evidence:
      "Reduced CLS from 0.112 to 0.006 on IndiaPharmaHub, built multi-floor SVG venue map editors on EMS, and cut HRMS landing HTML payload from 489 KB to 24 KB.",
    stack: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind CSS v4",
      "Highcharts",
      "D3.js",
    ],
  },
  {
    index: "02",
    title: "Backend Engineering",
    summary:
      "Type-safe REST APIs, Next.js Server Actions, background job orchestration, and real-time event streaming built to stay deterministic under load.",
    evidence:
      "Architected BullMQ parallel worksheet pipelines on ExcelFlow, dual in-process + auto-reviving Redis SSE pub/sub on IPH, and Express/Prisma APIs across EMS.",
    stack: [
      "Node.js",
      "Express.js",
      "Python / Django",
      "BullMQ",
      "Server Actions",
      "SSE",
    ],
  },
  {
    index: "03",
    title: "Database Architecture",
    summary:
      "Relational and multi-database data modeling with strict integrity constraints, fuzzy trigram search, advisory locking, and disciplined query budgets.",
    evidence:
      "Designed PostgreSQL/Prisma schemas across 47–115 models with pg_trgm search, PostgreSQL EXCLUDE booking overlap locks on Yantra, and dual MySQL + MongoDB pipelines on FNS.",
    stack: [
      "PostgreSQL",
      "Prisma ORM",
      "MySQL",
      "MongoDB",
      "SQLite",
      "Redis",
    ],
  },
  {
    index: "04",
    title: "Infrastructure & Cloud",
    summary:
      "End-to-end production operations spanning object-storage media pipelines, VPS/EC2 provisioning, reverse proxying, and automated disaster backups.",
    evidence:
      "Implemented AWS S3 presigned uploads and Sharp /api/files resizing proxies, PM2 process watchdogs, Nginx reverse proxies, and automated database backup rotations.",
    stack: [
      "AWS S3",
      "AWS EC2",
      "Digital Ocean",
      "Bluehost VPS",
      "Nginx",
      "PM2",
      "Docker",
    ],
  },
  {
    index: "05",
    title: "System Design",
    summary:
      "Marketplace, blind-matching, financial billing, and high-volume ingestion workflows built with atomic state transitions and zero ambiguous ownership.",
    evidence:
      "Engineered Razorpay webhooks + atomic consecutive GST invoicing (INV/YY-YY/XXXXXX), Client-Lab blind mediation on Yantra, and binary-search + date-indexed 15MB+ XLSB parsing.",
    stack: [
      "Razorpay",
      "pdf-lib",
      "ExcelJS",
      "Single-org Migration",
      "RBAC",
    ],
  },
  {
    index: "06",
    title: "Software Security",
    summary:
      "Defense-in-depth across session architecture, RBAC privilege boundaries, command execution, cryptography, and automated static security gates.",
    evidence:
      "Hardened DevCompass v7.0.0 with Sigstore TUF/Rekor DSSE provenance verification, `.tgz` malware & slopsquatting inspection, canonical symlink `allowedRoots` across 9 MCP tools, salted scrypt + AES-256-GCM storage, Ed25519 evidence bundles, CodeQL, OpenSSF Scorecard & SLSA v1.",
    stack: [
      "NextAuth v5",
      "Clerk Auth",
      "JWT",
      "Lua Rate Limiter",
      "CodeQL",
      "OpenSSF Scorecard",
    ],
  },
  {
    index: "07",
    title: "Automation & Quality",
    summary:
      "Change-impact verification, automated data ingestion, and release pipelines that eliminate manual regressions and shrink feedback loops.",
    evidence:
      "Built madge dependency-graph test-affected runners backing 611 test files on IPH, import-graph/V8 runners cutting EMS CI time from ~13m, and RFC 8058 email campaign pipelines.",
    stack: [
      "Jest",
      "Vitest",
      "Playwright",
      "GitHub Actions",
      "madge",
      "SFTP / FTP Automation",
    ],
  },
];

const CATEGORIES = [
  "All",
  "Languages",
  "Frameworks",
  "Databases",
  "Tools",
] as const;

const KIND_FILTERS: { value: "all" | NodeKind; label: string }[] = [
  { value: "all", label: "All Nodes" },
  { value: "project", label: "Projects" },
  { value: "service", label: "Services" },
  { value: "technology", label: "Technologies" },
];

function getSkillCategory(skillText: string): (typeof CATEGORIES)[number] {
  const languages = ["Node.js", "Python", "JavaScript", "TypeScript"];
  const frameworks = [
    "Next.js",
    "React.js",
    "Express.js",
    "Bootstrap",
    "Tailwind CSS",
  ];
  const databases = [
    "MySQL",
    "MongoDB",
    "SQL Server",
    "Prisma ORM",
    "Supabase",
    "PostgreSQL",
    "Redis",
  ];
  if (languages.includes(skillText)) return "Languages";
  if (frameworks.includes(skillText)) return "Frameworks";
  if (databases.includes(skillText)) return "Databases";
  return "Tools";
}

export default function ConnectionsChapter() {
  const [selectedCategory, setSelectedCategory] =
    useState<(typeof CATEGORIES)[number]>("All");
  const sourceCount = getSkillSourceCount();

  const selectedNodeId = useSelectedNodeId();
  const hoveredNodeId = useHoveredNodeId();
  const kindFilter = useNetworkKindFilter();

  const graph = useMemo(() => generateObservatoryGraph(), []);
  const activeId = hoveredNodeId ?? selectedNodeId ?? "devcompass";

  const filteredNodes = useMemo(() => {
    if (kindFilter === "all") return graph.nodes;
    return graph.nodes.filter((n) => n.kind === kindFilter);
  }, [graph.nodes, kindFilter]);

  const activeNode = useMemo(
    () => graph.nodes.find((n) => n.id === activeId) ?? graph.nodes[0],
    [activeId, graph.nodes]
  );

  const incidentConnections = useMemo(() => {
    return graph.edges
      .filter(
        (e) => e.source === activeNode.id || e.target === activeNode.id
      )
      .map((e) => {
        const peerId = e.source === activeNode.id ? e.target : e.source;
        const peer = graph.nodes.find((n) => n.id === peerId);
        return {
          relation: e.relation,
          direction: e.source === activeNode.id ? "outbound" : "inbound",
          peer,
        };
      })
      .filter((entry) => Boolean(entry.peer));
  }, [activeNode.id, graph.edges, graph.nodes]);

  const filteredSkills =
    selectedCategory === "All"
      ? skillsData
      : skillsData.filter((s) => getSkillCategory(s.text) === selectedCategory);

  return (
    <section
      id="chapter-connections"
      aria-labelledby="connections-heading"
      className="relative py-8 md:py-14"
    >
      <div id="connections" className="container-custom section scroll-mt-24">
        <div className="max-w-7xl mx-auto space-y-12">
          {/* Chapter Intro + Filter Controls */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl space-y-4 bg-card/85 px-5 py-4 border-l-2 border-primary/65 rounded-r-md">
              <div className="eyebrow">
                <span className="text-primary">02</span>
                <span>Connections · System Topology &amp; Disciplines</span>
              </div>
              <RevealText
                as="h2"
                text="How platforms, services, and tools connect."
                className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-foreground"
              />
              <p
                id="connections-heading"
                className="text-base md:text-lg text-muted-foreground leading-relaxed"
              >
                Explore the deterministic dependency network linking verified
                production platforms, organizations, and core engineering layers.
              </p>
            </div>

            <div
              data-interactive-surface="true"
              className="panel p-2.5 flex flex-wrap gap-1.5 shrink-0"
              role="group"
              aria-label="Filter spatial network by node kind"
            >
              {KIND_FILTERS.map((f) => {
                const active = kindFilter === f.value;
                return (
                  <button
                    key={f.value}
                    type="button"
                    aria-pressed={active}
                    onClick={() => observatoryStore.setNetworkKindFilter(f.value)}
                    className={`px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider border transition-colors ${
                      active
                        ? "border-primary bg-primary text-primary-foreground font-semibold"
                        : "border-border bg-background/60 text-muted-foreground hover:border-primary/60 hover:text-foreground"
                    }`}
                  >
                    {f.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Inline Legend Strip */}
          <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-[10px] uppercase tracking-[0.15em] text-muted-foreground">
            <span>
              <span className="text-primary">Project</span> ·{" "}
              <span className="text-secondary">Service</span> ·{" "}
              <span>Technology Network</span>
            </span>
            <span className="text-primary font-semibold">
              Active Node: {activeNode.label}
            </span>
          </div>

          {/* Full Accessible HTML List Alternative + Selected Node Detail */}
          <div
            data-interactive-surface="true"
            className="panel p-5 md:p-7 grid grid-cols-1 lg:grid-cols-12 gap-6"
          >
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center justify-between gap-3 border-b border-border pb-3">
                <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-primary">
                  Interactive Topology Directory ({filteredNodes.length} Nodes)
                </h3>
                <span className="font-mono text-[11px] text-muted-foreground">
                  Keyboard &amp; pointer synchronized
                </span>
              </div>

              <div
                className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2"
                role="list"
                aria-label="Observatory network nodes"
              >
                {filteredNodes.map((node) => {
                  const isSelected = activeNode.id === node.id;
                  return (
                    <button
                      key={node.id}
                      type="button"
                      onClick={() => observatoryStore.setSelectedNodeId(node.id)}
                      onMouseEnter={() => observatoryStore.setHoveredNodeId(node.id)}
                      onMouseLeave={() => observatoryStore.setHoveredNodeId(null)}
                      aria-pressed={isSelected}
                      className={`text-left px-3 py-2.5 border transition-colors flex flex-col gap-0.5 ${
                        isSelected
                          ? "border-primary bg-primary/15 text-foreground"
                          : "border-border bg-background/55 text-muted-foreground hover:border-primary/55 hover:text-foreground"
                      }`}
                    >
                      <span className="font-mono text-[10px] uppercase tracking-wider text-primary">
                        {node.kind}
                      </span>
                      <span className="text-sm font-semibold truncate text-foreground">
                        {node.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-5 border-t lg:border-t-0 lg:border-l border-border pt-5 lg:pt-0 lg:pl-6 flex flex-col justify-between gap-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.16em]">
                  <span className="text-primary">{activeNode.kind}</span>
                  {activeNode.metricsLabel && (
                    <span className="text-secondary">
                      {activeNode.metricsLabel}
                    </span>
                  )}
                </div>

                <h4 className="text-2xl font-black text-foreground">
                  {activeNode.label}
                </h4>

                <p className="text-sm leading-relaxed text-muted-foreground">
                  {activeNode.summary}
                </p>

                <div className="space-y-2 pt-2">
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                    Connected Neighbors ({incidentConnections.length})
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {incidentConnections.map(({ relation, peer }, idx) => (
                      <button
                        key={`${peer!.id}-${idx}`}
                        type="button"
                        onClick={() =>
                          observatoryStore.setSelectedNodeId(peer!.id)
                        }
                        className="border border-border bg-background/60 hover:border-primary/60 px-2.5 py-1 font-mono text-[11px] text-foreground transition-colors"
                      >
                        <span className="text-primary">{relation}</span>{" "}
                        <span>{peer!.label}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {activeNode.href && (
                <Link
                  href={activeNode.href}
                  className="btn-secondary w-fit px-4 py-2 text-xs font-mono uppercase tracking-wider"
                >
                  <span>Inspect {activeNode.label}</span>
                  <FaArrowRight className="w-3 h-3" />
                </Link>
              )}
            </div>
          </div>

          {/* Seven Engineering Disciplines Matrix (#expertise anchor preserved) */}
          <div id="expertise" className="scroll-mt-24 space-y-6">
            <div className="space-y-2">
              <div className="eyebrow">
                <span className="text-primary">Seven-Layer Architecture</span>
              </div>
              <h3 className="text-2xl md:text-3xl font-black text-foreground">
                Engineering Depth Across Production Systems
              </h3>
            </div>

            <div className="panel divide-y divide-border overflow-hidden">
              {DISCIPLINES.map((discipline) => (
                <article
                  key={discipline.index}
                  className="p-6 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start hover:bg-muted/35 transition-colors"
                >
                  <div className="lg:col-span-4 space-y-2">
                    <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.18em] text-primary">
                      <span>{discipline.index}</span>
                      <span
                        className="h-px w-6 bg-primary/50"
                        aria-hidden="true"
                      />
                    </div>
                    <h4 className="text-xl md:text-2xl font-black text-foreground">
                      {discipline.title}
                    </h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {discipline.summary}
                    </p>
                  </div>

                  <div className="lg:col-span-5 space-y-2">
                    <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
                      Verified Production Evidence
                    </p>
                    <p className="text-sm md:text-base leading-relaxed text-foreground/90">
                      {discipline.evidence}
                    </p>
                  </div>

                  <div className="lg:col-span-3">
                    <ul
                      className="flex flex-wrap gap-1.5"
                      aria-label={`${discipline.title} technologies`}
                    >
                      {discipline.stack.map((item) => (
                        <li
                          key={item}
                          className="border border-border bg-background/60 px-2.5 py-1 font-mono text-[11px] uppercase tracking-wide text-muted-foreground"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Verified Stack Evidence Ledger (#skills anchor preserved) */}
          <div
            id="skills"
            data-interactive-surface="true"
            className="scroll-mt-28 panel p-6 md:p-10 space-y-8"
          >
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-border pb-6">
              <div className="space-y-2">
                <div className="eyebrow">
                  <span className="text-primary">Stack Ledger</span>
                </div>
                <h3 className="text-2xl md:text-3xl font-black text-foreground">
                  Verified Production Stack
                </h3>
                <p className="text-sm text-muted-foreground">
                  Occurrence count indicates how many documented roles and
                  projects (out of {sourceCount}) directly employ each
                  technology.
                </p>
              </div>

              <div
                role="tablist"
                aria-label="Filter stack ledger by category"
                className="flex gap-2 overflow-x-auto hide-scrollbar pb-1"
              >
                {CATEGORIES.map((category) => {
                  const isSelected = selectedCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => setSelectedCategory(category)}
                      className={`shrink-0 px-3.5 py-2 font-mono text-xs uppercase tracking-wider border transition-colors ${
                        isSelected
                          ? "border-primary bg-primary text-primary-foreground font-semibold"
                          : "border-border bg-background/60 text-muted-foreground hover:border-primary/60 hover:text-foreground"
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
              {filteredSkills.map((skill) => {
                const count = getSkillUsage(skill.text);
                return (
                  <div
                    key={skill.id}
                    className="border border-border bg-background/55 px-3.5 py-3 flex items-center justify-between gap-2 hover:border-primary/60 transition-colors"
                  >
                    <span className="text-sm font-medium text-foreground truncate">
                      {skill.text}
                    </span>
                    {count > 0 && (
                      <span
                        className="font-mono text-xs font-bold text-primary shrink-0 tabular-nums"
                        title={`Used across ${count} of ${sourceCount} roles and projects`}
                      >
                        {count}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
