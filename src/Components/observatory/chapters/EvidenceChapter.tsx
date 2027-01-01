"use client";

import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useRef, useState } from "react";
import { FaArrowRight, FaBook, FaBoxOpen, FaGithub } from "react-icons/fa";
import GithubContributions from "@/Components/Projects/githubContributions";
import ClampText from "@/Components/UI/ClampText";
import RevealText from "@/Components/UI/RevealText";
import { projectsData, type ProjectItem } from "@/constants/project";
import { getWorkSlug } from "@/lib/work";
import { useHoveredNodeId, useSelectedNodeId } from "@/lib/observatory/store";
import { observatoryStore } from "@/lib/observatory/timeline";

const PROJECT_NODE_MAP: Record<number, string> = {
  4: "devcompass",
  1: "crime-predict",
  2: "linkedin-clone",
  3: "study-partner",
};

const SLIDE_MS = 4500;
const pad = (n: number) => String(n).padStart(2, "0");

const ENGINEERING_NOTES = [
  {
    index: "NOTE 01",
    title: "Next.js 16 Server-First Architecture & Grounded AI Systems",
    summary:
      "The portfolio pairs server-rendered Next.js 16 App Router HTML and Schema.org JSON-LD with an interactive citation-grounded AI assistant.",
    points: [
      "Semantic sections render complete content on initial server response for instant First Contentful Paint, screen-reader navigation, and reliable indexing by search and AI retrieval crawlers.",
      "Interactive features—including the DevCompass simulated dependency lab, project topology inspector, and AI assistant topic bay—hydrate progressively and honor prefers-reduced-motion cleanly.",
    ],
  },
  {
    index: "NOTE 02",
    title: "DevCompass v7.0.0 Security Platform, MCP Server & Evidence Replay",
    summary:
      "Evolved from an npm dependency CLI into a 30-command supply-chain security platform spanning JS/TS, Python, Go, Rust, Java, Linux containers, stdio MCP tools, and tamper-evident release bundles.",
    points: [
      "Enforces pre-install transitive vetting (`check`/`protect`), streaming `.tgz` malware & AI slopsquatting inspection, full Sigstore TUF/Rekor DSSE provenance verification, salted `scrypt` + AES-256-GCM local secret storage, canonical symlink `allowedRoots` in its 9-tool MCP server, and local CC BY 4.0 GitHub Advisory DB SQLite snapshots (`cve sync`).",
      "Pairs `oxc-parser` AST reachability & dead-symbol checks (`reachability` / `unused`) with `--verify` test-rollback auto-fix, non-overridable org/team policy floors, SHA-256/Ed25519 Release Evidence Bundles, CodeQL, OpenSSF Scorecard, SLSA provenance v1, 537 unit tests (88.45% coverage), and a 17-route Next.js 16 documentation site.",
    ],
  },
] as const;

