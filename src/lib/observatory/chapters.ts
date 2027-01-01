import type {
  ChapterAnchor,
  ObservatoryChapterMetadata,
} from "@/types/observatory";
import { clamp01, lerp, smoothPhase } from "./timeline";

export const OBSERVATORY_CHAPTERS: readonly ObservatoryChapterMetadata[] = [
  {
    id: "signal",
    index: "00",
    anchorId: "home",
    domId: "chapter-signal",
    title: "Signal",
    codeName: "00 // SIGNAL",
    subtitle: "Core assembly and primary engineering identity",
    startProgress: 0.0,
    endProgress: 0.14,
  },
  {
    id: "architecture",
    index: "01",
    anchorId: "about",
    domId: "chapter-architecture",
    title: "Architecture",
    codeName: "01 // ARCHITECTURE",
    subtitle: "Exploded shell, system layers, and verified roles",
    startProgress: 0.14,
    endProgress: 0.52,
  },
  {
    id: "connections",
    index: "02",
    anchorId: "connections",
    domId: "chapter-connections",
    title: "Connections",
    codeName: "02 // CONNECTIONS",
    subtitle: "Spatial dependency topology and seven-layer depth",
    startProgress: 0.52,
    endProgress: 0.68,
  },
  {
    id: "intelligence",
    index: "03",
    anchorId: "intelligence",
    domId: "chapter-intelligence",
    title: "Intelligence",
    codeName: "03 // INTELLIGENCE",
    subtitle: "Interactive DevCompass dependency lab and path audit",
    startProgress: 0.68,
    endProgress: 0.82,
  },
  {
    id: "evidence",
    index: "04",
    anchorId: "projects",
    domId: "chapter-evidence",
    title: "Evidence",
    codeName: "04 // EVIDENCE",
    subtitle: "Production case studies, captures, and engineering notes",
    startProgress: 0.82,
    endProgress: 0.93,
  },
  {
    id: "horizon",
    index: "05",
    anchorId: "contact",
    domId: "chapter-horizon",
    title: "Horizon",
    codeName: "05 // HORIZON",
    subtitle: "Active focus and direct communication",
    startProgress: 0.93,
    endProgress: 1.0,
  },
] as const;

export function getChapterForProgress(progress: number): {
  index: number;
  chapter: ObservatoryChapterMetadata;
} {
  const p = clamp01(progress);
  for (let i = 0; i < OBSERVATORY_CHAPTERS.length; i++) {
    if (
      p < OBSERVATORY_CHAPTERS[i].endProgress ||
      i === OBSERVATORY_CHAPTERS.length - 1
    ) {
      return { index: i, chapter: OBSERVATORY_CHAPTERS[i] };
    }
  }
  return { index: 0, chapter: OBSERVATORY_CHAPTERS[0] };
}

/**
 * Maps vertical scroll position across measured DOM chapter anchors onto
 * deterministic normalized progress [0, 1] so chapter boundaries remain
 * reversible and accurate across mobile, tablet, and desktop layouts.
 */
export function mapScrollToProgress(
  scrollY: number,
  anchors: ChapterAnchor[]
): number {
  if (anchors.length === 0) return 0;

  if (scrollY <= anchors[0].startY) return anchors[0].tStart;

  const last = anchors[anchors.length - 1];
  if (scrollY >= last.endY) return last.tEnd;

  for (const anchor of anchors) {
    if (scrollY >= anchor.startY && scrollY <= anchor.endY) {
      const span = Math.max(1, anchor.endY - anchor.startY);
      const localT = clamp01((scrollY - anchor.startY) / span);
      return lerp(anchor.tStart, anchor.tEnd, localT);
    }
  }

  return last.tEnd;
}

/**
 * Evaluates controlled FOV shifts without abrupt distortion.
 */
export function evaluateCameraFov(progress: number, isMobile: boolean): number {
  const p = clamp01(progress);
  const baseFov = isMobile ? 50 : 42;
  const explodeLift =
    smoothPhase(p, 0.38, 0.58) * (1 - smoothPhase(p, 0.72, 0.9)) * 2.5;
  const horizonCalm = smoothPhase(p, 0.86, 1.0) * -1.5;
  return baseFov + explodeLift + horizonCalm;
}
