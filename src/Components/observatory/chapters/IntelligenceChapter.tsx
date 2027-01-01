"use client";

import Link from "next/link";
import React, { useMemo } from "react";
import { FaArrowRight, FaBook, FaBoxOpen, FaGithub } from "react-icons/fa";
import RevealText from "@/Components/UI/RevealText";
import { DEVCOMPASS_DEMO_GRAPH } from "@/lib/observatory/graph";
import { useSelectedLabPackageId } from "@/lib/observatory/store";
import { observatoryStore } from "@/lib/observatory/timeline";

const RISK_BADGE_CLASS = {
  low: "border-primary/45 bg-primary/12 text-primary",
  moderate: "border-secondary/50 bg-secondary/12 text-secondary",
  elevated: "border-accent/55 bg-accent/12 text-accent",
} as const;

export default function IntelligenceChapter() {
  const selectedId = useSelectedLabPackageId();

  const selectedNode = useMemo(
    () =>
      DEVCOMPASS_DEMO_GRAPH.find((n) => n.id === selectedId) ??
      DEVCOMPASS_DEMO_GRAPH[0],
    [selectedId]
  );

  const inboundDependents = useMemo(
    () =>
      DEVCOMPASS_DEMO_GRAPH.filter((n) =>
        n.dependencies.includes(selectedNode.id)
      ),
    [selectedNode.id]
  );

  const handleSelectPackage = (pkgId: string) => {
    observatoryStore.setSelectedLabPackageId(pkgId);
    observatoryStore.setSelectedNodeId("devcompass");
  };

  return (
    <section
      id="chapter-intelligence"
      aria-labelledby="intelligence-heading"
      className="relative py-8 md:py-14"
    >
      <div id="intelligence" className="container-custom section scroll-mt-24">
        <div className="max-w-7xl mx-auto space-y-10">
          {/* Chapter Framing Header */}
          <div className="max-w-3xl space-y-4 bg-card/85 px-5 py-4 border-l-2 border-primary/65 rounded-r-md">
            <div className="eyebrow">
              <span className="text-primary">03</span>
              <span>Intelligence · Interactive DevCompass Lab</span>
            </div>
            <RevealText
              as="h2"
              text="Deterministic dependency path intelligence."
              className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-foreground"
            />
            <p
              id="intelligence-heading"
              className="text-base md:text-lg text-muted-foreground leading-relaxed"
            >
              Inspect how{" "}
              <span className="font-semibold text-primary">DevCompass</span>{" "}
              traces direct and transitive dependency chains, flags simulated
              risk paths, and previews reversible remediation before mutating a
              repository.
            </p>
          </div>

          {/* 03 Intelligence Layout: Interactive Lab Left + Readable Sidebar Right */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left: Interactive Simulated Graph Explorer */}
            <div className="lg:col-span-7 space-y-5">

              <div
                id="open-source"
                data-interactive-surface="true"
                className="panel p-5 md:p-7 space-y-6 scroll-mt-24"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-secondary font-semibold">
                      Simulated Demo Graph · Not Live Vulnerability Telemetry
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      Select any deterministic sample node below to highlight
                      its upstream/downstream path and dry-run action.
                    </p>
                  </div>
                  <span className="border border-secondary/40 bg-secondary/10 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-secondary">
                    Demo Dataset
                  </span>
                </div>

                {/* Tiered Deterministic Sample Graph Selector */}
                <div className="space-y-4">
                  {(["root", "direct", "transitive"] as const).map((tier) => {
                    const items = DEVCOMPASS_DEMO_GRAPH.filter(
                      (n) => n.kind === tier
                    );
                    return (
                      <div key={tier} className="space-y-2">
                        <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                          {tier === "root"
                            ? "Workspace Root"
                            : tier === "direct"
                            ? "Direct Dependencies"
                            : "Transitive Nodes"}
                        </p>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                          {items.map((node) => {
                            const isSelected = selectedNode.id === node.id;
                            const isDepOfSelected =
                              selectedNode.dependencies.includes(node.id);
                            const isParentOfSelected =
                              node.dependencies.includes(selectedNode.id);

                            return (
                              <button
                                key={node.id}
                                type="button"
                                onClick={() => handleSelectPackage(node.id)}
                                aria-pressed={isSelected}
                                className={`text-left p-3 border transition-colors ${
                                  isSelected
                                    ? "border-primary bg-primary/15"
                                    : isDepOfSelected || isParentOfSelected
                                    ? "border-secondary/65 bg-secondary/10"
                                    : "border-border bg-background/55 hover:border-primary/50"
                                }`}
                              >
                                <div className="flex items-center justify-between gap-2">
                                  <span className="font-mono text-xs font-bold text-foreground truncate">
                                    {node.name}
                                  </span>
                                  <span
                                    className={`px-1.5 py-0.5 border font-mono text-[9px] uppercase ${
                                      RISK_BADGE_CLASS[node.riskLevel]
                                    }`}
                                  >
                                    {node.riskLevel}
                                  </span>
                                </div>
                                <p className="font-mono text-[10px] text-muted-foreground mt-1 truncate">
                                  {node.version}
                                </p>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right: Readable DevCompass Intelligence Sidebar */}
            <aside
              data-interactive-surface="true"
              aria-label="Selected DevCompass package details"
              className="lg:col-span-5 panel p-6 md:p-7 space-y-6"
            >
              <div className="flex items-center justify-between gap-3 border-b border-border pb-4">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-primary">
                    Node Inspector · Simulated Sample
                  </p>
                  <h3 className="text-2xl font-black text-foreground mt-1">
                    {selectedNode.name}
                  </h3>
                </div>
                <span
                  className={`px-2.5 py-1 border font-mono text-[10px] uppercase tracking-wider ${
                    RISK_BADGE_CLASS[selectedNode.riskLevel]
                  }`}
                >
                  {selectedNode.riskLevel} risk
                </span>
              </div>

              <div className="space-y-4 text-sm">
                <div className="space-y-1">
                  <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-muted-foreground">
                    Sample Version &amp; Scope
                  </p>
                  <p className="font-mono text-xs text-foreground">
                    {selectedNode.version} · {selectedNode.kind} dependency
                  </p>
                </div>

                <div className="space-y-1">
                  <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-muted-foreground">
                    Simulated Finding
                  </p>
                  <p className="text-foreground/90 leading-relaxed">
                    {selectedNode.findingLabel}
                  </p>
                </div>

                <div className="space-y-1">
                  <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-muted-foreground">
                    Reversible Remediation Flow
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    {selectedNode.suggestedAction}
                  </p>
                </div>

                <div className="space-y-1.5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-muted-foreground">
                    Dry-Run / Codemod Preview
                  </p>
                  <pre className="overflow-x-auto rounded border border-border bg-background/80 p-3 font-mono text-xs text-primary">
                    <code>{selectedNode.codemodPreview}</code>
                  </pre>
                </div>

                {/* Path Traversal Links */}
                <div className="grid grid-cols-2 gap-3 pt-1">
                  <div className="space-y-1.5">
                    <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-muted-foreground">
                      Upstream ({inboundDependents.length})
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {inboundDependents.length === 0 ? (
                        <span className="font-mono text-[11px] text-muted-foreground">
                          Root entry
                        </span>
                      ) : (
                        inboundDependents.map((parent) => (
                          <button
                            key={parent.id}
                            type="button"
                            onClick={() => handleSelectPackage(parent.id)}
                            className="border border-border px-2 py-1 font-mono text-[10px] text-foreground hover:border-primary/60"
                          >
                            {parent.name}
                          </button>
                        ))
                      )}
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-muted-foreground">
                      Downstream ({selectedNode.dependencies.length})
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedNode.dependencies.length === 0 ? (
                        <span className="font-mono text-[11px] text-muted-foreground">
                          Leaf package
                        </span>
                      ) : (
                        selectedNode.dependencies.map((depId) => {
                          const dep = DEVCOMPASS_DEMO_GRAPH.find(
                            (n) => n.id === depId
                          );
                          if (!dep) return null;
                          return (
                            <button
                              key={dep.id}
                              type="button"
                              onClick={() => handleSelectPackage(dep.id)}
                              className="border border-border px-2 py-1 font-mono text-[10px] text-foreground hover:border-primary/60"
                            >
                              {dep.name}
                            </button>
                          );
                        })
                      )}
                    </div>
                  </div>
                </div>
              </div>

              <div className="border-t border-border pt-4 flex flex-wrap gap-2.5">
                <Link
                  href="/open-source/devcompass"
                  className="btn-primary px-4 py-2 text-xs font-mono uppercase tracking-wider"
                >
                  <span>Full Case Study</span>
                  <FaArrowRight className="w-3 h-3" />
                </Link>
                <a
                  href="https://github.com/AjayBThorat-20/devcompass"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary px-4 py-2 text-xs font-mono uppercase tracking-wider"
                >
                  <FaGithub className="w-3.5 h-3.5" />
                  <span>GitHub</span>
                </a>
                <a
                  href="https://www.npmjs.com/package/devcompass"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary px-3.5 py-2 text-xs font-mono uppercase tracking-wider"
                >
                  <FaBoxOpen className="w-3.5 h-3.5" />
                  <span>npm</span>
                </a>
                <a
                  href="https://devcompass.ajaythorat.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary px-3.5 py-2 text-xs font-mono uppercase tracking-wider"
                >
                  <FaBook className="w-3.5 h-3.5" />
                  <span>Docs</span>
                </a>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
}