export default function EvidenceChapter() {
  const [currentImageIndexes, setCurrentImageIndexes] = useState<number[]>(
    Array(projectsData.length).fill(0)
  );
  const holdRef = useRef<{ hover: number | null; focus: number | null }>({
    hover: null,
    focus: null,
  });
  const skipNextRef = useRef<boolean[]>(Array(projectsData.length).fill(false));

  const selectedNode = useSelectedNodeId();
  const hoveredNode = useHoveredNodeId();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const interval = setInterval(() => {
      const { hover, focus } = holdRef.current;
      const skip = skipNextRef.current;
      skipNextRef.current = Array(projectsData.length).fill(false);
      setCurrentImageIndexes((prev) =>
        prev.map((index, projectIdx) => {
          if (
            projectIdx === hover ||
            projectIdx === focus ||
            skip[projectIdx]
          ) {
            return index;
          }
          return index === projectsData[projectIdx].pictures.length - 1
            ? 0
            : index + 1;
        })
      );
    }, SLIDE_MS);

    return () => clearInterval(interval);
  }, []);

  const goToImage = (projectIdx: number, imageIdx: number) => {
    skipNextRef.current[projectIdx] = true;
    setCurrentImageIndexes((prev) =>
      prev.map((current, idx) => (idx === projectIdx ? imageIdx : current))
    );
  };

  const entries = projectsData.map((project, index) => ({
    project,
    index,
    nodeId: PROJECT_NODE_MAP[project.id] ?? "devcompass",
  }));
  const featured = entries.find((e) => e.project.featured) ?? entries[0];
  const companions = entries.filter(
    (e) => e.project.id !== featured.project.id
  );

  return (
    <section
      id="chapter-evidence"
      aria-labelledby="evidence-heading"
      className="relative py-8 md:py-14"
    >
      <div
        id="projects"
        data-interactive-surface="true"
        className="container-custom section scroll-mt-24 space-y-14"
      >
        <div className="max-w-7xl mx-auto space-y-12">
          {/* Editorial Intro (3D recedes so oversized screenshots & architecture lead) */}
          <div className="max-w-3xl space-y-4 bg-card/85 px-5 py-4 border-l-2 border-primary/65 rounded-r-md">
            <div className="eyebrow">
              <span className="text-primary">04</span>
              <span>Evidence · Case Studies &amp; Engineering Notes</span>
            </div>
            <RevealText
              as="h2"
              text="Shipped tools, captures, and technical architecture."
              className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-foreground"
            />
            <p
              id="evidence-heading"
              className="text-base md:text-lg text-muted-foreground leading-relaxed"
            >
              Verified open-source and independent software builds led by{" "}
              <span className="font-semibold text-primary">DevCompass</span>,
              accompanied by real CLI/UI captures and architectural notes.
            </p>
          </div>

          {/* Dedicated DevCompass Flagship Case Study */}
          <article
            id={`project-card-${featured.nodeId}`}
            onMouseEnter={() => {
              holdRef.current.hover = featured.index;
              observatoryStore.setHoveredNodeId(featured.nodeId);
            }}
            onMouseLeave={() => {
              if (holdRef.current.hover === featured.index) {
                holdRef.current.hover = null;
              }
              observatoryStore.setHoveredNodeId(null);
            }}
            className={`entry-card overflow-hidden grid lg:grid-cols-12 border ${
              selectedNode === "devcompass" || hoveredNode === "devcompass"
                ? "border-primary/70"
                : "border-border"
            }`}
          >
            <div className="lg:col-span-6 flex flex-col border-b lg:border-b-0 lg:border-r border-border">
              <div className="relative overflow-hidden bg-muted/60 min-h-65 aspect-4/3 lg:aspect-auto lg:flex-1 lg:min-h-100">
                <div className="absolute inset-4 md:inset-7">
                  <Image
                    src={
                      featured.project.pictures[
                        currentImageIndexes[featured.index]
                      ].picture
                    }
                    alt={`DevCompass CLI — screenshot ${
                      currentImageIndexes[featured.index] + 1
                    } by Ajay Thorat`}
                    fill
                    sizes="(min-width: 1280px) 600px, (min-width: 1024px) 48vw, calc(100vw - 3rem)"
                    className="object-contain"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between gap-4 border-t border-border px-5 py-3">
                <div
                  className="flex items-center gap-3"
                  role="group"
                  aria-label="DevCompass screenshots"
                >
                  {featured.project.pictures.map((pic, imageIdx) => {
                    const isCurrent =
                      currentImageIndexes[featured.index] === imageIdx;
                    return (
                      <button
                        key={pic.picture}
                        type="button"
                        onClick={() => goToImage(featured.index, imageIdx)}
                        aria-label={`Show screenshot ${imageIdx + 1} of ${
                          featured.project.pictures.length
                        }`}
                        aria-current={isCurrent}
                        className={`relative h-1 rounded-full transition-all duration-300 after:absolute after:content-[''] after:-inset-y-5 after:-inset-x-1.5 ${
                          isCurrent
                            ? "w-8 bg-primary"
                            : "w-4 bg-foreground/25 hover:bg-foreground/55"
                        }`}
                      />
                    );
                  })}
                </div>
                <span className="font-mono text-xs text-muted-foreground tabular-nums">
                  {pad(currentImageIndexes[featured.index] + 1)} /{" "}
                  {pad(featured.project.pictures.length)}
                </span>
              </div>
            </div>

            <div className="lg:col-span-6 p-6 md:p-9 flex flex-col gap-6">
              <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground">
                <span className="text-primary font-semibold">
                  Open-Source Flagship · v7.0.0
                </span>
                <span>30 Commands · 9 MCP Tools · 88.45% Coverage</span>
              </div>

              <div className="space-y-2">
                <h3 className="text-3xl md:text-4xl font-black text-foreground">
                  DevCompass
                </h3>
                <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                  A 30-command Node.js supply-chain security CLI, hardened
                  9-tool stdio MCP server, GitHub Action, TypeScript API, and
                  17-route Next.js 16 docs platform (devcompass.ajaythorat.com)
                  covering JS/TS, Python, Go, Rust, Java, and containers.
                </p>
              </div>

              <div className="grid sm:grid-cols-3 gap-4 border-y border-border py-5 text-sm">
                <div className="space-y-1.5">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-primary">
                    Polyglot &amp; Containers
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    Zero-config{" "}
                    <code className="font-mono text-xs text-foreground">
                      scan
                    </code>
                    , local GitHub Advisory DB (
                    <code className="font-mono text-xs text-foreground">
                      cve sync
                    </code>
                    ), OSV/KEV/EPSS, Python/Go/Rust/Java, and Dockerfile/OCI/APK/DPKG/RPM SQLite auditing.
                  </p>
                </div>
                <div className="space-y-1.5">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-primary">
                    AST, MCP &amp; Provenance
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    <code className="font-mono text-xs text-foreground">
                      oxc-parser
                    </code>{" "}
                    CVE reachability (SARIF{" "}
                    <code className="font-mono text-xs text-foreground">
                      codeFlows
                    </code>{" "}
                    + CycloneDX VEX), Knip dead code, pre-install{" "}
                    <code className="font-mono text-xs text-foreground">
                      .tgz
                    </code>{" "}
                    &amp; Sigstore TUF/Rekor verification, and 9-tool MCP server.
                  </p>
                </div>
                <div className="space-y-1.5">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-primary">
                    Governance &amp; Auto-Fix
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    Org policy floors, drift webhooks, team posture server,
                    SHA-256/Ed25519 evidence replay, 5-layout D3 graphs,{" "}
                    <code className="font-mono text-xs text-foreground">
                      --verify
                    </code>{" "}
                    auto-rollback fixes, 537 unit tests, CodeQL &amp; Scorecard.
                  </p>
                </div>
              </div>

              <ul
                className="flex flex-wrap gap-1.5"
                aria-label="DevCompass tech stack"
              >
                {featured.project.techStack.split(", ").map((tech) => (
                  <li
                    key={tech}
                    className="border border-border px-2.5 py-1 font-mono text-[11px] uppercase tracking-wide text-muted-foreground"
                  >
                    {tech}
                  </li>
                ))}
              </ul>

              <div className="mt-auto flex flex-wrap gap-3 pt-2">
                <a
                  href={featured.project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="magnetic btn-primary group"
                >
                  <FaGithub className="w-4 h-4" />
                  <span>Source Code</span>
                  <FaArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                </a>

                {featured.project.docsUrl && (
                  <a
                    href={featured.project.docsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="magnetic btn-secondary"
                  >
                    <FaBook className="w-4 h-4" />
                    <span>Documentation</span>
                  </a>
                )}

                <a
                  href="https://www.npmjs.com/package/devcompass"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="magnetic btn-secondary"
                >
                  <FaBoxOpen className="w-4 h-4" />
                  <span>npm Registry</span>
                </a>

                <Link
                  href="/open-source/devcompass"
                  className="inline-flex items-center gap-2 px-3 py-2 font-mono text-xs uppercase tracking-wider text-primary hover:underline underline-offset-4"
                >
                  <span>Architecture Details</span>
                  <FaArrowRight className="w-3 h-3" />
                </Link>
              </div>
            </div>
          </article>

          {/* Varied Editorial Grid for Companion Projects (Rev 03 Section 03) */}
          <div className="grid gap-6 md:grid-cols-12">
            {companions.map(({ project, index, nodeId }, idx) => (
              <div
                key={project.id}
                className={
                  idx === 0 ? "md:col-span-12" : "md:col-span-6"
                }
              >
                <CompanionProjectCard
                  project={project}
                  index={index}
                  nodeId={nodeId}
                  wide={idx === 0}
                  current={currentImageIndexes[index]}
                  isHighlighted={
                    selectedNode === nodeId || hoveredNode === nodeId
                  }
                  onSelectImage={(imgIdx) => goToImage(index, imgIdx)}
                  onHover={(hovering) => {
                    holdRef.current.hover = hovering ? index : null;
                    observatoryStore.setHoveredNodeId(hovering ? nodeId : null);
                  }}
                  onFocusChange={(focused) => {
                    holdRef.current.focus = focused ? index : null;
                  }}
                />
              </div>
            ))}
          </div>

          {/* GitHub Contributions Heatmap */}
          <GithubContributions />

          {/* Engineering Notes (#notes anchor for persistent navigation & SEO) */}
          <div id="notes" className="scroll-mt-24 space-y-6">
            <div className="space-y-2">
              <div className="eyebrow">
                <span className="text-primary">Engineering Notes</span>
              </div>
              <h3 className="text-2xl md:text-3xl font-black text-foreground">
                Portfolio &amp; DevCompass Architecture Notes
              </h3>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {ENGINEERING_NOTES.map((note) => (
                <article key={note.index} className="panel p-6 md:p-7 space-y-4">
                  <p className="font-mono text-xs uppercase tracking-[0.18em] text-primary">
                    {note.index}
                  </p>
                  <h4 className="text-xl font-black text-foreground">
                    {note.title}
                  </h4>
                  <p className="text-sm text-foreground/90 leading-relaxed">
                    {note.summary}
                  </p>
                  <ul className="space-y-2.5 border-t border-border pt-4 text-sm text-muted-foreground">
                    {note.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2.5">
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-secondary"
                          aria-hidden="true"
                        />
                        <span className="leading-relaxed">{pt}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>

          {/* Archive Link */}
          <div className="panel p-6 md:p-8 flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
            <div className="flex items-start gap-4">
              <FaGithub
                className="mt-1 h-7 w-7 shrink-0 text-primary"
                aria-hidden="true"
              />
              <div className="space-y-1">
                <h3 className="text-xl md:text-2xl font-black text-foreground">
                  More on GitHub
                </h3>
                <p className="text-sm md:text-base leading-relaxed text-muted-foreground">
                  Battle King, Companion-AI, Marathi Matrimony, and additional
                  open-source experiments.
                </p>
              </div>
            </div>
            <a
              href="https://github.com/AjayBThorat-20?tab=repositories"
              target="_blank"
              rel="noopener noreferrer"
              className="magnetic btn-secondary group shrink-0 self-start md:self-auto"
            >
              <span>View all repositories</span>
              <FaArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform duration-200" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function CompanionProjectCard({
  project,
  index,
  nodeId,
  wide = false,
  current,
  isHighlighted,
  onSelectImage,
  onHover,
  onFocusChange,
}: {
  project: ProjectItem;
  index: number;
  nodeId: string;
  wide?: boolean;
  current: number;
  isHighlighted: boolean;
  onSelectImage: (imageIdx: number) => void;
  onHover: (hovering: boolean) => void;
  onFocusChange: (focused: boolean) => void;
}) {
  return (
    <article
      id={`project-card-${nodeId}`}
      onMouseEnter={() => onHover(true)}
      onMouseLeave={() => onHover(false)}
      onFocus={(e) => {
        if (e.target.matches(":focus-visible")) onFocusChange(true);
      }}
      onBlur={() => onFocusChange(false)}
      className={`group entry-card overflow-hidden ${
        wide ? "grid lg:grid-cols-12" : "flex flex-col h-full"
      } border ${
        isHighlighted ? "border-primary/70" : "border-border"
      }`}
    >
      <div className={`flex flex-col ${wide ? "lg:col-span-7 lg:border-r border-border" : ""}`}>
        <div
          className={`relative overflow-hidden bg-muted/60 min-h-55 ${
            wide ? "aspect-4/3 lg:aspect-auto lg:flex-1 lg:min-h-85" : "aspect-4/3"
          }`}
        >
          <div className="absolute inset-4">
            <Image
              alt={`${project.title} — screenshot ${
                current + 1
              } — project by Ajay Thorat`}
              src={project.pictures[current].picture}
              fill
              sizes="(min-width: 1280px) 380px, (min-width: 1024px) 31vw, (min-width: 768px) 45vw, calc(100vw - 3rem)"
              className="object-contain transition-transform duration-500 ease-out group-hover:scale-[1.02]"
            />
          </div>
        </div>

        {project.pictures.length > 1 && (
          <div className="flex items-center justify-between gap-4 border-t border-border px-5 py-3">
            <div
              className="flex items-center gap-3"
              role="group"
              aria-label={`${project.title} screenshots`}
            >
              {project.pictures.map((pic, imageIdx) => {
                const isCurrent = current === imageIdx;
                return (
                  <button
                    key={pic.picture}
                    type="button"
                    onClick={() => onSelectImage(imageIdx)}
                    aria-label={`Show screenshot ${imageIdx + 1} of ${
                      project.pictures.length
                    }`}
                    aria-current={isCurrent}
                    className={`relative h-1 rounded-full transition-all duration-300 after:absolute after:content-[''] after:-inset-y-5 after:-inset-x-1.5 ${
                      isCurrent
                        ? "w-8 bg-primary"
                        : "w-4 bg-foreground/25 hover:bg-foreground/50"
                    }`}
                  />
                );
              })}
            </div>
            <span className="font-mono text-xs text-muted-foreground tabular-nums">
              {pad(current + 1)} / {pad(project.pictures.length)}
            </span>
          </div>
        )}
      </div>

      <div
        className={`flex flex-1 flex-col gap-4 border-t border-border p-6 ${
          wide ? "lg:col-span-5 lg:border-t-0 lg:p-8" : ""
        }`}
      >
        <div className="flex items-center justify-between gap-4 font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
          <span className="tabular-nums">
            <span className="text-primary">{pad(index + 1)}</span> /{" "}
            {pad(projectsData.length)}
          </span>
          <span className="text-right">{project.kind}</span>
        </div>

        <h3 className="text-2xl font-black leading-tight text-foreground">
          {project.title}
        </h3>

        <ClampText
          text={project.discription}
          lines={4}
          className="text-sm leading-relaxed text-muted-foreground"
        />

        <ul
          className="flex flex-wrap gap-1.5"
          aria-label={`${project.title} tech stack`}
        >
          {project.techStack.split(", ").map((tech) => (
            <li
              key={tech}
              className="border border-border px-2.5 py-1 font-mono text-[11px] uppercase tracking-wide text-muted-foreground"
            >
              {tech}
            </li>
          ))}
        </ul>

        <div className="mt-auto flex flex-wrap items-center gap-4 pt-1">
          <Link
            href={`/work/${getWorkSlug(project.id)}`}
            className="inline-flex items-center gap-1.5 py-2 font-mono text-xs uppercase tracking-wider text-primary hover:underline underline-offset-4"
          >
            <span>Case Study</span>
            <FaArrowRight className="w-3 h-3" />
          </Link>

          <a
            href={project.url}
            className="group/link inline-flex items-center gap-2 py-2 text-sm font-semibold text-foreground hover:text-primary underline-offset-4 hover:underline transition-colors"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaGithub className="w-4 h-4" />
            <span>GitHub</span>
            <FaArrowRight className="w-3 h-3 group-hover/link:translate-x-1 transition-transform duration-200" />
          </a>
        </div>
      </div>
    </article>
  );
}
