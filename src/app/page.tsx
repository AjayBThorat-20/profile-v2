// Server component: renders clean 2D editorial chapters and Schema.org JSON-LD
// immediately so search crawlers, AI agents, and visitors get full content on first paint.

import ArchitectureChapter from "@/Components/observatory/chapters/ArchitectureChapter";
import ConnectionsChapter from "@/Components/observatory/chapters/ConnectionsChapter";
import EvidenceChapter from "@/Components/observatory/chapters/EvidenceChapter";
import HorizonChapter from "@/Components/observatory/chapters/HorizonChapter";
import IntelligenceChapter from "@/Components/observatory/chapters/IntelligenceChapter";
import SignalChapter from "@/Components/observatory/chapters/SignalChapter";
import {
  DEFAULT_SITE_URL,
  getDevCompassSoftwareData,
  getProfilePageStructuredData,
  getProjectsListStructuredData,
  safeJsonLd,
} from "@/lib/seo/structured-data";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || DEFAULT_SITE_URL;
const pageTitle =
  "Ajay Thorat | Software Engineer & Full Stack Developer in Mumbai";

export default function Home() {
  const profilePageStructuredData = getProfilePageStructuredData(
    siteUrl,
    pageTitle
  );
  const projectsListStructuredData = getProjectsListStructuredData(siteUrl);
  const devCompassStructuredData = getDevCompassSoftwareData(siteUrl);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: safeJsonLd(profilePageStructuredData),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: safeJsonLd(projectsListStructuredData),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: safeJsonLd(devCompassStructuredData),
        }}
      />

      {/* Six contiguous editorial chapters */}
      <SignalChapter />
      <ArchitectureChapter />
      <ConnectionsChapter />
      <IntelligenceChapter />
      <EvidenceChapter />
      <HorizonChapter />
    </>
  );
}
