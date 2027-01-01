import Image from "next/image";
import React from "react";
import Certifications from "@/Components/About/certifications";
import CoCurricularActivities from "@/Components/About/coCurricularActivities";
import Education from "@/Components/About/education";
import Experience from "@/Components/Experience/experience";
import RevealText from "@/Components/UI/RevealText";
import { getYearsOfExperienceLabel } from "@/lib/experience";

export default function ArchitectureChapter() {
  const highlights = [
    `${getYearsOfExperienceLabel()} years of full-stack experience across four production platforms at Mumbai Biocluster: sole developer of IndiaPharmaHub, Yantra, and HRMS, and core contributor to EMS`,
    "Part of the Mumbai Biocluster team behind PCG 2026 (400+ delegates, 70+ speakers), gathering feedback on IndiaPharmaHub and Yantra directly from industry leaders",
    "Built and maintain DevCompass v7.0.0 (64 tagged releases, 537 unit tests, 88.45% coverage) — a 30-command CLI, 9-tool MCP server & Next.js 16 docs platform for JS/TS, Python/Go/Rust/Java, and container security",
    "Shipped production systems — FNS and ExcelFlow — at Renewalytics, helping manage 3.22+ GW of renewable energy capacity across 34+ sites",
  ];

  return (
    <section
      id="chapter-architecture"
      aria-labelledby="architecture-heading"
      className="relative py-10 md:py-16 border-t border-border/60"
    >
      <div id="about" className="container-custom section scroll-mt-24">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="max-w-3xl space-y-4 border-l-2 border-primary/55 pl-5 py-1">
            <div className="eyebrow">
              <span className="text-primary">01</span>
              <span>Architecture · About &amp; Trajectory</span>
            </div>
            <RevealText
              as="h2"
              text="Systems shaped by real constraints and ownership."
              className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-foreground"
            />
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
              Every system begins with domain clarity—translating complex
              workflows in biopharma, clean energy, and e-commerce logistics
              into dependable software architecture.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left Portrait Column */}
            <div className="lg:col-span-4 flex flex-col items-start gap-4">
              <div className="w-48 h-64 sm:w-56 sm:h-75 shrink-0">
                <div className="relative w-full h-full">
                  <div
                    className="absolute -bottom-3 -right-3 w-full h-full border border-primary/50 bg-card/85 -z-10"
                    aria-hidden="true"
                  />
                  <div className="relative w-full h-full overflow-hidden border border-border bg-linear-to-b from-[#F1F5F9] to-[#E2E8F0] dark:from-[#1E293B] dark:to-[#0F172A]">
                    <Image
                      src="/Images/Profile/ajay-about.webp"
                      alt="Ajay Bhimrao Thorat — Full-Stack Engineer in Mumbai"
                      fill
                      className="object-cover grayscale contrast-110"
                      quality={85}
                      sizes="(max-width: 768px) 192px, 224px"
                    />
                  </div>
                </div>
              </div>

              <div className="panel w-full p-4 space-y-1">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-primary font-semibold">
                  Base &amp; Focus
                </p>
                <p className="text-sm font-semibold text-foreground">
                  Mumbai, Maharashtra, India
                </p>
                <p className="text-xs text-muted-foreground">
                  Full-Stack Web Systems · PostgreSQL · Redis · Next.js
                </p>
              </div>
            </div>

            {/* Right Bio & Highlights */}
            <div className="lg:col-span-8 space-y-6">
              <div className="panel p-6 md:p-7 border-l-4 border-l-primary space-y-4">
                <h3
                  id="architecture-heading"
                  className="text-2xl md:text-3xl font-black text-foreground"
                >
                  Ajay Bhimrao Thorat
                </h3>
                <div className="space-y-3 text-sm md:text-base leading-relaxed text-muted-foreground">
                  <p className="text-foreground/90">
                    Based in{" "}
                    <span className="font-semibold text-foreground">
                      Mumbai, India
                    </span>
                    , I build end-to-end production systems with{" "}
                    <span className="font-semibold text-foreground">
                      Next.js, React, TypeScript, Node.js, and PostgreSQL
                    </span>
                    .
                  </p>
                  <p>
                    From rebuilding multi-service legacy platforms into unified
                    TypeScript architectures to designing PostgreSQL/Prisma
                    schemas spanning 47 to 115 models, my focus is long-term
                    reliability, security hardening, and measurable runtime
                    performance.
                  </p>
                  <p>
                    I work directly alongside the domain teams and industry
                    practitioners using the tools—from renewable-energy
                    operations at Renewalytics to delegates and speakers at{" "}
                    <span className="font-semibold text-foreground">
                      PCG 2026
                    </span>
                    .
                  </p>
                </div>
              </div>

              <ul
                className="panel p-4 md:p-5 divide-y divide-border"
                aria-label="Career highlights"
              >
                {highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="py-3.5 px-2 flex items-start gap-3.5"
                  >
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
                      aria-hidden="true"
                    />
                    <span className="text-sm md:text-base leading-relaxed text-foreground/85">
                      {highlight}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Full-width aligned Experience timeline */}
          <div
            id="experience"
            className="scroll-mt-24 pt-4 [&_.container-custom]:px-0 [&_.section]:py-4"
          >
            <Experience />
          </div>
        </div>
      </div>

      {/* Full-width academic credentials, certifications, and leadership */}
      <Education />
      <Certifications />
      <CoCurricularActivities />
    </section>
  );
}
