"use client";

import Image from "next/image";
import React from "react";
import { FaArrowRight, FaDownload } from "react-icons/fa";
import SectionLink from "@/Components/Links/SectionLink";
import CountUp from "@/Components/UI/CountUp";
import ScrollCue from "@/Components/UI/ScrollCue";
import {
  getProductionPlatformsCount,
  getYearsOfExperienceLabel,
} from "@/lib/experience";

export default function SignalChapter() {
  const metrics = [
    {
      value: String(getProductionPlatformsCount()),
      label: "Production Platforms",
    },
    { value: "30", label: "DevCompass CLI Commands" },
    { value: getYearsOfExperienceLabel(), label: "Years Experience" },
  ];

  return (
    <section
      id="chapter-signal"
      aria-labelledby="signal-heading"
      className="relative pt-20 md:pt-24"
    >
      <div
        id="home"
        className="container-custom min-h-[min(calc(100svh-80px),800px)] flex items-center py-8 md:py-12"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center w-full gap-10 lg:gap-12">
          {/* Left Editorial Introduction */}
          <div className="lg:col-span-7 space-y-6 order-2 lg:order-1">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
              <div className="eyebrow">
                <span className="text-primary">00</span>
                <span>Ajay Thorat · Mumbai</span>
              </div>
              <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                <span
                  className="inline-block h-1.5 w-1.5 rounded-full bg-primary"
                  aria-hidden="true"
                />
                <span>Available for roles</span>
              </div>
            </div>

            <div className="space-y-3">
              <h1
                id="signal-heading"
                className="font-black tracking-tight leading-[0.96] text-foreground"
                style={{ fontSize: "clamp(2.4rem, 1.4rem + 3.6vw, 4.5rem)" }}
              >
                Engineering{" "}
                <span className="italic text-primary">dependable</span>{" "}
                <span className="block text-foreground/95">
                  production systems.
                </span>
              </h1>
              <p className="font-mono text-xs sm:text-sm uppercase tracking-[0.16em] text-muted-foreground">
                Software Engineer · Full-Stack Developer · Open-Source Creator
              </p>
            </div>

            <p className="max-w-xl text-base leading-relaxed text-foreground/85">
              Architecting and operating production web platforms across biotech
              marketplaces, clean-energy telemetry, and internal operations—and
              maintaining{" "}
              <span className="font-semibold text-primary">DevCompass v7.0.0</span>,
              an open-source supply-chain security CLI, MCP server &amp; GitHub Action.
            </p>

            {/* Verified Metrics */}
            <div className="flex flex-wrap gap-x-8 gap-y-4 pt-1">
              {metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="stat-figure border-l-primary/55"
                >
                  <div className="stat-figure-value text-2xl sm:text-3xl text-foreground">
                    <CountUp value={metric.value} />
                  </div>
                  <div className="text-xs text-muted-foreground mt-1">
                    {metric.label}
                  </div>
                </div>
              ))}
            </div>

            {/* Primary Actions */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <SectionLink
                href="#projects"
                className="btn-primary group px-6 py-3 text-sm whitespace-nowrap"
              >
                <span>View Selected Work</span>
                <FaArrowRight className="w-3 h-3 shrink-0 group-hover:translate-x-1 transition-transform" />
              </SectionLink>

              <a
                href="/Resume/Ajay_Thorat.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary group px-6 py-3 text-sm bg-card/85 whitespace-nowrap hover:border-primary/70"
              >
                <FaDownload className="w-3.5 h-3.5 shrink-0" />
                <span>Download Resume</span>
              </a>

              <button
                type="button"
                onClick={() =>
                  window.dispatchEvent(new CustomEvent("observatory:open-assistant"))
                }
                className="btn-secondary px-5 py-3 text-sm border-secondary/50 text-secondary hover:border-primary hover:text-primary"
              >
                <span>Ask AI Assistant</span>
              </button>
            </div>

            <div className="hidden md:flex pt-2">
              <ScrollCue />
            </div>
          </div>

          {/* Right Framed 2D Editorial Portrait */}
          <div className="lg:col-span-5 order-1 lg:order-2 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-75 sm:max-w-87.5 lg:max-w-95">
              <div
                className="pointer-events-none absolute -bottom-3 -right-3 w-full h-full border border-primary/50 bg-card/85"
                aria-hidden="true"
              />
              <div className="relative w-full aspect-3/4 min-h-80 overflow-hidden border border-border bg-linear-to-b from-[#F1F5F9] to-[#E2E8F0] dark:from-[#1E293B] dark:to-[#0F172A]">
                <Image
                  src="/Images/Profile/ajay-hero.webp"
                  alt="Ajay Thorat — Software Engineer and Full-Stack Developer"
                  fill
                  className="object-cover object-top grayscale contrast-110"
                  fetchPriority="high"
                  quality={85}
                  sizes="(max-width: 640px) 300px, (max-width: 1024px) 350px, 380px"
                  loading="eager"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Quiet static engineering index rule */}
      <div className="border-y border-border bg-card/55 py-3.5">
        <div className="container-custom flex flex-wrap items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
          <span>Next.js 16 · React 19 · TypeScript · PostgreSQL · Prisma</span>
          <span className="text-secondary">
            Node.js · Express · Redis · BullMQ · AWS · GSAP
          </span>
        </div>
      </div>
    </section>
  );
}
