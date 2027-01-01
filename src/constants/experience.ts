export interface ActivityItem {
  id: number;
  description: string;
  hiddenDisc: string;
}
export type ExperienceItem = {
  id: number;
  name: string;
  title: string;
  duration: string;
  // ISO date strings (YYYY-MM-DD), used to compute years-of-experience
  // stats live instead of hand-maintaining them - endDate null means the
  // role is still ongoing ("Present" in the display duration string above).
  startDate: string;
  endDate: string | null;
  companyUrl: string;
  techStack: string;
  details: ExperienceDetail[];
  detailPageUrl: string;
  // Search-result copy for the role's /experience/details page. The full
  // company name and tech stack ran those titles to 95 characters and the
  // descriptions past 300, both well beyond what Google shows (~60 / ~160).
  // Keep seoDescription to 150 characters: at 156-159, Google's ~920px
  // snippet cut them off, and Bing Webmaster Tools flagged one as too long.
  shortName: string;
  seoDescription: string;
};
type ExperienceDetail = {
  id: number;
  title: string;
  picture: string;
  // Live product a section describes, and screenshots of its public pages.
  // `path` is the page each screenshot was taken from, shown in the frame's
  // address bar and linked from it.
  url?: string;
  screenshots?: ProjectScreenshot[];
  // Photos from an event section; the first is the large lead image.
  photos?: EventPhoto[];
  data: string | ExperienceDataStructure;
};
export type EventPhoto = {
  src: string;
  caption: string;
};
export type ProjectScreenshot = {
  src: string;
  label: string;
  path: string;
};
type ExperienceDataStructure = {
  [key: string]: string[];
};
// Optional: You can still define specific types for better intellisense
export type ShypBuddyResponsibilities = {
  coreDevelopment: string[];
  ecommerceIntegration: string[];
  featureDevelopment: string[];
  projectLeadership: string[];
};
export type RenewalyticResponsibilities = {
  clientEngagement: string[];
  fullStackDevelopment: string[];
  infrastructureManagement: string[];
  integrations: string[];
};
export type FNSProjectData = {
  overview: string[];
  keyAchievements: string[];
  features: string[];
  technicalHighlights: string[];
};
export type ExcelFlowProjectData = {
  overview: string[];
  technicalChallenges: string[];
  performanceOptimizations: string[];
  features: string[];
  roleContribution: string[];
};
export type RealSyncProjectData = {
  overview: string[];
  features: string[];
};
  // 🔹 Currently Working On Data
  export const currentlyWorkingOnData: ActivityItem[] = [
    // {
    //   id: 1,
    //   description: "Analyzed and documented data behavior patterns in Instagram's user recommendation system, reporting findings to Meta's security team (Case #122106229448589400)",
    //   hiddenDisc: "I submitted a report to Meta, highlighting an anonymous behavior pattern I discovered in Instagram's system. Additionally, I recommended leveraging this behavior as a potential feature to enhance user engagement on the platform.",
    // },
    {
      id: 1,
      description: "Maintaining DevCompass v7.0.0 — 30-command supply-chain CLI, MCP server & Next.js docs site",
      hiddenDisc: "Shipped v7.0.0 across 64 tagged releases with zero-config `scan`/`discover`/`doctor`/`setup`, local GitHub Advisory DB sync (`cve sync`), Python/Go/Rust/Java polyglot scanning, container Dockerfile/OCI/`.tar.gz`/Alpine/DPKG/`rpmdb.sqlite` auditing, `oxc-parser` AST JS/TS + Python/Go CVE reachability, 9-tool hardened stdio MCP server, pre-install `check`/`protect` with Sigstore TUF/Rekor DSSE provenance, org `policy` floors, `monitor` drift webhooks, `team` posture server, SHA-256/Ed25519 `release` evidence replay, 537 passing unit tests (88.45% line coverage, 85% CI gate), 297 JS / 10 JSON lint checks, and its 17-route Next.js 16 documentation site at devcompass.ajaythorat.com",
    },
    // {
    //   id: 3,
    //   description: "MongoDB database connector map Int to long for Prisma",
    //   hiddenDisc: "This is a mapping issue in Prisma's object-relational model. The developer passes age and specifies its data type as int in the Prisma schema, but it is stored as BigInt (long) in MongoDB.",
    // },
  ];
  
 
  export const experienceData: readonly ExperienceItem[] = [
    {
      id: 3,
      name: "ICT Mumbai Research Foundation (Mumbai Biocluster)",
      title: "Junior Full Stack Developer",
      duration: "18 May 2026 - Present",
      startDate: "2026-05-18",
      endDate: null,
      companyUrl: "https://www.mumbaibiocluster.org/",
      shortName: "Mumbai Biocluster",
      seoDescription: "Ajay Thorat builds IndiaPharmaHub, Yantra, HRMS, and an Event Management System at Mumbai Biocluster (ICT Mumbai) with Next.js & Express.",
      techStack: "Next.js 16, TypeScript, Express.js, Prisma ORM (adapter-pg), PostgreSQL, NextAuth v5, Razorpay, AWS S3, AWS EC2, Bluehost VPS, Redis, BullMQ, Tailwind CSS, Highcharts, Zod, Jest, Vitest",
      details: [
        {
          id: 1,
          title: "overview",
          picture: "/Images/Experience/MBC/mbc.png",
          data: "Working as a Junior Full Stack Developer at Mumbai Biocluster (ICT Mumbai Research Foundation), a Section-8 nonprofit based at ICT Mumbai in Matunga. The organization operates a single-use cGMP facility and works to translate early-stage startup and academic innovations into clinical-stage biotechnology, supporting startups, academic institutions, MSMEs, and industry partners across cancer, rare disease, and biologics research. Within this role I have built and maintained four production platforms for the organization: IndiaPharmaHub (IPH), a pharma/biopharma outsourcing marketplace; Yantra, a lab-instrument-booking and sample-testing marketplace; an internal HRMS covering attendance, financial-year leave accruals, PDF salary slips, Skill KPIs, and recruitment; and Mumbai Biocluster's Event Management System (EMS), co-developed across an Express/Prisma API and a Next.js 16 frontend."
        },
        {
          id: 2,
          title: "responsibilities",
          picture: "/Images/Experience/MBC/mbc.png",
          data: {
            platformOwnership: [
              "Sole full-stack developer on three production Next.js platforms — authored 344 of 347 commits on IndiaPharmaHub, 175 of 175 commits on Yantra, and 149 of 149 commits on the internal HRMS — owning architecture, Prisma schema design, security hardening, and feature delivery end-to-end from spec to deployment.",
              "Core full-stack contributor on Mumbai Biocluster's Event Management System (146 commits: 62 on the Express/Prisma backend + 84 on the Next.js 16 frontend), building multi-floor Venue Maps, Abstracts/Call for Papers, Attendance Cards, live Event Gamification, Speaker Travel, B2B Matchmaking, and the single-company UI overhaul.",
              "Designed and evolved four PostgreSQL/Prisma schemas spanning identity verification, marketplaces, quotations, invoicing, messaging, reviews, audit logging, and notifications (IPH 55 models, Yantra 57 models), internal operations (HRMS 47 models), and event workflows (EMS 115-model API)."
            ],
            backendAndIntegrations: [
              "Integrated Razorpay (webhooks + direct API reconciliation) for subscriptions and automated GST invoicing, AWS S3 for file uploads with presigned URLs, Sharp media compression/resizing, NextAuth v5 for authentication, and nodemailer with CSS-inlined CID-image campaigns and RFC 8058 one-click unsubscribe.",
              "Built bulk data pipelines on ExcelJS/xlsx with chunked streaming progress (BulkUploadPanel), cascading dropdown templates, per-row validation, duplicate prevention, and downloadable error workbooks alongside pdf-lib GST invoice and HR salary slip workflows.",
              "Implemented GST/PAN verification, RBAC permission matrices with Redis-cached access lookups, and role-scoped visibility gates across buyer, seller, lab, staff, organizer, and participant workflows."
            ],
            qualityAndTooling: [
              "Built dependency-graph change-impact test runners (madge-based test-affected on IPH backing 611 test files, plus import-graph / V8-coverage runners on HRMS and EMS) so verification re-runs only affected suites while CI retains full regression checks.",
              "Enforced canonical Tailwind CSS v4 utilities, React hydration/bfcache safety, and structured daily production logging across all four platforms.",
              "Made deliberate build-vs-simplify engineering calls — unifying redundant flows, removing unused subsystems cleanly after schema verification, and writing security audit remediations."
            ],
            infrastructure: [
              "Deploy and manage applications across AWS EC2 and Bluehost VPS instances, handling PM2 process watchdogs, environment setup, cron automation, and release verification alongside feature engineering."
            ]
          }
        },
        {
          id: 3,
          title: "project 1: IndiaPharmaHub (IPH)",
          picture: "/Images/Experience/MBC/mbc.png",
          url: "https://www.indiapharmahub.com/",
          screenshots: [
            { src: "/Images/Experience/MBC/iph-home.webp", label: "Home", path: "/" },
            { src: "/Images/Experience/MBC/iph-products.webp", label: "Product catalog", path: "/products" },
          ],
          data: {
            overview: [
              "A B2B marketplace connecting verified pharma, biopharma, and life-sciences sellers and buyers across India for outsourcing R&D, manufacturing, testing, packaging, regulatory support, and technology needs.",
              "One account can hold a Seller profile, a Buyer profile, or both, with GST/PAN verification before a user can transact.",
              "The platform received the India Innovation Catalyst Award from the DBT Secretary of India at #Biologics2025, before this rebuild. I rebuilt the application after joining in 2026 and am its sole developer (344 of 347 commits)."
            ],
            legacyPlatform: [
              "Inherited a two-part codebase: an Express and Sequelize REST API with Socket.io chat (about 13,500 lines of JavaScript, 32 models, no automated tests) and a separate Next.js Pages Router client (about 44,000 lines) that called it over HTTP.",
              "Audit findings: an environment file committed to the client repository, auto-increment IDs that made records guessable, no caching, rate limiting, or audit log, and email-only notifications.",
              "The single EC2 server ran out of disk space and crashed; I restored it and assigned an Elastic IP."
            ],
            newArchitecture: [
              "Replaced the two-service setup with one TypeScript application on Next.js 16 (App Router): unified (app) shell across dashboard and public catalog routes, full server-action try/catch wrappers, and modular service layers.",
              "Moved from Sequelize to Prisma 7 (adapter-pg) on PostgreSQL with 55 models, cuid identifiers in place of auto-increment IDs, and the pg_trgm extension for typo-tolerant search.",
              "Replaced JWT middleware with NextAuth v5 sessions, with admin roles re-checked against the database, and split identity into User, Admin, SellerProfile, and BuyerProfile (with audited admin Buyer-to-Seller conversion).",
              "Added Redis for caching with TTL jitter, a Lua-script rate limiter, and dual in-process + auto-reviving Redis pub/sub driving live SSE updates and RealtimeRouterRefresh across views.",
              "Moved file storage to AWS SDK v3 with presigned URLs, magic-byte upload validation, and a media proxy that resizes large images before next/image serves them.",
              "Added idempotent Razorpay webhook handling, plan-based limits, daily plain-English file logging (logs/dd-mm-yyyy.log with 1/min outage throttling), and cron routes for reminders and email queues."
            ],
            newFeatures: [
              "Guest browsing of products, services, and providers without login (plus /services/<slug> and /how-it-works pages, 12-per-page photo provider cards), in-place sign-up, homepage event/review-contest announcement modal, SEO/GEO metadata, JSON-LD (FAQPage/ContactPage/Article), sitemap, IndexNow, and llms.txt.",
              "Role-specific dashboards with recharts trend charts, a seller Leads page with clickable Top Performing Listings filters, and hot/cold lead scoring based on recency, pipeline stage, buyer intent, and deal size.",
              "Formal priced QuotationOffer workflow (seller send/re-send offers, buyer negotiate/accept/decline/cancel, auto-generated offer PDFs, audit logging) plus quotation cards shown inside chat threads.",
              "Admin Email Activities bulk campaign suite (/admin/email-activities) with Gmail-safe CSS variable/style inlining, inline CID images, CSV/XLSX bulk recipients, Desktop/Mobile previews, and RFC 8058 one-click List-Unsubscribe + /api/email-unsubscribe opt-out.",
              "3-step guest Product Review form (/#review) backed by atomic file-locked storage, progressive 50-item scrollable catalog picker, and Admin Web Activities analytics.",
              "Typo-tolerant search, location-based ranking (same city, then state, then country), Brand/spec filtering, wishlist, and pricing plans with Super Admin role-based toggles.",
              "Admin tools: audit log, support tickets, pending_seller_review approval workflow, bulk approve/reject/activate/delete, Excel bulk uploads with error-report exports, archive-backed account deletion, and disposable-email blocking."
            ],
            technicalHighlights: [
              "Wrote a re-runnable migration script that moved the legacy Sequelize database into the new schema and remapped S3 files to a new key scheme, with compare and backfill scripts to find duplicate or dangling records.",
              "Fixed security issues found in full code audits, upgrading Next.js/NextAuth, swapping npm xlsx for SheetJS's patched CDN release against prototype-pollution/ReDoS CVEs, blocking SVG stored XSS, closing support-ticket IDORs, and making conversation/payment updates atomic.",
              "Resolved stale cross-page SSE bugs by reviving dead Redis publishers every 10s alongside an in-process bus and replacing manual dashboard refresh buttons with live automatic sync.",
              "Reduced layout shift on the products page (CLS 0.112 to 0.006), removed ~150 KB of unused JS for buyers via code splitting, and built a madge dependency-graph Jest runner backing 611 test files."
            ]
          }
        },
        {
          id: 4,
          title: "project 2: Yantra",
          picture: "/Images/Experience/MBC/mbc.png",
          url: "https://yantra.mumbaibiocluster.org/",
          screenshots: [
            { src: "/Images/Experience/MBC/yantra-home.webp", label: "Home", path: "/" },
            { src: "/Images/Experience/MBC/yantra-instruments.webp", label: "Instruments", path: "/browse" },
            { src: "/Images/Experience/MBC/yantra-catalog.webp", label: "Test catalog", path: "/catalog" },
          ],
          data: {
            overview: [
              "A sister marketplace to IndiaPharmaHub: connects Clients who need lab instrument bookings and sample/analytical testing with verified Labs, with Admin mediating every interaction — Client and Lab never see each other's identity directly.",
              "Sole developer on this platform: 175 of 175 commits across 57 Prisma models, owning architecture, RBAC, billing/GST compliance, and end-to-end delivery."
            ],
            features: [
              "Split study workflows: separated Quick Study (project-less cart Quotations tracking DRAFT -> PAYMENT_DONE -> CLOSED) from Custom Study (/studies guided multi-step wizard capturing molecule weight/characteristics, buffer, CoA/MSDS uploads, searchable catalog test dropdowns, and optional blind instrument selection).",
              "Razorpay billing & GST compliance: webhook + direct API payment capture/reconciliation on Billing load, configurable GST rate (default 18%) & GSTIN settings, and atomic consecutive GST invoice numbering (INV/YY-YY/XXXXXX) + preview/generated PDFs created post-payment.",
              "/lab-work execution gate and blind-matching safeguards: keeps unpaid Quick Study samples hidden from labs (LAB_WORKABLE_QUOTATION_WHERE), strips lab identity/city/coordinates from client responses, and routes messaging through Admin-mediated threads (CLIENT_ADMIN / LAB_ADMIN / SUPPORT).",
              "Domain-tailored pre-login experience (/browse, /catalog with 'Start from the science' discipline cards and withoutPrices gate) and prepare-plus-streaming chunked bulk uploads (BulkUploadPanel with progress bars, stop controls, and Admin Test Catalog import).",
              "Granular database-driven RBAC (Permission, PermissionGroup, Role), URL-synced list filters, searchable AdminAssigneePicker for sample/study assignment, and SSR/skeleton loading across 42 routes."
            ],
            technicalHighlights: [
              "Added Sharp image bandwidth compression (avatars/KYC/chat), WebP/JPEG /api/files?w= renditions with 96px thumbnails, browser gzip + brotli/gzip bulk upload/template transport, SSR page-1 /browse and /catalog, and Bfcache/StaleDeployment guards.",
              "Executed full security and billing audit documented in fixed.md: document ownership checks, RBAC privilege-escalation guards, non-blocking Redis SCAN+UNLINK cleanup, PostgreSQL EXCLUDE booking overlap + advisory locks, and reduced admin dashboard queries from 26 to 9.",
              "Iteratively simplified Instrument taxonomy (dropping InstrumentSubcategory, InstrumentStructure, fixedPrice, and redundant location fields in favor of primary LabAddress) and rejected a redundant AI intake path once the quotation-to-study-plan pipeline already solved the workflow cleanly."
            ]
          }
        },
        {
          id: 5,
          title: "project 3: Internal HRMS",
          picture: "/Images/Experience/MBC/mbc.png",
          url: "https://hrms.mumbaibiocluster.org/",
          screenshots: [
            { src: "/Images/Experience/MBC/hrms-home.webp", label: "Home", path: "/" },
          ],
          data: {
            overview: [
              "An internal HR management system built for Mumbai Biocluster itself: attendance & shift tracking, financial-year leave accruals & tracker, HR-uploaded PDF salary slips, Skill & review KPIs, recruitment, assets, meeting rooms, announcements, training, and policies in one platform.",
              "Sole developer: 149 of 149 commits across 47 Prisma models and 57 Jest/Playwright test files, covering full-stack architecture, security audit remediation, and performance engineering."
            ],
            features: [
              "Financial-Year Leave Engine & Regularization: dynamic LeaveTypeConfig accruing 1.25 days/month with 15th-day joining/leaving cutoffs, 3-month probation split into Unpaid Leave, year-end carry-forward, monthly Leave Tracker grid (/leaves/tracker), and reporting-line approval for Apply Leave & Attendance Regularization.",
              "HR PDF Salary Slips & Offboarding: replaced automated payroll math with HR-uploaded PDF slips downloaded securely in-app on salary/leave/reimbursement views, plus 'Mark as left' offboarding that tombstones work emails for reuse and archives records into DeletedUser.",
              "Skill & Performance KPIs + Bulk Imports: added SkillKpi (individual and team-wide skill KPIs alongside KPI cycles/reviews), daily colleague Celebrations popup with Wish notifications, Highcharts attendance analytics, and Excel bulk import templates for users, leaves, KPI templates, and assignments.",
              "Attendance & shifts, Meeting Room bookings (8AM-8PM serializable conflict lock), recruitment pipeline (jobs, applications, interviews, referrals), internal group chat, tasks, reimbursements, and private-uploads file authorization (/api/files/[id])."
            ],
            technicalHighlights: [
              "Moved granular permissions out of JWT cookies into Redis-cached per-request lookup (live-access.ts) alongside Recruiter, Finance Officer, IT Admin, Office Admin, and People Ops role templates — keeping session cookies safely below Nginx's 4 KB header limit.",
              "Resolved 24+ audit findings (session-revoking password resets, atomic lockouts, nonce CSP, EXIF-stripped square WebP avatars, role-ceiling guards, SSR-seeded contexts without empty-state flashes) backed by 138+ Jest unit tests, dependency-graph test-affected.js, and 27 Playwright E2E specs.",
              "Drove major payload & layout wins: converted sidebar to a 68px->220px hover rail, added layout-matched skeletons across 32 pages, code-split non-default tabs, and removed experimental.inlineCss (cutting initial HTML payload from 605 KB to 141 KB on dashboard and 489 KB to 24 KB on landing)."
            ]
          }
        },
        {
          id: 6,
          title: "project 4: Event Management System (EMS)",
          picture: "/Images/Experience/MBC/mbc.png",
          url: "http://events.mumbaibiocluster.org/",
          data: {
            overview: [
              "A full-stack event operations platform built for Mumbai Biocluster to run conferences, workshops, exhibitors, speakers, ticketing, and on-site attendee logistics across a dual-repo Express/Prisma backend and Next.js 16 frontend.",
              "Core full-stack contributor (146 commits by Ajay: 62 in ems-backend + 84 in ems-frontend) collaborating with the engineering team on major end-to-end features, single-company architecture migration, and UI platform standardization."
            ],
            features: [
              "Interactive Multi-Floor Venue Map (v1–v3): SVG floor-plan designer (polygons, Paint-style shapes, wall-snapping doors/windows, layer locking, booth linking, PNG/print export, templates, version history) and live cross-floor participant viewer with 'You are here' QR deep-links preserved through sign-in.",
              "Abstracts / Call for Papers & Rich Text: author draft/submit/withdraw flows, configurable form builders, topic limits, blind review & auto-assignment, content library, and XSS-safe Tiptap RichTextEditor/RichTextView parsing.",
              "Attendance Cards & Live Event Gamification: drag/resize badge template designer with @napi-rs/canvas server previews + .xlsx export, plus real-time Event Games (Quiz console with auto-close, Polls & Predictions, Booth Challenge, Networking Bingo, big-screen display, and tab-aware SSE countdowns).",
              "Speaker/Team Travel & B2B Partner Matchmaking: Travel workspace (Trips | Rides | Payments | Cars, Uber/Ola/agency rides, reimbursement tracking) and profile-driven B2B meeting matchmaking with FIFO waitlists, room ops board, and capacity-bounded CountStepper headcounts."
            ],
            technicalHighlights: [
              "Migrated both backend and frontend from multi-organization tenancy to a unified single-company Mumbai Biocluster model (/manage/events/:id, SUPER_ADMIN lifecycle gates, human-readable URL slugs, /events unifying Discover & My Events, 3-tier visibility matrix, and background export/import runs).",
              "Standardized frontend components with Highcharts dashboards, unified ListCard/FilterToolbar/InfoTip primitives, redesigned public landing hero + SignInModal + same-origin /api/v1 auth proxy, right-hand Session Details drawer, and mobile-friendly Select Tickets checkout.",
              "Built import-graph verification (scripts/affected.mjs with V8 test-impact coverage) to cut verification times from ~13 minutes to only affected suites, alongside resolving all 294 frontend lint errors and Windows App Control lazy loading for @napi-rs/canvas."
            ]
          }
        },
        {
          id: 7,
          title: "event: PCG 2026 Symposium",
          picture: "/Images/Experience/MBC/mbc.png",
          photos: [
            { src: "/Images/Experience/MBC/pcg-team.webp", caption: "The organising team on stage at PCG 2026" },
            { src: "/Images/Experience/MBC/pcg-booth-team.webp", caption: "At the IndiaPharmaHub and Yantra stand" },
            { src: "/Images/Experience/MBC/pcg-booth.webp", caption: "The IndiaPharmaHub and Yantra stand" },
            { src: "/Images/Experience/MBC/pcg-booth-stand.webp", caption: "At the IndiaPharmaHub and Yantra stand" },
            { src: "/Images/Experience/MBC/pcg-photo-wall.webp", caption: "The #PCG2026 photo wall" },
            { src: "/Images/Experience/MBC/pcg-stage.webp", caption: "On stage at the symposium" },
            { src: "/Images/Experience/MBC/pcg-backdrop.webp", caption: "At the PCG 2026 backdrop" },
          ],
          data: {
            overview: [
              "The Peptides & Complex Generics Symposium (PCG 2026), organized by Mumbai Biocluster and ICT Mumbai, ran on 28–29 September 2026 at Aurika by Lemon Tree Hotels, Mumbai: 400+ delegates and 70+ speakers working through peptides, oligonucleotides, GLP-1s, and the Billion Dose Challenge.",
              "I was part of the Mumbai Biocluster team running the event, which put me in the same room as the people IndiaPharmaHub and Yantra are built for."
            ],
            myRole: [
              "Managed travel for speakers during the event.",
              "Talked with speakers and industry leaders about IndiaPharmaHub and Yantra and asked for their views on both platforms, collecting product feedback first-hand instead of through a spec.",
              "Built new connections across industry, academia, and the regulatory side of pharma."
            ],
            takeaways: [
              "Users are not a spec document: a few minutes of honest feedback from the people a platform serves beats weeks of guessing.",
              "In pharma, trust is the product. Nobody hands their research to a platform they don't trust, which is why verification sits at the core of IndiaPharmaHub and Yantra.",
              "Scaling medicine to a billion doses is not only a science problem; it also needs systems that connect labs, CDMOs, startups, and industry."
            ]
          }
        },
        {
          id: 8,
          title: "conclusion",
          picture: "/Images/Experience/MBC/mbc.png",
          data: "At Mumbai Biocluster (ICT Mumbai Research Foundation), I have served as the sole full-stack developer behind three production platforms — IndiaPharmaHub, Yantra, and our internal HRMS — alongside contributing 146 commits across backend and frontend to Mumbai Biocluster's Event Management System (EMS). Across these four systems I have owned PostgreSQL/Prisma schemas, Razorpay and GST billing, S3/Sharp media pipelines, multi-floor interactive SVG editors, real-time SSE games/chat, security audits, dependency-graph test tooling, and cloud deployments, while collaborating on-site with delegates and speakers at PCG 2026 to turn direct user feedback into production software."
        }
      ],
      detailPageUrl: "/details"
    },
    {
  id: 2,
  name: "Renewalytics Services Pvt. Ltd.",
  title: "Junior Full Stack Developer",
  duration: "18 March 2025 - 09 March 2026",
  startDate: "2025-03-18",
  endDate: "2026-03-09",
  companyUrl: "https://www.renewalytics.in/",
  shortName: "Renewalytics",
  seoDescription: "Ajay Thorat built FNS, ExcelFlow and RealSync at Renewalytics: Next.js apps for renewable-energy forecasting, managing 3.22+ GW across 34+ sites.",
  techStack: "Next.js, Prisma, Tailwind CSS, PostgreSQL, MySQL, MongoDB, Redis, BullMQ, Highcharts, shadcn/ui, Zoho Email, Digital Ocean, PM2, Nginx",
  details: [
    {
      id: 1,
      title: "overview",
      picture: "/Images/Experience/Renewalytics/renewalyticslogo.png",
      data: "Renewalytics Services Pvt. Ltd. is a New Delhi-based company specializing in AI-powered renewable energy forecasting and grid management solutions. The company leverages advanced ML/DL models, weather intelligence, and digital twin technology to help integrate solar, wind, and hybrid renewable energy projects seamlessly into the grid while ensuring DSM compliance and optimal performance. Renewalytics manages 3.22+ GW of capacity with >92% forecast accuracy, providing 24*7 RTC support across 13+ state networks covering 34+ total sites with 45+ compliance automation processes. Key clients include TrueRe, Dalmia, ReNew, Refex, UPC Renewables, SEIT, Sembcorp, Avaada, SPRNG, ACME, Amplus, LR Energy, Ampin, and Gentari."
    },
    {
      id: 2,
      title: "responsibilities",
      picture: "/Images/Experience/Renewalytics/dashboard.png",
      data: {
        clientEngagement: [
          "Connect with clients to understand their requirements and translate them into technical solutions.",
          "Act as a bridge between technical teams and clients, ensuring clear communication and requirement alignment.",
          "Work with major renewable energy clients including TrueRe, Dalmia, ReNew, Refex, UPC Renewables, SEIT, Sembcorp, Avaada, SPRNG, ACME, Amplus, LR Energy, Ampin, and Gentari to deliver customized forecasting and grid management solutions."
        ],
        fullStackDevelopment: [
          "Developed and maintained 3 major full-stack applications using Next.js, Prisma, Tailwind CSS, PostgreSQL, MySQL, and MongoDB.",
          "Took complete ownership of application development lifecycle from requirement gathering to deployment.",
          "Designed and implemented responsive UI/UX components using shadcn/ui and Tailwind CSS ensuring cross-device compatibility.",
          "Implemented role-based access control (RBAC) systems across all applications for secure user management."
        ],
        infrastructureManagement: [
          "Managed server infrastructure using Digital Ocean, PM2, and Nginx.",
          "Monitored system logs and ensured optimal server performance and uptime.",
          "Set up and managed cron jobs for automated data fetching and processing tasks.",
          "Implemented automated database backup strategies for PostgreSQL, MySQL, and MongoDB to ensure data integrity and disaster recovery.",
          "Regularly cleared MongoDB logs and optimized storage to manage limited server resources efficiently.",
          "Optimized APIs and database queries for improved application performance."
        ],
        integrations: [
          "Integrated Zoho Email API for automated email notifications and alerts.",
          "Developed scripts to fetch data from multiple sources including SFTP, FTP, and various client APIs.",
          "Implemented satellite data fetching from FTP servers for DGR (Distributed Generation Resources) integration."
        ]
      }
    },
    {
      id: 3,
      title: "project 1: FNS (Forecasting & Scheduling Platform)",
      picture: "/Images/Experience/Renewalytics/fns.png",
      data: {
        overview: [
          "Company's flagship subscription-based product managing 3.22+ GW of renewable energy capacity.",
          "Handles solar, wind, and hybrid plants with STU (State Transmission Utility) and CTU (Central Transmission Utility) classifications.",
          "Led the complete revamp of the FNS platform using Context API for state management, shadcn/ui for modern UI components, and Highcharts for data visualization."
        ],
        keyAchievements: [
          "Improved application performance by 80% through implementation of caching, memoization, and Context API optimization.",
          "Managed 34+ plants across 13+ state networks with automated data fetching at 1-minute, 5-minute, and 15-minute intervals based on client data formats.",
          "Developed robust backend scripts for data collection from multiple SFTP, FTP, and API sources.",
          "Implemented dual database architecture using MySQL and MongoDB for efficient data management.",
          "Set up automated database backup systems and log management to optimize server resources and ensure data safety.",
          "Regularly upgraded APIs to incorporate new requirements, enhance performance, and adapt to evolving business needs.",
          "Achieved >92% forecast accuracy across all managed sites with 24*7 RTC support and 45+ compliance automation processes."
        ],
        features: [
          "Replaced old table-based data displays with interactive Highcharts visualizations to show differences between manual and model forecast data.",
          "Built modern, accessible UI components using shadcn/ui component library for consistent design system.",
          "Implemented role-based access control for operations and ML teams.",
          "Created automated report generation system for plant performance calculations.",
          "Developed features to support smooth operations for both operations teams and ML teams.",
          "Built comprehensive dashboards with Highcharts for real-time data visualization and trend analysis.",
          "Designed intuitive interfaces for managing DGR data and plant-specific calculations.",
          "Enhanced and upgraded existing APIs to accommodate new client requirements and improve system functionality."
        ],
        technicalHighlights: [
          "Utilized Highcharts for advanced data visualization including time-series analysis, comparative charts, and performance metrics.",
          "Leveraged shadcn/ui components for building responsive, accessible, and visually consistent user interfaces.",
          "Implemented Context API for efficient state management across the application.",
          "Established database maintenance routines including regular backups and MongoDB log rotation to manage storage constraints.",
          "Iteratively upgraded APIs to support new features, improve performance, and meet changing client specifications."
        ]
      }
    },
    {
      id: 4,
      title: "project 2: ExcelFlow",
      picture: "/Images/Experience/Renewalytics/excelflow.png",
      data: {
        overview: [
          "Client-based project managing data from 33 renewable energy plants (solar and wind).",
          "Most challenging project requiring rapid development to meet tight client deadlines.",
          "Tech stack: Next.js, PostgreSQL, Redis, BullMQ, Zoho Email integration."
        ],
        technicalChallenges: [
          "Processed large XLSB files (minimum 15MB) uploaded by plant zonal heads, with each file containing 16+ sheets.",
          "Handled inconsistent data formats across sheets with different attribute names for similar data.",
          "Dealt with varying date formats across different sheets requiring intelligent date parsing.",
          "Implemented binary search algorithm combined with date indexing (checking every 100th index) to efficiently locate target date data in large files.",
          "Managed storage limitations through efficient database design and regular maintenance including backups and log cleanup."
        ],
        performanceOptimizations: [
          "Implemented parallel sheet processing using BullMQ for fast data scraping and processing.",
          "Created plant-specific configuration files for XLSX sheet formats, making error handling and debugging easier.",
          "Utilized PostgreSQL for efficient storage and retrieval of processed data.",
          "Leveraged Redis for caching and improving response times.",
          "Optimized database storage through automated backup schedules and log rotation strategies."
        ],
        features: [
          "Generated 32+ notifications per plant based on processed data.",
          "Developed separate calculation logic and reports for solar and wind plants.",
          "Created multiple report types for solar plants with plant-specific calculation logic.",
          "Implemented automated email alerts and reports via Zoho Email integration.",
          "Built Highcharts dashboards for site analysis, plant analysis, plant-level and inverter-level comparative analysis.",
          "Integrated satellite data fetching from FTP during DGR upload process.",
          "Matched Excel calculations with code output to ensure accuracy against client-provided references.",
          "Implemented authentication, verification, and password reset functionality.",
          "Designed responsive UI for optimal user experience across devices."
        ],
        roleContribution: [
          "Played a key role in both UI/UX design and backend calculation implementation.",
          "Managed end-to-end development from data scraping to report generation and notification delivery.",
          "Established database maintenance practices to ensure system reliability within resource constraints."
        ]
      }
    },
    {
      id: 5,
      title: "project 3: RealSync",
      picture: "/Images/Experience/Renewalytics/realsync.png",
      data: {
        overview: [
          "Client-side project focused on user management and interface improvements."
        ],
        features: [
          "Implemented role-based access control (RBAC) system for secure user management.",
          "Created complete authentication system including user verification and forget password functionality.",
          "Designed and implemented UI/UX improvements for better user experience.",
          "Developed responsive interface ensuring compatibility across different devices and screen sizes."
        ]
      }
    },
    {
      id: 6,
      title: "conclusion",
      picture: "/Images/Experience/Renewalytics/team.png",
      data: "At Renewalytics, I've gained invaluable experience in the renewable energy sector, working on mission-critical applications that manage 3.22+ gigawatts of clean energy capacity across 34+ sites in 13+ state networks with >92% forecast accuracy and 24*7 RTC support. The role has strengthened my skills in full-stack development, performance optimization, complex data processing, and client communication. Working on challenging projects like ExcelFlow taught me how to solve complex technical problems under tight deadlines, while managing FNS—the company's flagship product with 45+ compliance automation processes—gave me end-to-end ownership experience. The exposure to renewable energy domain, combined with hands-on experience in infrastructure management, database administration, and multi-database architecture, has significantly enhanced my technical expertise and problem-solving abilities in real-world production environments."
    }
  ],
  detailPageUrl: "/details"
},
    {
      id: 1,
      name: "ShypBUDDY PVT. LTD",
      title: "Full-Stack Developer Intern",
      duration: "March 18 - September 18, 2024 (6 Months)",
      startDate: "2024-03-18",
      endDate: "2024-09-18",
      companyUrl: "https://shypbuddy.net/",
      shortName: "ShypBUDDY",
      seoDescription: "Ajay Thorat interned at ShypBUDDY, a Mumbai e-commerce shipping platform, building order management plus Shopify and 7+ courier API integrations.",
      techStack: "Next.js, Supabase, Prisma, Clerk, Tailwind CSS, Node.js",
      details: [
        {
          id: 1,
          title: "overview",
          picture: "/Images/Experience/ShypBUDDY/logo.jpeg",
          data: "ShypBUDDY PVT. LTD. is a Mumbai-based e-commerce shipping solutions provider. It offers seamless order management, real-time syncing, and flexible shipping options for businesses across India."
        },
        {
          id: 2,
          title: "responsibilities",
          picture: "/Images/Experience/ShypBUDDY/responsibilities.png",
          data: {
            coreDevelopment: [
              "Led the development of Next.js/React-based user and admin panels.",
              "Implemented Clerk Authentication for secure user management.",
              "Optimized PostgreSQL database schemas for better performance and scalability."
            ],
            ecommerceIntegration: [
              "Developed a Shopify integration for automated order processing.",
              "Integrated multiple 3PL APIs including Delhivery, Postal Pin code, DTDC, Ecom, Ekart, Shadowfax, Xpressbees, and Amazon Transportation Services for efficient shipment management.",
              "Engineered automated workflows to synchronize logistics and e-commerce operations seamlessly."
            ],
            featureDevelopment: [
              "Implemented core platform components such as: Order Creation (Forward/Reverse), Rate Calculator, Warehouse Management, Admin Management, Rate Master, High Shipping, MIS Reports, BUDDYSHIELD, and Shopify Channel Integration.",
              "Designed responsive UI/UX using Tailwind CSS and Bootstrap, ensuring cross-device compatibility.",
              "Integrated Cashfree API for KYC processing and Pincode Serviceability to improve logistics accuracy.",
              "Developed an FAQ component with Fuse.js search functionality, enhancing user experience."
            ],
            projectLeadership: [
              "Led cross-functional teams in developing integrated solutions and optimizing system performance based on user feedback.",
              "Conducted bug resolution in the legacy PHP system.",
              "Managed and implemented 16-day sprint cycles, ensuring iterative development and continuous improvement.",
              "Utilized GitHub for version control and ClickUp for project management, streamlining development workflows."
            ]
          }
        },
        {
          id: 3,
          title: "conclusion",
          picture: "/Images/Experience/ShypBUDDY/conclusion.png",
          data: "During my internship at ShypBUDDY PVT. LTD, I gained extensive hands-on experience in full-stack development, API integration, database management, and agile methodologies. The fast-paced startup environment provided an opportunity to work on real-world challenges, collaborate with cross-functional teams, and contribute to scalable, high-impact solutions in logistics and e-commerce. This experience has significantly strengthened my skills in building robust and efficient web applications while adapting to industry best practices."
        }
      ],
      detailPageUrl: "/details"
    }
  
  ] as const;
  
export const REVIEW_FORM_URL = "https://docs.google.com/forms/d/e/1FAIpQLSeVzKnrECCWJsOFQDXfsKpV34-zO5s16ZvopHoTXbQDQuubrw/viewform?usp=header";