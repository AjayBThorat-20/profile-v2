// Server component: static copy plus SectionIntro, neither of which needs the client.
import React from "react";
import SectionIntro from "@/Components/UI/SectionIntro";
import { projectsData } from "@/constants/project";

export default function WelcomeToProject() {
  return (
    <div className="container-custom section">
      <div className="max-w-5xl mx-auto">
        <SectionIntro
          intro={
            <>
              {projectsData.length} projects, including{" "}
              <span className="font-bold text-foreground">DevCompass v7.0.0</span>, an open-source
              30-command supply-chain security CLI, 9-tool MCP server, GitHub Action, and
              Next.js 16 docs platform.
            </>
          }
          facts={[
            // Counted from projectsData. Was "4 Live projects", but the other
            // three link to GitHub repos, not live deployments, and the intro
            // read as four projects *plus* DevCompass when it is one of them.
            { value: String(projectsData.length), label: "Projects" },
            { value: "30", label: "DevCompass CLI commands" },
            { value: "9", label: "MCP tools & 5 ecosystems" },
            { value: "537", label: "Unit tests (88.45% cov.)" },
          ]}
        />
      </div>
    </div>
  );
}
