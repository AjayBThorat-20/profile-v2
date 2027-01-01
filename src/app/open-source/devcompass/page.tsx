import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { FaArrowLeft, FaArrowRight, FaBook, FaBoxOpen, FaGithub } from "react-icons/fa";
import { projectsData } from "@/constants/project";
import {
  DEFAULT_SITE_URL,
  getBreadcrumbStructuredData,
  getDevCompassSoftwareData,
  safeJsonLd,
} from "@/lib/seo/structured-data";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || DEFAULT_SITE_URL;

export const metadata: Metadata = {
  title: "DevCompass v7.0.0 — Supply-Chain Security CLI, MCP Server & Docs | Ajay Thorat",
  description:
    "DevCompass v7.0.0 is an open-source 30-command Node.js CLI, 9-tool MCP server, GitHub Action, TypeScript API, and 17-route Next.js 16 documentation platform built by Ajay Thorat across JS/TS, Python, Go, Rust, Java, and container security.",
  alternates: {
    canonical: "/open-source/devcompass",
  },
  openGraph: {
    title: "DevCompass v7.0.0 — Supply-Chain Security CLI, MCP Server & Docs | Ajay Thorat",
    description:
      "30-command supply-chain security CLI, 9-tool stdio MCP server, local GitHub Advisory DB snapshots, Python/Go/Rust/Java polyglot scanning, container RPM/APK/DPKG auditing, AST CVE reachability, Sigstore TUF/Rekor provenance, and verified auto-fix.",
    type: "website",
    locale: "en_US",
    url: `${siteUrl}/open-source/devcompass`,
    siteName: "Ajay Thorat",
  },
  twitter: {
    card: "summary_large_image",
    title: "DevCompass v7.0.0 — Supply-Chain Security CLI & MCP Server | Ajay Thorat",
    description:
      "Zero-config multi-language & container security CLI, 9-tool MCP server, AST CVE reachability, Sigstore provenance, policy floors, and verified auto-fix.",
  },
};

