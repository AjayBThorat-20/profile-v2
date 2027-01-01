// Server component. It carried "use client" only so it could call
// useScrollReveal for its entrance animation; that is now driven by the
// `data-reveal` attribute and one shared observer (see UI/RevealObserver), so
// none of this markup needs to ship to the browser or hydrate.
import React from "react";
import { coCurricularActivitiesData } from "@/constants/about";
import { FaFire, FaHandsHelping, FaLaptopCode, FaRocket } from "react-icons/fa";
import { IconType } from "react-icons";
import { getAccent } from "@/Components/UI/accentColor";
import IconTile from "@/Components/UI/IconTile";

const ACTIVITY_ICONS: Record<string, IconType> = {
  "Ignite and Concat": FaFire,
  "ISR and DLLE (Social Activity)": FaHandsHelping,
  "SkillFull Netizen": FaLaptopCode,
  "16-Day Internship Sprints": FaRocket,
};

export default function CoCurricularActivities() {
  return (
    <div id="activities" data-reveal className="container-custom py-10 md:py-14 scroll-mt-36">
      <div className="max-w-7xl mx-auto space-y-8">
        <div className="space-y-2 border-l-2 border-primary/55 pl-4 py-1 max-w-2xl">
          <div className="eyebrow">
            <FaRocket className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
            <span>Leadership &amp; Community</span>
          </div>
          <h3 className="text-2xl md:text-3xl font-black text-foreground">
            Beyond Academics
          </h3>
          <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
            Programs and sprint initiatives strengthening collaboration and civic responsibility.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {coCurricularActivitiesData.map((activity, index) => {
            const ActivityIcon = ACTIVITY_ICONS[activity.Name] || FaRocket;
            const accent = getAccent(index);

            return (
              <div key={activity.id} className="entry-card group p-5 flex flex-col gap-3">
                <IconTile icon={ActivityIcon} accent={accent} size="md" />
                <h4 className="text-lg font-bold text-foreground leading-tight">
                  {activity.Name}
                </h4>
                <p className="text-muted-foreground text-sm leading-relaxed grow">
                  {activity.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
