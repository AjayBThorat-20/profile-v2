export interface ProjectItem {
    id: number;
    title: string;
    // Short type label shown above each card's title, e.g. "Android app".
    kind: string;
    // The one project shown as the large lead card; the rest form the grid.
    featured?: boolean;
    url: string;
    docsUrl?: string;
    techStack: string;
    discription: string;
    pictures: {
      id: number;
      picture: string;
    }[];
  }
  
  // 🔹 Projects Data
  export const projectsData: readonly ProjectItem[] = [
    {
      id: 4,
      title: "DevCompass",
      kind: "Open-source CLI, MCP server & Action (v7.0.0)",
      featured: true,
      url: "https://github.com/AjayBThorat-20/devcompass",
      docsUrl: "https://devcompass.ajaythorat.com/",
      techStack: "Node.js, Commander.js, oxc-parser AST, better-sqlite3, Sigstore TUF/Rekor, D3.js, Knip, MCP Server, GitHub Actions, Next.js 16 Docs",
      discription:
        "An open-source (MIT) 30-command Node.js CLI, hardened zero-dependency stdio MCP server (9 tools, 2 schema resources), GitHub Action, programmatic TypeScript API, and 17-route Next.js 16 documentation platform (devcompass.ajaythorat.com). Starting at v7.0.0 across 64 tagged releases, DevCompass runs zero-config discovery & comprehensive scans (`devcompass` / `scan` / `discover`), syncs local CC BY 4.0 GitHub Advisory DB snapshots (`cve sync`), audits JS/TS lockfiles (`npm`, `pnpm`, `yarn`, `bun` + workspaces) alongside Python, Go, Rust, and Java ecosystems (`polyglot` + custom adapters), and inspects Dockerfiles, Compose manifests, streaming OCI/Docker `.tar.gz` layers, Alpine APK, Debian/Distroless DPKG, and native Linux RPM SQLite (`rpmdb.sqlite`) packages (`container`). Security & analysis pipelines combine OSV, CISA KEV, FIRST EPSS, and optional NVD CVSS with pre-install `.tgz` malware & AI slopsquatting screening (`check` / `protect`), cryptographic Sigstore TUF/Rekor DSSE provenance verification, conservative JS/TS (`oxc-parser` AST) & Python/Go CVE reachability feeding SARIF `codeFlows` + CycloneDX 1.5 VEX + SPDX 2.3, Knip + AST dead-code detection (`unused`), continuous KEV/drift monitoring (`monitor`), non-overridable org -> team -> project policy floors (`policy`), self-hosted team posture dashboards (`team`), canonical v2 SHA-256 + HMAC/Ed25519 Release Evidence Bundles with deterministic offline replay (`release`), interactive 5-layout offline D3.js graphs, and `--verify` test-backed auto-rollback fixes + `--migrate-syntax` codemods (`fix undo`). Hardened with salted `scrypt` + AES-256-GCM storage (`0700`/`0600`), `cross-spawn` / `execFile` argv safety, CodeQL, OpenSSF Scorecard, SLSA provenance v1, and 537 passing unit tests (88.45% line coverage) + 26 aggressive concurrency/security checks.",
      pictures: [
        { id: 1, picture: "/Images/Projects/DevCompass/help.jpeg" },
        { id: 2, picture: "/Images/Projects/DevCompass/analyze.jpeg" },
        { id: 3, picture: "/Images/Projects/DevCompass/fix_plan.jpeg" },
        { id: 4, picture: "/Images/Projects/DevCompass/fix_complete.jpeg" },
        { id: 5, picture: "/Images/Projects/DevCompass/dashboard.jpeg" },
      ],
    },
    {
      id: 1,
      title: "Crime Predict",
      kind: "Full-stack web app",
      url: "https://github.com/AjayBThorat-20/Crime-Predict",
      techStack: "React.js, Python, Django, SQLite3, JWT, RESTful APIs",
      discription:
        "I developed a full-stack web application focused on crime data analysis and visualization for law enforcement agencies in India. The platform implements robust security measures through JWT authentication, enabling secure user registration, login functionality, and password recovery systems. I designed and built separate administrative and user interfaces that facilitate CRUD operations for managing crime data, team information, and content management. Leveraging web scraping techniques, I automated the collection and integration of Indian legal acts data, ensuring the platform maintains an up-to-date legal reference database. Additionally, I integrated real-time crime news aggregation, making it a comprehensive solution for law enforcement officials. This system streamlines crime data management while providing actionable insights through data visualization, ultimately supporting more effective law enforcement operations.",
      pictures: [
        { id: 1, picture: "/Images/Projects/Crime_Predict/home.jpeg" },
        { id: 2, picture: "/Images/Projects/Crime_Predict/crime_data.jpeg" },
        { id: 3, picture: "/Images/Projects/Crime_Predict/news.jpeg" },
        { id: 4, picture: "/Images/Projects/Crime_Predict/indian_acts.jpeg" },
      ],
    },
    {
      id: 2,
      title: "LinkedIn Clone",
      kind: "Full-stack web app",
      url: "https://github.com/AjayBThorat-20/linkedin-clone",
      techStack: "Next.js, Node.js, MongoDB, Tailwind CSS, NextAuth.js, RESTful APIs",
      discription:
        "I engineered a comprehensive LinkedIn Clone, a professional networking platform that mirrors core functionalities of the original platform. The application features secure and streamlined user authentication implemented through Google OAuth using NextAuth.js, enabling seamless user access. I developed a robust backend supporting CRUD operations for dynamic content management, allowing users to create, edit, and manage their posts and professional profiles. The platform's responsive user interface, built with Tailwind CSS, offers both dark and light themes for enhanced user experience across devices. Key features include a personalized home feed, professional networking capabilities, an extensive course listing section, and an events page for professional gatherings. This project demonstrates my ability to create complex, scalable social platforms while maintaining security and user experience standards.",
      pictures: [
        { id: 1, picture: "/Images/Projects/Linkedin_Clone/hero.jpeg" },
        { id: 2, picture: "/Images/Projects/Linkedin_Clone/home.jpeg" },
        { id: 3, picture: "/Images/Projects/Linkedin_Clone/course.jpeg" },
        { id: 4, picture: "/Images/Projects/Linkedin_Clone/users.jpeg" },
        { id: 5, picture: "/Images/Projects/Linkedin_Clone/news.jpeg" },
      ],
    },
    {
      id: 3,
      title: "Study Partner",
      kind: "Android app",
      url: "https://github.com/AjayBThorat-20/study-partner",
      techStack: "Android SDK, Java, SQLite, RESTful APIs, XML",
      discription:
        "Study Partner is an innovative Android mobile learning application designed to democratize education for students in India, particularly those in tier-2 cities with limited access to quality educational resources. The app features secure user authentication, comprehensive course videos spanning beginner to advanced levels, and interactive programming quizzes. Users can access learning materials flexibly, track their progress through an integrated scoring system, and test their knowledge across various difficulty levels. By leveraging mobile technology, the application addresses the challenges of overcrowded coaching institutes and geographical limitations, enabling students to learn anytime and anywhere with a user-friendly interface.",
      pictures: [
        { id: 1, picture: "/Images/Projects/Study_Partner/welcome.jpeg" },
        { id: 2, picture: "/Images/Projects/Study_Partner/email_verification.jpeg" },
        { id: 3, picture: "/Images/Projects/Study_Partner/categories.jpeg" },
        { id: 4, picture: "/Images/Projects/Study_Partner/quizz.jpeg" },
        { id: 5, picture: "/Images/Projects/Study_Partner/course.jpeg" },
        { id: 6, picture: "/Images/Projects/Study_Partner/python.jpeg" },
      ],
    },
  ] as const;
  