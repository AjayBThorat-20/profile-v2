"use client";

import React, { useEffect } from "react";
import { usePathname } from "next/navigation";
import { useActiveSection } from "@/hooks/useActiveSection";
import { siteSectionIds } from "@/constants/sections";
import { useAppSelector, useAppDispatch } from "@/store/hooks";
import { toggleMenu, setScrolled } from "@/store/slices/themeSlice";
import ThemeToggleButton from "../Buttons/ThemeToggleButton";
import SectionLink from "@/Components/Links/SectionLink";
import MenuOverlay from "./MenuOverlay";

function FlagIcon({ size = 20 }: { size?: number }) {
  const spokes = Array.from({ length: 24 }, (_, i) => i * 15);
  return (
    <svg
      role="img"
      aria-label="Flag of India"
      width={size * 1.5}
      height={size}
      viewBox="0 0 90 60"
      className="rounded-xs shrink-0 border border-border/50"
      style={{ display: "block" }}
    >
      <rect width="90" height="20" fill="#FF9933" />
      <rect y="20" width="90" height="20" fill="#FFFFFF" />
      <rect y="40" width="90" height="20" fill="#138808" />
      <g transform="translate(45 30)" fill="none" stroke="#000080">
        <circle r="7.5" strokeWidth="0.7" />
        <circle r="1.4" fill="#000080" stroke="none" />
        {spokes.map((deg) => (
          <line
            key={deg}
            x1="0"
            y1="0"
            x2="0"
            y2="-7.5"
            strokeWidth="0.5"
            transform={`rotate(${deg})`}
          />
        ))}
      </g>
    </svg>
  );
}

const PERSISTENT_QUICK_LINKS = [
  { label: "About", href: "/#about", matchIds: ["about"] },
  { label: "Work", href: "/#projects", matchIds: ["projects", "intelligence", "connections"] },
  { label: "Notes", href: "/#notes", matchIds: [] as string[] },
  { label: "Contact", href: "/#contact", matchIds: ["contact"] },
] as const;

export default function Navbar() {
  const dispatch = useAppDispatch();
  const pathname = usePathname();
  const { isMenuOpen, scrolled } = useAppSelector((state) => state.theme);
  const { activeId } = useActiveSection(siteSectionIds);

  const handleToggleMenu = () => {
    dispatch(toggleMenu());
  };

  useEffect(() => {
    let last: boolean | null = null;
    const onScroll = () => {
      const next = window.scrollY > 20;
      if (next !== last) {
        last = next;
        dispatch(setScrolled(next));
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [dispatch]);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-70 transition-colors duration-200 ${
          scrolled || isMenuOpen
            ? "bg-background/92 border-b border-border/80"
            : "bg-transparent"
        }`}
      >
        <div className="container-custom h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <SectionLink
              href="/#home"
              onClick={() => isMenuOpen && dispatch(toggleMenu())}
              className="inline-flex items-center min-h-10 font-mono text-base md:text-lg font-bold tracking-tight text-foreground hover:text-primary transition-colors"
            >
              <span className="text-primary">&lt;</span>AT
              <span className="text-primary">/&gt;</span>
            </SectionLink>
            <FlagIcon size={18} />
          </div>

          <div className="flex items-center gap-4 md:gap-6">
            {!isMenuOpen && (
              <nav
                aria-label="Primary navigation"
                className="hidden md:flex items-center gap-5"
              >
                {PERSISTENT_QUICK_LINKS.map((item) => {
                  const isActive =
                    pathname === "/" &&
                    (item.matchIds as readonly string[]).includes(activeId);
                  return (
                    <SectionLink
                      key={item.href}
                      href={item.href}
                      className={`relative py-1 font-mono text-[11px] uppercase tracking-[0.18em] transition-colors inline-flex items-center gap-1.5 ${
                        isActive
                          ? "text-primary font-semibold"
                          : "text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {isActive && (
                        <span
                          className="h-1.5 w-1.5 rounded-full bg-primary"
                          aria-hidden="true"
                        />
                      )}
                      <span>{item.label}</span>
                      {isActive && (
                        <span
                          className="absolute bottom-0 left-0 right-0 h-px bg-primary"
                          aria-hidden="true"
                        />
                      )}
                    </SectionLink>
                  );
                })}
              </nav>
            )}

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  window.dispatchEvent(new CustomEvent("observatory:open-assistant"))
                }
                aria-label="Open Portfolio AI Assistant (Alt+K)"
                className="inline-flex items-center gap-1.5 min-h-10 px-2.5 sm:px-3 border border-primary/40 bg-primary/10 hover:border-primary hover:bg-primary/15 text-foreground transition-colors"
              >
                <span
                  className="h-1.5 w-1.5 rounded-full bg-primary"
                  aria-hidden="true"
                />
                <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.15em] font-semibold text-primary">
                  Ask AI
                </span>
              </button>
              <ThemeToggleButton />
              <button
                onClick={handleToggleMenu}
                className="flex items-center justify-center gap-2 min-h-10 px-3 border border-border hover:border-primary/70 text-foreground transition-colors"
                aria-label={isMenuOpen ? "Close menu" : "Open menu"}
                aria-expanded={isMenuOpen}
              >
                <span className="hidden sm:inline font-mono text-[11px] uppercase tracking-[0.16em]">
                  {isMenuOpen ? "Close" : "Menu"}
                </span>
                <div className="w-4 h-3 flex flex-col justify-between">
                  <span
                    className={`w-full h-0.5 bg-foreground transition-all duration-200 ${
                      isMenuOpen ? "rotate-45 translate-y-1.25" : ""
                    }`}
                  />
                  <span
                    className={`w-full h-0.5 bg-foreground transition-all duration-200 ${
                      isMenuOpen ? "opacity-0" : ""
                    }`}
                  />
                  <span
                    className={`w-full h-0.5 bg-foreground transition-all duration-200 ${
                      isMenuOpen ? "-rotate-45 -translate-y-1.25" : ""
                    }`}
                  />
                </div>
              </button>
            </div>
          </div>
        </div>
      </header>

      <MenuOverlay />
    </>
  );
}
