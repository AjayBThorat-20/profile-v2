"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import SectionLink from "@/Components/Links/SectionLink";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { IoMdMail } from "react-icons/io";
import { useAppSelector, useAppDispatch } from "@/store/hooks";
import { closeMenu } from "@/store/slices/themeSlice";
import { siteSections, siteSectionIds } from "@/constants/sections";
import { useActiveSection } from "@/hooks/useActiveSection";
import { getAccent } from "@/Components/UI/accentColor";
import IconTile from "@/Components/UI/IconTile";

export default function MenuOverlay() {
  const dispatch = useAppDispatch();
  const isMenuOpen = useAppSelector((state) => state.theme.isMenuOpen);
  const { activeId } = useActiveSection(siteSectionIds);

  const handleClose = () => dispatch(closeMenu());

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isMenuOpen]);

  useEffect(() => {
    if (!isMenuOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isMenuOpen]);

  const socialLinks = [
    { name: "LinkedIn", href: "https://www.linkedin.com/in/ajaythorat-dev/", icon: FaLinkedin },
    { name: "GitHub", href: "https://github.com/AjayBThorat-20", icon: FaGithub },
    { name: "Email", href: "mailto:ajaythorat988@gmail.com", icon: IoMdMail },
  ];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Site navigation"
      inert={!isMenuOpen}
      className={`fixed inset-0 z-60 bg-background/95 backdrop-blur-md flex flex-col transition-[opacity,visibility] duration-300 ease-out ${
        isMenuOpen
          ? "opacity-100 visible pointer-events-auto"
          : "opacity-0 invisible pointer-events-none"
      }`}
    >
      <nav className="stage flex-1 flex flex-col justify-center px-8 md:px-16 lg:px-24 pt-24 md:pt-28">
        {siteSections.map((section, index) => {
          const isActive = isMenuOpen && activeId === section.id;
          return (
            <a
              key={section.id}
              href={section.href}
              onClick={handleClose}
              className={`menu-line-3d group flex items-baseline gap-4 md:gap-6 py-2 md:py-3 border-b border-border/60 last:border-b-0 transition-colors duration-200 ${
                isActive ? "text-primary" : "text-foreground hover:text-primary"
              }`}
              style={{
                transitionProperty: "opacity, transform, color",
                transitionDelay: isMenuOpen ? `${index * 50}ms` : "0ms",
                opacity: isMenuOpen ? 1 : 0,
                transform: isMenuOpen ? "translateY(0)" : "translateY(12px)",
              }}
            >
              <span
                className={`font-mono text-sm md:text-base transition-colors duration-200 ${
                  isActive ? "text-primary" : "text-muted-foreground group-hover:text-primary"
                }`}
              >
                {section.index}
              </span>
              <span className="font-display text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tight">
                {section.label}
              </span>
              <span className="hidden lg:inline-block ml-auto font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
                {section.chapterTitle}
              </span>
            </a>
          );
        })}
      </nav>

      <div className="border-t border-border px-8 md:px-16 lg:px-24 py-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div className="flex items-center gap-3">
          {socialLinks.map((social, index) => (
            <Link
              key={social.name}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={social.name}
              className="magnetic group"
              onClick={handleClose}
            >
              <IconTile icon={social.icon} accent={getAccent(index)} size="sm" />
            </Link>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
          <SectionLink
            href="/#notes"
            onClick={handleClose}
            className="link-underline font-mono text-xs uppercase tracking-wider text-foreground hover:text-primary"
          >
            Engineering Notes
          </SectionLink>
          <Link
            href="/open-source/devcompass"
            onClick={handleClose}
            className="link-underline font-mono text-xs uppercase tracking-wider text-foreground hover:text-primary"
          >
            DevCompass Case Study
          </Link>
          <span>&copy; {new Date().getFullYear()} Ajay Bhimrao Thorat</span>
        </div>
      </div>
    </div>
  );
}
