// Server component. It carried "use client" only so it could call
// useScrollReveal for its entrance animation; that is now driven by the
// `data-reveal` attribute and one shared observer (see UI/RevealObserver), so
// none of this markup needs to ship to the browser or hydrate.
import React from "react";
import { educationData } from "@/constants/about";
import { FaGraduationCap, FaUniversity } from "react-icons/fa";
import { HiAcademicCap } from "react-icons/hi";
import { getAccent } from "@/Components/UI/accentColor";
import IconTile from "@/Components/UI/IconTile";
import { TimelineRail, TimelineItem } from "@/Components/UI/Timeline";

export default function Education() {
  const parseCollege = (college: string) => {
    const parts = college.split("|").map(s => s.trim());
    return {
      institution: parts[0] || college,
      board: parts[1] || "",
      location: parts[2] || ""
    };
  };

  return (
    <div id="education" data-reveal className="container-custom py-10 md:py-14 scroll-mt-36">
      <div className="max-w-7xl mx-auto space-y-8">
        <div className="space-y-2 border-l-2 border-secondary/55 pl-4 py-1 max-w-2xl">
          <div className="eyebrow">
            <HiAcademicCap className="w-3.5 h-3.5 text-secondary" aria-hidden="true" />
            <span>Academic Foundation</span>
          </div>
          <h3 className="text-2xl md:text-3xl font-black text-foreground">
            Degrees &amp; Education
          </h3>
          <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
            Formal computer science training anchored at the University of Mumbai.
          </p>
        </div>

        <TimelineRail>
          {educationData.map((edu, index) => {
            const accent = getAccent(index);
            const collegeInfo = parseCollege(edu.college);

            return (
              <div key={edu.id}>
                <TimelineItem icon={FaGraduationCap} accent={accent} meta={edu.passingYear}>
                  <div className="entry-card p-5 md:p-6 space-y-3">
                    <h4 className="text-lg md:text-xl font-bold text-foreground leading-tight">
                      {edu.course}
                    </h4>

                    <div className="flex items-start gap-3 pt-1">
                      <IconTile icon={HiAcademicCap} accent={accent} size="sm" />
                      <div className="min-w-0">
                        <p className="font-semibold text-foreground text-sm md:text-base leading-tight">
                          {collegeInfo.institution}
                        </p>
                        {collegeInfo.board && (
                          <p className="text-sm text-muted-foreground mt-1">{collegeInfo.board}</p>
                        )}
                      </div>
                    </div>

                    {collegeInfo.location && (
                      <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-muted-foreground pt-1">
                        <FaUniversity className="w-3.5 h-3.5 shrink-0" />
                        <span>{collegeInfo.location}</span>
                      </div>
                    )}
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
