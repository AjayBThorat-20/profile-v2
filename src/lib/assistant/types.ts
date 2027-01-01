export type AssistantOrbState =
  | "idle"
  | "listening"
  | "searching"
  | "solving"
  | "composing"
  | "shaping";

export type AssistantIntentId =
  | "greeting"
  | "summary"
  | "capabilities"
  | "devcompass"
  | "biocluster"
  | "renewalytics"
  | "shypbuddy"
  | "projects"
  | "skills"
  | "education"
  | "observatory"
  | "contact"
  | "fallback";

export interface AssistantCitation {
  label: string;
  href: string;
  kind: "route" | "section" | "external";
}

export interface AssistantAction {
  type: "navigate" | "scroll" | "focus-node" | "open-contact";
  label: string;
  href?: string;
  nodeId?: string;
  chapterId?: string;
}

export interface AssistantHistoryTurn {
  role: "user" | "assistant";
  content: string;
  intent?: AssistantIntentId;
}

export interface AssistantResponse {
  reply: string;
  directAnswer: string;
  highlights: string[];
  intent: AssistantIntentId;
  confidence: "high" | "medium" | "low";
  mode: "grounded" | "llm-grounded";
  citations: AssistantCitation[];
  actions: AssistantAction[];
  suggestedPrompts: string[];
  escalatedToHuman: boolean;
  focusNodeId?: string;
}

export interface GroundedKnowledgeEntry {
  id: string;
  intent: AssistantIntentId;
  title: string;
  summary: string;
  facts: string[];
  keywords: string[];
  citations: AssistantCitation[];
  actions: AssistantAction[];
  focusNodeId?: string;
}
