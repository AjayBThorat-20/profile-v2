"use client";

import React from "react";
import { siteSections, siteSectionIds } from "@/constants/sections";
import { useActiveSection } from "@/hooks/useActiveSection";
import { useAppSelector } from "@/store/hooks";

/**
 * Fixed left-margin chapter navigation rail on desktop viewports.
 * Tracks the active chapter via IntersectionObserver so keyboard, static,
 * and WebGL visitors share an identical chapter indicator.
 */
export default function ChapterRail() {
  const { activeId } = useActiveSection(siteSectionIds);
  const isMenuOpen = useAppSelector((state) => state.theme.isMenuOpen);

  return (
    <nav
      aria-label="Page chapters"
      inert={isMenuOpen}
      className={`fixed left-4 xl:left-6 top-1/2 -translate-y-1/2 z-50 hidden lg:flex flex-col gap-4 transition-opacity duration-300 ${
        isMenuOpen ? "opacity-0" : "opacity-100"
      }`}
    >
      {siteSections.map((section) => {
        const isActive = activeId === section.id;
        return (
          <a
            key={section.id}
            href={section.href}
            aria-current={isActive ? "location" : undefined}
            className="chapter-link group flex items-center gap-3 py-1"
          >
            <span
              className={`chapter-tick ${isActive ? "!bg-primary !w-10" : ""}`}
              aria-hidden="true"
            />
            <span
              className={`chapter-label font-mono text-[0.7rem] font-semibold uppercase tracking-[0.12em] ${
                isActive ? "text-primary" : "text-muted-foreground"
              }`}
            >
              {section.index} {section.chapterTitle}
            </span>
          </a>
        );
      })}
    </nav>
  );
}
