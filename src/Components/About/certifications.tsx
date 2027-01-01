"use client";

import Image from "next/image";
import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { IoClose } from "react-icons/io5";
import { FaAward, FaExternalLinkAlt, FaCheckCircle, FaCertificate } from "react-icons/fa";
import { HiOutlineAcademicCap } from "react-icons/hi";
import { certificationsData } from "@/constants/about";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { getAccent } from "@/Components/UI/accentColor";
import IconTile from "@/Components/UI/IconTile";
import Badge from "@/Components/UI/Badge";

export default function Certifications() {
  const [selectedImage, setSelectedImage] = useState<{ image: string; title: string } | null>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const isRevealed = useScrollReveal(sectionRef);

  useEffect(() => {
    if (selectedImage) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [selectedImage]);

  // A tall certificate image can exceed the viewport height - without an
  // Escape fallback, the only way to close was clicking the button
  // inside the card, which scrolls off-screen along with the rest of
  // the card in that case.
  useEffect(() => {
    if (!selectedImage) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedImage(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedImage]);

  return (
    <div id="certifications" ref={sectionRef} className={`container-custom py-10 md:py-14 scroll-reveal scroll-mt-36 ${isRevealed ? "is-visible" : ""}`}>
      <div className="max-w-7xl mx-auto space-y-8">
        <div className="space-y-2 border-l-2 border-secondary/55 pl-4 py-1 max-w-2xl">
          <div className="eyebrow">
            <FaCheckCircle className="w-3.5 h-3.5 text-secondary" aria-hidden="true" />
            <span>Verified Credentials</span>
          </div>
          <h3 className="text-2xl md:text-3xl font-black text-foreground">
            Certifications
          </h3>
          <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
            Issued credentials validating data analytics, big data systems, and API engineering workflows.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {certificationsData.map((cert, index) => {
            const accent = getAccent(index);

            return (
              <div
                key={cert.id}
                className="entry-card group p-5 flex flex-col gap-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <IconTile icon={HiOutlineAcademicCap} accent={accent} size="md" />
                  <Badge tone="success" icon={FaCheckCircle}>Verified</Badge>
                </div>

                <h4 className="text-lg font-bold text-foreground leading-tight min-h-12 line-clamp-2">
                  {cert.title}
                </h4>

                <div className="space-y-1.5 text-sm">
                  <div className="flex items-center gap-2 font-semibold text-foreground">
                    <FaAward className="w-3.5 h-3.5 text-primary shrink-0" />
                    <span>{cert.organization}</span>
                  </div>
                  <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                    Issued in {cert.year}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedImage({ image: cert.image, title: cert.title })}
                  className="btn-secondary mt-auto w-full py-2.5 text-xs rounded-md"
                >
                  <FaCertificate className="w-3.5 h-3.5" />
                  <span>View Certificate</span>
                  <FaExternalLinkAlt className="w-3 h-3" />
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Full-screen Modal, rendered via portal straight to <body> - this
          section (id="certifications") carries `.scroll-reveal`, which
          sets `transform: translateY(...)` during its reveal. ANY
          non-none transform on an ancestor makes that ancestor the
          containing block for `position: fixed` descendants, so a modal
          nested in the normal tree here would be "fixed" relative to
          this scrolled, content-sized section box instead of the real
          browser viewport - which is exactly why it used to drift up or
          down and become unreachable rather than covering the screen.
          Portaling to document.body sidesteps that ancestor entirely. */}
      {selectedImage && createPortal(
        <div
          className="fixed inset-0 z-80 overflow-y-auto bg-black/90 backdrop-blur-lg animate-fadeIn"
          onClick={() => setSelectedImage(null)}
        >
          <button
            onClick={() => setSelectedImage(null)}
            className="fixed top-4 right-4 md:top-6 md:right-6 z-90 p-3 bg-destructive hover:bg-destructive/90 text-destructive-foreground rounded-full shadow-xl transition-colors duration-150 active:scale-95"
            aria-label="Close"
          >
            <IoClose className="w-6 h-6" />
          </button>

          <div className="min-h-full flex items-center justify-center p-4 py-20">
            <div
              className="relative w-full max-w-6xl bg-card rounded-lg shadow-2xl overflow-hidden border border-border animate-fadeInScale"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative w-full p-8" style={{ maxHeight: "85vh" }}>
                <div className="relative rounded-lg overflow-hidden shadow-2xl bg-muted">
                  <Image
                    src={selectedImage.image}
                    alt={`${selectedImage.title} certificate - Ajay Thorat`}
                    width={1200}
                    height={800}
                    className="w-full h-auto object-contain"
                    sizes="90vw"
                    loading="eager"
                  />
                </div>
              </div>

              <div className="border-t border-border p-5 text-center">
                <div className="flex items-center justify-center gap-2">
                  <FaCheckCircle className="w-4 h-4 text-primary" />
                  <p className="text-sm text-muted-foreground">
                    Click outside or press Escape to exit
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>,
        document.body
      )}
    </div>
  );
}