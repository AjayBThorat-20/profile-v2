import {
  getChapterForProgress,
  mapScrollToProgress,
  OBSERVATORY_CHAPTERS,
} from "@/lib/observatory/chapters";
import {
  DEVCOMPASS_DEMO_GRAPH,
  generateObservatoryGraph,
} from "@/lib/observatory/graph";
import { OBSERVATORY_PALETTE } from "@/lib/observatory/palette";
import {
  clamp01,
  deriveState,
  machineState,
  smoothPhase,
} from "@/lib/observatory/timeline";
import {
  getAllWorkCaseStudies,
  getWorkCaseStudyBySlug,
} from "@/lib/work";

describe("portfolio chapter timeline and math", () => {
  it("clamp01 and smoothPhase return smooth bounded transitions", () => {
    expect(clamp01(-0.3)).toBe(0);
    expect(clamp01(1.4)).toBe(1);
    expect(smoothPhase(0.05, 0.1, 0.34)).toBe(0);
    expect(smoothPhase(0.22, 0.1, 0.34)).toBeCloseTo(0.5, 5);
    expect(smoothPhase(0.5, 0.1, 0.34)).toBe(1);
  });

  it("deriveState and machineState compute deterministic normalized state across [0, 1]", () => {
    const start = deriveState(0);
    expect(start.activation).toBe(0);
    expect(start.exploded).toBe(0);
    expect(start.network).toBe(0);
    expect(start.exit).toBe(0);

    const intelligence = deriveState(0.76);
    expect(intelligence.network).toBeGreaterThan(0.75);

    const horizon = deriveState(1);
    expect(horizon.exit).toBe(1);

    expect(deriveState(0.45)).toEqual(machineState(0.45));
  });

  it("work case study registry exposes valid slugs without Syncline", () => {
    const studies = getAllWorkCaseStudies();
    expect(studies.length).toBeGreaterThanOrEqual(4);
    expect(getWorkCaseStudyBySlug("devcompass")?.project.title).toBe("DevCompass");
    expect(getWorkCaseStudyBySlug("crime-predict")?.project.title).toBe("Crime Predict");
    expect(JSON.stringify(studies).toLowerCase()).not.toContain("syncline");
  });
});

describe("project topology graph and design palette", () => {
  it("generateObservatoryGraph models real typed entities without Syncline", () => {
    const graph = generateObservatoryGraph();
    const kinds = new Set(graph.nodes.map((n) => n.kind));
    expect(kinds).toEqual(new Set(["project", "service", "technology"]));
    expect(graph.nodes.some((n) => n.id === "devcompass")).toBe(true);
    expect(graph.edges.length).toBeGreaterThan(15);

    const nodeIds = new Set(graph.nodes.map((n) => n.id));
    for (const edge of graph.edges) {
      expect(nodeIds.has(edge.source)).toBe(true);
      expect(nodeIds.has(edge.target)).toBe(true);
    }

    const serialized = JSON.stringify(graph).toLowerCase();
    expect(serialized).not.toContain("syncline");
  });

  it("DEVCOMPASS_DEMO_GRAPH marks every sample finding as simulated", () => {
    expect(DEVCOMPASS_DEMO_GRAPH.length).toBeGreaterThanOrEqual(4);
    for (const item of DEVCOMPASS_DEMO_GRAPH) {
      expect(item.simulated).toBe(true);
    }
  });

  it("exports canonical Ivory & Deep Slate + Cobalt Blue palette tokens", () => {
    expect(OBSERVATORY_PALETTE.midnightSlate).toBe("#0B1120");
    expect(OBSERVATORY_PALETTE.slateInk).toBe("#0F172A");
    expect(OBSERVATORY_PALETTE.cobaltBlue).toBe("#2563EB");
    expect(OBSERVATORY_PALETTE.skyBlue).toBe("#38BDF8");
    expect(OBSERVATORY_PALETTE.emeraldSignal).toBe("#059669");
    expect(OBSERVATORY_PALETTE.ivoryPaper).toBe("#F8FAFC");
  });
});

describe("chapters and scroll mapping", () => {
  it("defines 6 contiguous chapters from 00 Signal to 05 Horizon", () => {
    expect(OBSERVATORY_CHAPTERS).toHaveLength(6);
    expect(OBSERVATORY_CHAPTERS[0].startProgress).toBe(0);
    expect(OBSERVATORY_CHAPTERS[5].endProgress).toBe(1);
    expect(getChapterForProgress(0.05).chapter.id).toBe("signal");
    expect(getChapterForProgress(0.25).chapter.id).toBe("architecture");
    expect(getChapterForProgress(0.58).chapter.id).toBe("connections");
    expect(getChapterForProgress(0.75).chapter.id).toBe("intelligence");
    expect(getChapterForProgress(0.86).chapter.id).toBe("evidence");
    expect(getChapterForProgress(0.98).chapter.id).toBe("horizon");
  });

  it("maps DOM anchor coordinates deterministically", () => {
    const anchors = OBSERVATORY_CHAPTERS.map((ch, idx) => ({
      id: ch.id,
      startY: idx * 1000,
      endY: (idx + 1) * 1000,
      tStart: ch.startProgress,
      tEnd: ch.endProgress,
    }));

    expect(mapScrollToProgress(0, anchors)).toBe(0);
    expect(mapScrollToProgress(6000, anchors)).toBe(1);
    expect(mapScrollToProgress(1500, anchors)).toBeCloseTo(0.33, 4);
  });
});
