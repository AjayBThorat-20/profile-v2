import { projectsData, type ProjectItem } from "@/constants/project";

export interface WorkCaseStudy {
  slug: string;
  project: ProjectItem;
  architectureDecisions: readonly {
    title: string;
    detail: string;
  }[];
}

const SLUG_BY_PROJECT_ID: Record<number, string> = {
  4: "devcompass",
  1: "crime-predict",
  2: "linkedin-clone",
  3: "study-partner",
};

const DECISIONS_BY_SLUG: Record<
  string,
  readonly { title: string; detail: string }[]
> = {
  devcompass: [
    {
      title: "Zero-Config ScanPlan, Polyglot & Local Advisory DB",
      detail:
        "Combines unified zero-config discovery (`scan`, `discover`, `doctor`) across npm/pnpm/yarn/bun workspaces, Python, Go, Rust, Java, and custom ecosystem adapters with local CC BY 4.0 GitHub Advisory DB snapshots (`cve sync` in SQLite), whole-tree OSV, CISA KEV, FIRST EPSS, and incremental AST/lockfile caching.",
    },
    {
      title: "Container Security & Conservative AST Reachability",
      detail:
        "Streams OCI/Docker `.tar.gz` layers in O(1) memory (`tar-stream` + AUFS whiteouts) to audit Dockerfiles, Compose files, Alpine APK, Debian/Distroless DPKG, and Linux RPM SQLite (`rpmdb.sqlite`) packages, while mapping JS/TS (`oxc-parser`) and Python/Go call graphs to classify CVE reachability into SARIF `codeFlows` and CycloneDX 1.5 VEX.",
    },
    {
      title: "Pre-Install Protection, Sigstore Provenance & 9-Tool MCP Server",
      detail:
        "Screens transitive trees before package installation (`check`, `protect`) for AI slopsquatting, `.tgz` helper malware, SRI lockfile integrity, and full Sigstore TUF/Rekor DSSE provenance, while exposing 9 symlink-contained tools and 2 schema resources over a hardened stdio MCP JSON-RPC 2.0 server (`setup cursor|claude|codex|vscode`).",
    },
    {
      title: "Governance, Drift Monitoring, Evidence Replay & Verified Remediation",
      detail:
        "Enforces non-overridable org -> team -> project policy floors (`policy`), continuous KEV/advisory drift webhooks (`monitor`), self-hosted RBAC posture dashboards (`team`), canonical v2 SHA-256 + HMAC/Ed25519 Release Evidence Bundles (`release replay`), offline 5-layout D3 v7 graphs, and test-verified auto-rollback fixes (`fix --overrides --verify --migrate-syntax`) backed by salted scrypt + AES-256-GCM storage, CodeQL, OpenSSF Scorecard, SLSA v1, and 537 passing unit tests (88.45% line coverage).",
    },
  ],
  "crime-predict": [
    {
      title: "Role-Separated Administration & JWT Auth",
      detail:
        "Implemented JWT authentication, password recovery, and distinct administrative and citizen interfaces over Django REST endpoints and SQLite3.",
    },
    {
      title: "Automated Legal Reference & News Ingestion",
      detail:
        "Automated collection of Indian legal acts alongside aggregated crime news feeds to keep analytical views grounded in current statutory context.",
    },
  ],
  "linkedin-clone": [
    {
      title: "OAuth Identity & Dynamic Feed Modeling",
      detail:
        "Integrated NextAuth.js Google OAuth with MongoDB-backed user profiles, post CRUD workflows, course directories, and event listings.",
    },
    {
      title: "Responsive Dual-Theme Presentation",
      detail:
        "Built with Tailwind CSS across responsive breakpoints with dark and light theme support across feeds and networking directories.",
    },
  ],
  "study-partner": [
    {
      title: "Accessible Mobile Learning Architecture",
      detail:
        "Engineered an Android Java + SQLite client structured around progressive course modules, offline-friendly local persistence, and category navigation.",
    },
    {
      title: "Interactive Quiz & Progress Scoring",
      detail:
        "Implemented authenticated email verification, difficulty-tiered programming quizzes, and cumulative score tracking for self-paced study.",
    },
  ],
};

export function getWorkSlug(projectId: number): string {
  return SLUG_BY_PROJECT_ID[projectId] ?? `project-${projectId}`;
}

export function getAllWorkCaseStudies(): WorkCaseStudy[] {
  return projectsData.map((project) => {
    const slug = getWorkSlug(project.id);
    return {
      slug,
      project,
      architectureDecisions: DECISIONS_BY_SLUG[slug] ?? [],
    };
  });
}

export function getWorkCaseStudyBySlug(slug: string): WorkCaseStudy | undefined {
  return getAllWorkCaseStudies().find((entry) => entry.slug === slug);
}
