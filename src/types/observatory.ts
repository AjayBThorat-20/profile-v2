export type ObservatoryChapterId =
  | "signal"
  | "architecture"
  | "connections"
  | "intelligence"
  | "evidence"
  | "horizon";

export interface ObservatoryChapterMetadata {
  id: ObservatoryChapterId;
  index: string;
  anchorId: string;
  domId: string;
  title: string;
  codeName: string;
  subtitle: string;
  startProgress: number;
  endProgress: number;
}

export interface ChapterAnchor {
  id: ObservatoryChapterId;
  startY: number;
  endY: number;
  tStart: number;
  tEnd: number;
}

export interface MachineState {
  activation: number;
  exploded: number;
  network: number;
  explode: number;
  graph: number;
  exit: number;
  coreScale: number;
  shellSpread: number;
  shellOffset: number;
  ringSpread: number;
  ringSpeed: number;
  machineOpacity: number;
  networkOpacity: number;
  mechanicalVisibility: number;
  graphVisibility: number;
  ambientVisibility: number;
}

export type QualityTier = "high" | "balanced" | "mobile" | "fallback";

export type QualityPreference = "auto" | QualityTier;

export type LabelStrategy = "html-and-3d" | "html-first" | "html-list-first";

export interface QualityPreset {
  tier: QualityTier;
  label: string;
  description: string;
  dpr: [number, number];
  ringSegments: number;
  particleCount: number;
  shellPanelCount: number;
  conduitTubularSegments: number;
  enablePostprocessing: boolean;
  bloomIntensity: number;
  shadowsEnabled: boolean;
  reducedShadows: boolean;
  labelStrategy: LabelStrategy;
  shaderDetail: "high" | "medium" | "low";
}

export interface PanelPose {
  id: number;
  home: [number, number, number];
  target: [number, number, number];
  homeRotation: [number, number, number, number];
  targetRotation: [number, number, number, number];
  scale: [number, number, number];
  band: "polar" | "equatorial";
}

export type NodeKind = "project" | "service" | "technology";

export interface GraphNode {
  id: string;
  label: string;
  kind: NodeKind;
  position: [number, number, number];
  href?: string;
  summary: string;
  metricsLabel?: string;
  simulated?: boolean;
}

export interface GraphEdge {
  source: string;
  target: string;
  relation: string;
}

export interface ObservatoryGraph {
  nodes: GraphNode[];
  edges: GraphEdge[];
}

export interface DevCompassSampleNode {
  id: string;
  name: string;
  version: string;
  kind: "root" | "direct" | "transitive";
  riskLevel: "low" | "moderate" | "elevated";
  findingLabel: string;
  suggestedAction: string;
  codemodPreview: string;
  dependencies: string[];
  simulated: true;
}

export type WebGLStatus = "pending" | "ready" | "context-lost" | "unsupported";
