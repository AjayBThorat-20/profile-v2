"use client";

import React from "react";
import Link from "next/link";
import SectionLink from "@/Components/Links/SectionLink";
import { FaGithub, FaLinkedin, FaArrowUp } from "react-icons/fa";
import { IoMdMail } from "react-icons/io";
import { getAccent } from "@/Components/UI/accentColor";
import IconTile from "@/Components/UI/IconTile";
import { siteSections } from "@/constants/sections";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const socialLinks = [
    {
      name: "LinkedIn",
      href: "https://www.linkedin.com/in/ajaythorat-dev/",
      icon: FaLinkedin,
    },
    {
      name: "GitHub",
      href: "https://github.com/AjayBThorat-20",
      icon: FaGithub,
    },
    {
      name: "Email",
      href: "mailto:ajaythorat988@gmail.com",
      icon: IoMdMail,
    },
  ];

  return (
    <footer className="relative w-full border-t border-border bg-card/90 backdrop-blur-sm transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Left: Brand & Description */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <span className="font-mono text-sm font-bold border-2 border-primary/40 rounded-md px-2 py-0.5 text-foreground">
                <span className="text-primary">&lt;</span>AT<span className="text-primary">/&gt;</span>
              </span>
              <h2 className="text-xl font-black text-foreground">Ajay Thorat</h2>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">
              Software Engineer, Full-Stack Developer &amp; Open-Source Creator in Mumbai.
              Built with Next.js 16, TypeScript, Tailwind CSS, and GSAP.
            </p>
          </div>

          {/* Center: Quick Links */}
          <div className="space-y-4">
            <h3 className="eyebrow">Sections &amp; Routes</h3>
            <nav className="flex flex-col space-y-2" aria-label="Footer navigation">
              {siteSections.map((section) => (
                <SectionLink
                  key={section.id}
                  href={section.href}
                  className="link-underline text-sm text-muted-foreground hover:text-primary transition-colors duration-150 w-fit"
                >
                  {section.index} · {section.label}
                </SectionLink>
              ))}
              <SectionLink
                href="/#notes"
                className="link-underline text-sm text-muted-foreground hover:text-primary transition-colors duration-150 w-fit"
              >
                Engineering Notes
              </SectionLink>
              <Link
                href="/open-source/devcompass"
                className="link-underline text-sm text-muted-foreground hover:text-primary transition-colors duration-150 w-fit"
              >
                DevCompass Case Study
              </Link>
            </nav>
          </div>

          {/* Right: Connect */}
          <div className="space-y-4">
            <h3 className="eyebrow">Connect</h3>
            <div className="flex flex-wrap gap-3">
              {socialLinks.map((social, index) => (
                <Link
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  className="magnetic group"
                >
                  <IconTile icon={social.icon} accent={getAccent(index)} size="sm" />
                </Link>
              ))}
            </div>
            <div className="pt-3 space-y-1">
              <p className="text-xs text-muted-foreground">Direct email</p>
              <a
                href="mailto:ajaythorat988@gmail.com"
                className="link-underline text-sm font-semibold text-foreground hover:text-primary transition-colors"
              >
                ajaythorat988@gmail.com
              </a>
            </div>
          </div>
        </div>

        <div className="h-px bg-border mb-8" />

        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground text-center md:text-left">
            &copy; {new Date().getFullYear()} Ajay Bhimrao Thorat. All rights reserved.
          </p>

          <div className="flex items-center gap-6">
            <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
              Next.js · TypeScript · Tailwind CSS · GSAP
            </p>

            <button
              onClick={scrollToTop}
              className="magnetic group p-2 rounded-lg border border-border hover:border-primary/60 transition-colors duration-150"
              aria-label="Scroll to top"
            >
              <FaArrowUp className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors duration-200" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
