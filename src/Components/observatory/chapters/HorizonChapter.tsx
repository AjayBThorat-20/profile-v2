import React from "react";
import Contact from "@/Components/Contact/contact";
import CurrentlyWorkingOn from "@/Components/Experience/currentlyWorkingOn";

export default function HorizonChapter() {
  return (
    <section
      id="chapter-horizon"
      aria-labelledby="horizon-heading"
      className="observatory-porcelain relative border-t border-border pt-16 md:pt-24 pb-20"
    >
      <div className="container-custom pt-6 pb-4">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl space-y-4 border-l-2 border-foreground/40 pl-5 py-2">
            <div className="eyebrow text-muted-foreground">
              <span className="text-foreground">05</span>
              <span>Horizon · Active Focus &amp; Contact</span>
            </div>
            <h2
              id="horizon-heading"
              className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight text-foreground leading-[0.98]"
            >
              Systems built to endure beyond launch.
            </h2>
            <p className="text-base md:text-lg text-muted-foreground max-w-2xl leading-relaxed">
              Open to full-stack engineering roles, distributed-system
              architecture challenges, and direct technical collaboration.
            </p>
          </div>
        </div>
      </div>

      <CurrentlyWorkingOn />

      <div
        id="contact"
        data-interactive-surface="true"
        className="scroll-mt-24"
      >
        <Contact />
      </div>
    </section>
  );
}