export default function DevCompassPage() {
  const devcompass = projectsData.find((p) => p.id === 4)!;

  const breadcrumbData = getBreadcrumbStructuredData([
    { name: "Home", item: `${siteUrl}/` },
    { name: "Creation & Projects", item: `${siteUrl}/#projects` },
    { name: "DevCompass", item: `${siteUrl}/open-source/devcompass` },
  ]);

  const softwareData = getDevCompassSoftwareData(siteUrl);

  const metrics = [
    { value: "v7.0.0", label: "Current Release · 64 Tags" },
    { value: "30", label: "CLI Commands" },
    { value: "9", label: "Stdio MCP Tools" },
    { value: "537", label: "Unit Tests · 88.45% Cov." },
  ];

  const pillars = [
    {
      index: "01",
      title: "Zero-Config Discovery & Polyglot Security",
      detail:
        "Runs zero-config comprehensive scans (`devcompass` / `scan` / `discover` / `doctor`) across `npm`, `pnpm`, `yarn`, `bun` workspaces plus zero-dependency adapters for Python, Go, Rust, Java (`devcompass polyglot`), and custom `registerEcosystemAdapter` plugins — backed by local CC BY 4.0 GitHub Advisory DB snapshots (`cve sync`), whole-tree OSV, CISA KEV, FIRST EPSS, and optional NVD CVSS.",
    },
    {
      index: "02",
      title: "Container & Linux OS Image Auditing",
      detail:
        "Audits multi-stage Dockerfiles, `.dockerignore`, and Compose manifests, while streaming `.tar`/`.tar.gz` Docker `save` & OCI image archives in O(1) memory (`tar-stream` + AUFS `.wh.*` whiteouts) to inspect Alpine APK, Debian/Ubuntu/Distroless DPKG, and native Linux RPM SQLite (`rpmdb.sqlite`) packages into SARIF, CycloneDX 1.5, and SPDX 2.3.",
    },
    {
      index: "03",
      title: "AST CVE Reachability, Dead Code & D3 Graphs",
      detail:
        "Builds `oxc-parser` AST import/call graphs across JS/TS (`tsconfig` `@/*` aliases, Next.js App/Pages Router, `'use server'` actions, `node_modules` hops) alongside Python & Go call-graph tracing (`reachability`), pairs Knip + `oxc-parser` AST for dead files/exports/functions/TS types (`unused`), and exports offline 5-layout D3 v7 HTML dashboards.",
    },
    {
      index: "04",
      title: "Pre-Install Guard, Sigstore Provenance & 9-Tool MCP Server",
      detail:
        "Vets transitive dependency trees pre-install (`check`, `protect`) with SRI SHA-512 verification, streaming `.tgz` malware inspection, AI slopsquatting detection, and full Sigstore TUF/Rekor DSSE provenance verification; exposes 9 symlink-contained tools and 2 schema resources over stdio JSON-RPC 2.0 MCP with guided `devcompass setup`.",
    },
    {
      index: "05",
      title: "Org Policy Floors, Drift Monitoring, Team Server & Replay",
      detail:
        "Enforces non-overridable org -> team -> project policy floors (`policy check|explain`), continuous KEV/advisory drift monitoring with HTTPS webhooks (`monitor`), self-hosted RBAC posture dashboards (`team`), and canonical v2 SHA-256 + HMAC-SHA256 / Ed25519 Release Evidence Bundles (`release`) with deterministic offline replay.",
    },
    {
      index: "06",
      title: "Verified Auto-Fix, CI Quality & 17-Route Docs Platform",
      detail:
        "Executes risk-classified upgrades & exact `overrides` (`fix --verify --migrate-syntax` + `fix undo`), hardened with salted `scrypt` + AES-256-GCM storage, `cross-spawn` / `execFile` argv safety, CodeQL, OpenSSF Scorecard, SLSA provenance v1, 297 JS / 10 JSON lint checks, 26 aggressive concurrency tests, and a dedicated Next.js 16 + React 19 documentation site (devcompass.ajaythorat.com).",
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(breadcrumbData) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(softwareData) }}
      />

      <div className="container-custom section pt-28 pb-20">
        <div className="max-w-5xl mx-auto space-y-12">
          <Link
            href="/#projects"
            className="group inline-flex items-center gap-2 py-2 font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground hover:text-primary transition-colors"
          >
            <FaArrowLeft className="w-3 h-3 group-hover:-translate-x-1 transition-transform" />
            <span>Back to Creation &amp; Projects</span>
          </Link>

          <header className="space-y-6 border-b border-border pb-10">
            <div className="flex flex-wrap items-center gap-4 font-mono text-xs uppercase tracking-[0.18em] text-primary">
              <span>Open-Source CLI · MCP Server · GitHub Action</span>
              <span className="text-muted-foreground">v7.0.0 · 64 Tagged Releases</span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight text-foreground">
              DevCompass
            </h1>

            <p className="text-base md:text-lg text-muted-foreground leading-relaxed max-w-3xl">
              {devcompass.discription}
            </p>

            <dl className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-2">
              {metrics.map((m) => (
                <div key={m.label} className="panel p-4 space-y-1">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                    {m.label}
                  </dt>
                  <dd className="font-mono text-2xl font-bold text-primary">
                    {m.value}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={devcompass.url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary group"
              >
                <FaGithub className="w-4 h-4" />
                <span>CLI Repository</span>
                <FaArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
              </a>
              {devcompass.docsUrl && (
                <a
                  href={devcompass.docsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                >
                  <FaBook className="w-4 h-4" />
                  <span>Docs Site (17 Routes)</span>
                </a>
              )}
              <a
                href="https://github.com/AjayBThorat-20/devcompass-document"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
              >
                <FaGithub className="w-4 h-4" />
                <span>Docs Repo</span>
              </a>
              <a
                href="https://www.npmjs.com/package/devcompass"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
              >
                <FaBoxOpen className="w-4 h-4" />
                <span>npm Package</span>
              </a>
            </div>
          </header>

          <section aria-labelledby="devcompass-pillars" className="space-y-6">
            <h2 id="devcompass-pillars" className="eyebrow">
              Technical Architecture &amp; Verified Capabilities
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              {pillars.map((pillar) => (
                <article key={pillar.index} className="panel p-6 md:p-7 space-y-3">
                  <p className="font-mono text-xs uppercase tracking-[0.18em] text-primary">
                    {pillar.index}
                  </p>
                  <h3 className="text-xl font-black text-foreground">{pillar.title}</h3>
                  <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                    {pillar.detail}
                  </p>
                </article>
              ))}
            </div>
          </section>

          <section aria-labelledby="devcompass-gallery" className="space-y-6">
            <h2 id="devcompass-gallery" className="eyebrow">
              Interface &amp; CLI Captures
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              {devcompass.pictures.map((pic, i) => (
                <figure key={pic.id} className="panel overflow-hidden">
                  <div className="relative aspect-16/10 bg-muted">
                    <Image
                      src={pic.picture}
                      alt={`DevCompass CLI view ${i + 1} by Ajay Thorat`}
                      fill
                      sizes="(min-width: 768px) 480px, calc(100vw - 3rem)"
                      className="object-contain p-3"
                    />
                  </div>
                </figure>
              ))}
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
