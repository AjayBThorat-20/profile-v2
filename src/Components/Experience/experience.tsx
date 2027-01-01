// Server component. It carried "use client" only so it could call
// useScrollReveal for its entrance animation; that is now driven by the
// `data-reveal` attribute and one shared observer (see UI/RevealObserver), so
// none of this markup needs to ship to the browser or hydrate.
import React, { ViewTransition } from "react";
import Link from "next/link";
import Image from "next/image";
import { experienceData } from "@/constants/experience";
import { FaBriefcase, FaMapMarkerAlt, FaArrowRight, FaCheckCircle, FaExternalLinkAlt } from "react-icons/fa";
import { HiBuildingOffice2 } from "react-icons/hi2";
import { getAccent } from "@/Components/UI/accentColor";
import { TimelineRail, TimelineItem } from "@/Components/UI/Timeline";
import Badge from "@/Components/UI/Badge";

export default function Experience() {

  // Helper to check if it's current position
  const isCurrent = (duration: string) => {
    return duration.toLowerCase().includes("present");
  };

  // Helper to extract location from company name or default
  const getLocation = (name: string) => {
    if (name.includes("Mumbai Biocluster") || name.includes("ShypBUDDY")) return "Mumbai, India";
    if (name.includes("Renewalytics")) return "New Delhi, India";
    return "India";
  };

  return (
    <div id="experience-journey" data-reveal className="container-custom section scroll-mt-36">
      <div className="max-w-4xl space-y-8">
        {/* Header */}
        <div className="space-y-2 border-l-2 border-primary/55 pl-4 py-1">
          <div className="eyebrow">
            <FaBriefcase className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
            <span>Experience Timeline</span>
          </div>
          <h3 className="text-2xl md:text-3xl font-black text-foreground">
            Production Roles &amp; Ownership
          </h3>
          <p className="text-sm md:text-base text-muted-foreground max-w-2xl leading-relaxed">
            Building expertise through hands-on engineering across biotech marketplaces, renewable energy telemetry, and logistics platforms.
          </p>
        </div>

        {/* Experience Timeline */}
        <TimelineRail>
          {experienceData.map((exp, index) => {
            const accent = getAccent(index);
            const current = isCurrent(exp.duration);
            const location = getLocation(exp.name);
            const logo = exp.details[0]?.picture;

            return (
              <div key={exp.id}>
                <TimelineItem icon={HiBuildingOffice2} accent={accent} meta={exp.duration}>
                  <div className="entry-card p-5 md:p-6">
                    <div className="flex items-start justify-between gap-4 mb-3">
                      <ViewTransition name={`exp-${exp.id}`} share="morph" default="none">
                        <div className="min-w-0">
                          <div className="flex items-center gap-2 mb-1.5">
                            {current && <Badge tone="success" dot>Current</Badge>}
                          </div>
                          <h4 className="text-lg md:text-xl font-bold text-foreground leading-tight mb-1">
                            {exp.title}
                          </h4>
                          <p className={`font-semibold ${accent.text}`}>{exp.name}</p>
                        </div>
                      </ViewTransition>

                      {logo && (
                        <div className="relative h-12 w-24 shrink-0 overflow-hidden rounded-sm border border-border bg-white p-1.5">
                          <Image
                            src={logo}
                            alt={`${exp.shortName} logo`}
                            fill
                            sizes="96px"
                            className="object-contain p-1"
                          />
                        </div>
                      )}
                    </div>

                    {/* Details */}
                    <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
                      <FaMapMarkerAlt className="w-3.5 h-3.5 shrink-0" />
                      {location}
                    </div>

                    {/* Tech Stack */}
                    <div className="mb-5">
                      <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground mb-2.5 flex items-center gap-1.5">
                        <FaCheckCircle className="w-3.5 h-3.5 text-primary" />
                        <span>Core Stack</span>
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {exp.techStack.split(", ").slice(0, 6).map((tech) => (
                          <span
                            key={tech}
                            className="border border-border bg-background/60 px-2.5 py-1 font-mono text-[11px] uppercase tracking-wide text-muted-foreground"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex flex-col sm:flex-row gap-3">
                      <Link
                        href={`/experience/details/${exp.id}`}
                        transitionTypes={["nav-forward"]}
                        className="btn-primary group/btn flex-1 px-5 py-2.5 text-sm rounded-md"
                      >
                        <span>View Details</span>
                        <FaArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform duration-200" />
                      </Link>

                      <a
                        href={exp.companyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-secondary group/link px-5 py-2.5 text-sm rounded-md"
                      >
                        <span>Visit Company</span>
                        <FaExternalLinkAlt className="w-3 h-3 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform duration-200" />
                      </a>
                    </div>
                  </div>
                </TimelineItem>
              </div>
            );
          })}
        </TimelineRail>
      </div>
    </div>
  );
}
