import type {
  MachineState,
  NodeKind,
  ObservatoryChapterId,
  QualityPreference,
  QualityTier,
  WebGLStatus,
} from "@/types/observatory";

export const clamp01 = (x: number): number => Math.max(0, Math.min(1, x));

export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

export function smoothPhase(p: number, start: number, end: number): number {
  if (start === end) return p >= end ? 1 : 0;
  const t = clamp01((p - start) / (end - start));
  return t * t * (3 - 2 * t);
}

export function damp(
  current: number,
  target: number,
  lambda: number,
  delta: number
): number {
  const safeDelta = Math.min(Math.max(delta, 0), 0.1);
  return lerp(current, target, 1 - Math.exp(-lambda * safeDelta));
}

/**
 * Deterministic Living Engineering Observatory state machine derived purely
 * from normalized scroll progress p in [0, 1] (Rev 02 Section 09).
 */
export function deriveState(p: number): MachineState {
  const progress = clamp01(p);
  const activation = smoothPhase(progress, 0.12, 0.35);
  const exploded = smoothPhase(progress, 0.4, 0.62);
  const network = smoothPhase(progress, 0.6, 0.82);
  const exit = smoothPhase(progress, 0.82, 1.0);

  const shellSpread = 2.4 * exploded;
  const ringSpeed = 0.1 + 0.8 * activation;
  const machineOpacity = 1 - network;
  const networkOpacity = network * (1 - exit);

  return {
    activation,
    exploded,
    network,
    explode: exploded,
    graph: network,
    exit,
    coreScale: 1 + 0.12 * activation,
    shellSpread,
    shellOffset: shellSpread,
    ringSpread: 1.4 * exploded,
    ringSpeed,
    machineOpacity,
    networkOpacity,
    mechanicalVisibility: machineOpacity,
    graphVisibility: networkOpacity,
    ambientVisibility: 1 - 0.4 * exit,
  };
}

export const machineState = deriveState;

/**
 * Shared mutable RefObject-compatible container updated directly by ScrollTrigger
 * without triggering React re-renders.
 */
export const observatoryProgressRef: { current: number } = { current: 0 };

export interface ObservatoryMutableState {
  progress: number;
  velocity: number;
  pointerX: number;
  pointerY: number;

  chapterIndex: number;
  chapterId: ObservatoryChapterId;
  selectedNodeId: string | null;
  hoveredNodeId: string | null;
  networkKindFilter: "all" | NodeKind;
  selectedLabPackageId: string;
  qualityPreference: QualityPreference;
  qualityTier: QualityTier;
  reducedGraphics: boolean;
  disable3DEffects: boolean;
  webglStatus: WebGLStatus;
  fpsEstimate: number;
}

const CHAPTER_BOUNDARIES: { id: ObservatoryChapterId; end: number }[] = [
  { id: "signal", end: 0.14 },
  { id: "architecture", end: 0.52 },
  { id: "connections", end: 0.68 },
  { id: "intelligence", end: 0.82 },
  { id: "evidence", end: 0.93 },
  { id: "horizon", end: 1.0 },
];

function resolveChapter(progress: number): {
  index: number;
  id: ObservatoryChapterId;
} {
  const p = clamp01(progress);
  for (let i = 0; i < CHAPTER_BOUNDARIES.length; i++) {
    if (p < CHAPTER_BOUNDARIES[i].end || i === CHAPTER_BOUNDARIES.length - 1) {
      return { index: i, id: CHAPTER_BOUNDARIES[i].id };
    }
  }
  return { index: 0, id: "signal" };
}

const state: ObservatoryMutableState = {
  progress: 0,
  velocity: 0,
  pointerX: 0,
  pointerY: 0,
  chapterIndex: 0,
  chapterId: "signal",
  selectedNodeId: "devcompass",
  hoveredNodeId: null,
  networkKindFilter: "all",
  selectedLabPackageId: "devcompass-cli",
  qualityPreference: "auto",
  qualityTier: "balanced",
  reducedGraphics: false,
  disable3DEffects: false,
  webglStatus: "pending",
  fpsEstimate: 60,
};

const listeners = new Set<() => void>();

function notify() {
  for (const listener of listeners) {
    listener();
  }
}

export const observatoryStore = {
  getState(): Readonly<ObservatoryMutableState> {
    return state;
  },

  setScrollProgress(nextProgress: number, velocity = 0) {
    const clamped = clamp01(nextProgress);
    state.progress = clamped;
    state.velocity = velocity;
    observatoryProgressRef.current = clamped;

    const next = resolveChapter(clamped);
    if (next.index !== state.chapterIndex || next.id !== state.chapterId) {
      state.chapterIndex = next.index;
      state.chapterId = next.id;
      notify();
    }
  },

  setPointer(x: number, y: number) {
    state.pointerX = Math.max(-1, Math.min(1, x));
    state.pointerY = Math.max(-1, Math.min(1, y));
  },

  setSelectedNodeId(id: string | null) {
    if (state.selectedNodeId === id) return;
    state.selectedNodeId = id;
    notify();
  },

  setHoveredNodeId(id: string | null) {
    if (state.hoveredNodeId === id) return;
    state.hoveredNodeId = id;
    notify();
  },

  setNetworkKindFilter(filter: "all" | NodeKind) {
    if (state.networkKindFilter === filter) return;
    state.networkKindFilter = filter;
    notify();
  },

  setSelectedLabPackageId(id: string) {
    if (state.selectedLabPackageId === id) return;
    state.selectedLabPackageId = id;
    notify();
  },

  setQualityPreference(pref: QualityPreference) {
    state.qualityPreference = pref;
    if (pref === "fallback") {
      state.disable3DEffects = true;
      state.qualityTier = "fallback";
    } else if (pref !== "auto") {
      state.disable3DEffects = false;
      state.qualityTier = pref;
      state.reducedGraphics = pref === "mobile";
    } else {
      state.disable3DEffects = false;
    }
    notify();
  },

  setQualityTier(tier: QualityTier) {
    if (state.qualityTier === tier) return;
    state.qualityTier = tier;
    notify();
  },

  setReducedGraphics(reduced: boolean) {
    state.reducedGraphics = reduced;
    if (reduced && state.qualityTier === "high") {
      state.qualityTier = "balanced";
    }
    notify();
  },

  setDisable3DEffects(disabled: boolean) {
    state.disable3DEffects = disabled;
    if (disabled) {
      state.qualityPreference = "fallback";
      state.qualityTier = "fallback";
    } else if (state.qualityPreference === "fallback") {
      state.qualityPreference = "auto";
    }
    notify();
  },

  setWebGLStatus(status: WebGLStatus) {
    if (state.webglStatus === status) return;
    state.webglStatus = status;
    notify();
  },

  setFpsEstimate(fps: number) {
    const rounded = Math.round(fps);
    if (Math.abs(state.fpsEstimate - rounded) < 2) return;
    state.fpsEstimate = rounded;
    notify();
  },

  subscribe(listener: () => void) {
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  },
};
