"use client";

import React, { useRef, useState } from "react";
import { currentlyWorkingOnData } from "@/constants/experience";
import { FaRocket, FaChevronDown, FaChevronUp, FaCode } from "react-icons/fa";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { getAccent } from "@/Components/UI/accentColor";
import IconTile from "@/Components/UI/IconTile";

export default function CurrentlyWorkingOn() {
  const [expandedId, setExpandedId] = useState<number | null>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const isRevealed = useScrollReveal(sectionRef);

  const toggleExpand = (id: number) => {
    setExpandedId(expandedId === id ? null : id);
  };

  if (currentlyWorkingOnData.length === 0) {
    return null;
  }

  return (
    <div id="currently-working-on" ref={sectionRef} className={`container-custom py-10 md:py-12 scroll-reveal scroll-mt-36 ${isRevealed ? "is-visible" : ""}`}>
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="space-y-2 border-l-2 border-foreground/45 pl-4 py-1 max-w-2xl">
          <div className="eyebrow">
            <FaRocket className="w-3.5 h-3.5 text-foreground" aria-hidden="true" />
            <span>Active Engineering Focus</span>
          </div>
          <h3 className="text-2xl md:text-3xl font-black text-foreground">
            Currently Working On
          </h3>
        </div>

        <div className="space-y-4">
          {currentlyWorkingOnData.map((activity, index) => {
            const accent = getAccent(index);
            const isExpanded = expandedId === activity.id;

            return (
              <div key={activity.id} className="entry-card p-6 md:p-7">
                <div className="flex items-start gap-4">
                  <IconTile icon={FaCode} accent={accent} size="md" />

                  <div className="flex-1 min-w-0">
                    <p className="text-base md:text-lg font-semibold text-foreground leading-relaxed mb-3">
                      {activity.description}
                    </p>

                    <button
                      type="button"
                      onClick={() => toggleExpand(activity.id)}
                      className="btn-secondary px-4 py-2 text-xs rounded-md"
                    >
                      <span>{isExpanded ? "Hide Architecture Details" : "Read Architecture Details"}</span>
                      {isExpanded ? (
                        <FaChevronUp className="w-3 h-3" />
                      ) : (
                        <FaChevronDown className="w-3 h-3" />
                      )}
                    </button>
                  </div>
                </div>

                {isExpanded && (
                  <div className="mt-5 pt-5 border-t border-border">
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {activity.hiddenDisc}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
