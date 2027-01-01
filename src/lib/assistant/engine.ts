import { experienceData } from "@/constants/experience";
import { projectsData } from "@/constants/project";
import { getSkillUsage } from "@/lib/experience";
import { buildPortfolioKnowledgeSnapshot } from "./knowledge";
import type {
  AssistantAction,
  AssistantCitation,
  AssistantHistoryTurn,
  AssistantIntentId,
  AssistantResponse,
  GroundedKnowledgeEntry,
} from "./types";

const GREETING_PATTERN =
  /^(hi|hello|hey|namaste|good morning|good afternoon|good evening|yo|sup)\b/i;

const CAPABILITIES_PATTERN =
  /(what can you do|help|commands|how does this assistant work|who are you|what are you)/i;

const HUMAN_ESCALATION_PATTERN =
  /(talk to (a )?human|talk to ajay|speak with|hire ajay|contact|email|phone|number|salary|compensation|ctc|rate|quote|available to join|notice period|interview|resume|cv)/i;

const FOLLOW_UP_HINT =
  /\b(that|it|this|them|those|their|same|more|details|stack|security|how did he|what else)\b/i;

const DEFAULT_SUGGESTIONS = [
  "What has Ajay built at Mumbai Biocluster?",
  "Explain DevCompass security & architecture",
  "Where has he used Next.js, PostgreSQL & Redis?",
  "How is this portfolio built?",
];

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9.+/\-\s]/g, " ")
    .split(/\s+/)
    .filter((token) => token.length >= 2);
}

function findMatchingSkill(query: string, skillsList: string[]): string | null {
  const lower = query.toLowerCase();
  for (const skill of skillsList) {
    const normalized = skill.toLowerCase();
    const baseWord = normalized.split(" ")[0];
    if (
      lower.includes(normalized) ||
      (baseWord.length >= 3 &&
        new RegExp(`\\b${baseWord.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`, "i").test(lower))
    ) {
      return skill;
    }
  }
  if (/\b(bullmq|highcharts|graphql|webrtc|gsap)\b/i.test(lower)) {
    const m = lower.match(/\b(bullmq|highcharts|gsap)\b/i);
    return m ? m[0] : null;
  }
  return null;
}

function findSkillSources(skillName: string): string[] {
  const key = skillName.split(" ")[0].toLowerCase();
  const sources: string[] = [];

  for (const exp of experienceData) {
    const items = exp.techStack.toLowerCase().split(", ");
    if (items.some((i) => i.startsWith(key) || i.includes(key))) {
      sources.push(`${exp.shortName} (${exp.title})`);
    }
  }
  for (const proj of projectsData) {
    const items = proj.techStack.toLowerCase().split(", ");
    if (items.some((i) => i.startsWith(key) || i.includes(key))) {
      sources.push(`${proj.title} (${proj.kind})`);
    }
  }
  return sources;
}

function scoreEntry(
  query: string,
  tokens: string[],
  entry: GroundedKnowledgeEntry,
  priorIntent?: AssistantIntentId
): number {
  const lower = query.toLowerCase();
  let score = 0;

  if (entry.id.length >= 4 && lower.includes(entry.id.replace(/-/g, " "))) {
    score += 5;
  } else if (entry.id.length >= 4 && lower.includes(entry.id)) {
    score += 5;
  }

  for (const kw of entry.keywords) {
    if (lower.includes(kw)) {
      score += kw.includes(" ") ? 8 : 5;
    }
  }

  const body = `${entry.title} ${entry.summary} ${entry.facts.join(" ")}`.toLowerCase();
  for (const t of tokens) {
    if (body.includes(t)) {
      score += 1.5;
    }
  }

  // Carry gentle conversational continuity when user asks a pronoun-based follow-up
  if (priorIntent && priorIntent === entry.intent && FOLLOW_UP_HINT.test(query)) {
    score += 4.5;
  }

  return score;
}

function dedupeCitations(list: AssistantCitation[]): AssistantCitation[] {
  const seen = new Set<string>();
  return list.filter((c) => {
    if (seen.has(c.href)) return false;
    seen.add(c.href);
    return true;
  });
}

function dedupeActions(list: AssistantAction[]): AssistantAction[] {
  const seen = new Set<string>();
  return list.filter((a) => {
    const k = `${a.type}:${a.href ?? ""}:${a.nodeId ?? ""}`;
    if (seen.has(k)) return false;
    seen.add(k);
    return true;
  });
}

/**
 * Resolves user prompts through structured intent classification + grounded
 * repository retrieval. Follows strict honesty rules: never fabricates metrics,
 * pricing, confidential info, or unverified company claims, and escalates cleanly
 * to human contact when outside portfolio scope or repeatedly ambiguous.
 */
export function resolveGroundedAssistantQuery(
  rawQuery: string,
  history: AssistantHistoryTurn[] = []
): AssistantResponse {
  const query = rawQuery.trim();
  const snapshot = buildPortfolioKnowledgeSnapshot();

  const recentFallbacks = history
    .slice(-4)
    .filter((h) => h.role === "assistant" && h.intent === "fallback").length;

  const priorTopicTurn = [...history]
    .reverse()
    .find(
      (h) =>
        h.role === "assistant" &&
        h.intent &&
        h.intent !== "greeting" &&
        h.intent !== "fallback" &&
        h.intent !== "capabilities"
    );

  // 1. Greeting intent
  if (!query || GREETING_PATTERN.test(query)) {
    return {
      intent: "greeting",
      confidence: "high",
      mode: "grounded",
      directAnswer: `Hi — I'm Ajay Thorat's Portfolio AI Assistant, grounded directly in his verified engineering profile across ${snapshot.platformsCount} production platforms and DevCompass.`,
      reply: `Ask me about IndiaPharmaHub, Yantra, HRMS, or EMS at Mumbai Biocluster, his renewable-energy telemetry work at Renewalytics (3.22+ GW), the DevCompass CLI, or inspect any topology node across the site.`,
      highlights: [
        `${snapshot.yearsExperience} years verified full-stack experience`,
        `${snapshot.platformsCount} shipped company platforms + DevCompass v7.0.0 (30 commands, 9 MCP tools)`,
        "Instant deep links to case studies & project topology nodes",
      ],
      citations: [
        { label: "Portfolio Overview", href: "/#home", kind: "section" },
        { label: "DevCompass Case Study", href: "/open-source/devcompass", kind: "route" },
      ],
      actions: [
        { type: "focus-node", label: "Inspect DevCompass Node", nodeId: "devcompass" },
        { type: "scroll", label: "Jump to Selected Work", chapterId: "projects", href: "/#projects" },
      ],
      suggestedPrompts: DEFAULT_SUGGESTIONS,
      escalatedToHuman: false,
      focusNodeId: "devcompass",
    };
  }

  // 2. Capabilities / Help intent
  if (CAPABILITIES_PATTERN.test(query)) {
    return {
      intent: "capabilities",
      confidence: "high",
      mode: "grounded",
      directAnswer:
        "I provide citation-backed answers about Ajay Thorat's engineering experience, production platforms, DevCompass CLI, technical stack, education, and how this Next.js portfolio is built.",
      reply:
        "Every answer retrieves live records directly from the portfolio codebase so figures, dates, and URLs stay accurate. For compensation, exact interview scheduling, or private architecture questions not covered here, I route you straight to Ajay via the Contact section.",
      highlights: [
        "Production deep-dives: Mumbai Biocluster, Renewalytics, ShypBUDDY",
        "Project breakdowns: DevCompass CLI, Crime Predict, LinkedIn Clone, Study Partner",
        "Navigation: Jump straight to chapters & topology nodes",
      ],
      citations: [
        { label: "llms.txt Context Index", href: "/llms.txt", kind: "external" },
        { label: "Contact Ajay", href: "/#contact", kind: "section" },
      ],
      actions: [
        { type: "scroll", label: "Explore System Topology", chapterId: "connections", href: "/#connections" },
        { type: "open-contact", label: "Contact Ajay", chapterId: "contact", href: "/#contact" },
      ],
      suggestedPrompts: DEFAULT_SUGGESTIONS,
      escalatedToHuman: false,
    };
  }

  // 3. Explicit Human Escalation / Hiring / Private Terms check
  const asksPrivateTerms = /\b(salary|ctc|compensation|expected pay|phone|whatsapp|notice period|private)\b/i.test(
    query
  );
  if (asksPrivateTerms || /\b(talk to ajay|speak to human|contact ajay|schedule call|hire ajay)\b/i.test(query)) {
    const isPrivateOnly = asksPrivateTerms;
    return {
      intent: "contact",
      confidence: "high",
      mode: "grounded",
      directAnswer: isPrivateOnly
        ? "Compensation terms, phone numbers, and interview scheduling are not published in this portfolio and require direct confirmation with Ajay Thorat."
        : "Ajay Thorat is based in Mumbai and open to full-stack engineering roles, distributed-system architecture work, and technical collaboration.",
      reply:
        "You can reach Ajay directly at ajaythorat988@gmail.com or submit a message through the Contact section below, and download his PDF resume for offline review.",
      highlights: [
        "Email: ajaythorat988@gmail.com",
        "Role focus: Next.js, TypeScript, Node.js, PostgreSQL, Prisma, Redis",
        "Resume PDF available immediately at /Resume/Ajay_Thorat.pdf",
      ],
      citations: [
        { label: "Contact Form", href: "/#contact", kind: "section" },
        { label: "Resume PDF", href: "/Resume/Ajay_Thorat.pdf", kind: "external" },
        { label: "LinkedIn Profile", href: "https://www.linkedin.com/in/ajaythorat-dev/", kind: "external" },
      ],
      actions: [
        { type: "open-contact", label: "Open Contact Form", chapterId: "contact", href: "/#contact" },
      ],
      suggestedPrompts: [
        "Summarize Ajay's production engineering experience",
        "Explain DevCompass security & architecture",
        "What has Ajay built at Mumbai Biocluster?",
      ],
      escalatedToHuman: true,
    };
  }

  // 4. Direct Skill / Technology lookup
  const matchedSkill = findMatchingSkill(query, snapshot.skillsList);
  const tokens = tokenize(query);
  const ranked = snapshot.entries
    .map((entry) => ({
      entry,
      score: scoreEntry(query, tokens, entry, priorTopicTurn?.intent),
    }))
    .sort((a, b) => b.score - a.score);

  const top = ranked[0];

  // If user asked specifically about a tech ("where did Ajay use Redis?" or "does he know Prisma?")
  if (
    matchedSkill &&
    (/\b(use|used|know|experience with|stack|skills?|where|which project)\b/i.test(query) ||
      (top?.score ?? 0) < 10)
  ) {
    const usageCount = getSkillUsage(matchedSkill);
    const sources = findSkillSources(matchedSkill);
    const skillEntry = snapshot.entries.find((e) => e.id === "skills")!;

    if (sources.length > 0 || usageCount > 0) {
      return {
        intent: "skills",
        confidence: "high",
        mode: "grounded",
        directAnswer: `Ajay actively uses ${matchedSkill}, verified across ${Math.max(usageCount, sources.length)} documented ${Math.max(usageCount, sources.length) === 1 ? "role or project" : "roles and projects"} in his portfolio.`,
        reply:
          sources.length > 0
            ? `${matchedSkill} appears directly in: ${sources.join(", ")}. Alongside ${matchedSkill}, his core production stack spans ${snapshot.skillsList.slice(0, 10).join(", ")}.`
            : `${matchedSkill} is part of Ajay's portfolio engineering stack across Next.js, TypeScript, Node.js, and PostgreSQL production systems.`,
        highlights:
          sources.length > 0
            ? sources.slice(0, 4).map((src) => `Used in: ${src}`)
            : skillEntry.facts.slice(0, 3),
        citations: dedupeCitations(skillEntry.citations),
        actions: dedupeActions(skillEntry.actions),
        suggestedPrompts: [
          "What has Ajay built at Mumbai Biocluster?",
          "Explain DevCompass security & architecture",
          "Show Renewalytics clean-energy systems",
        ],
        escalatedToHuman: false,
        focusNodeId: skillEntry.focusNodeId,
      };
    }
  }

  // 5. Ranked Knowledge Base Match
  if (top && top.score >= 5) {
    const chosen = top.entry;
    return {
      intent: chosen.intent,
      confidence: top.score >= 9 ? "high" : "medium",
      mode: "grounded",
      directAnswer: chosen.summary,
      reply: "",
      highlights: chosen.facts.slice(0, 4),
      citations: dedupeCitations(chosen.citations),
      actions: dedupeActions(chosen.actions),
      suggestedPrompts: DEFAULT_SUGGESTIONS.filter(
        (p) => !p.toLowerCase().includes(chosen.id)
      ).slice(0, 3),
      escalatedToHuman: chosen.intent === "contact",
      focusNodeId: chosen.focusNodeId,
    };
  }

  // 6. Fallback with escalation after repeated unclear turns (chatbot-flow-design)
  const shouldEscalate = recentFallbacks >= 1 || HUMAN_ESCALATION_PATTERN.test(query);

  return {
    intent: "fallback",
    confidence: "low",
    mode: "grounded",
    directAnswer: shouldEscalate
      ? "I couldn't verify a specific answer from Ajay's portfolio records across these turns, so it's best to connect with Ajay directly."
      : "I'm scoped strictly to Ajay Thorat's verified engineering experience, DevCompass CLI, portfolio case studies, technical stack, and portfolio architecture — I didn't find a confident match for that question.",
    reply: shouldEscalate
      ? "Reach out directly via the Contact section below or ajaythorat988@gmail.com with your specific question — Ajay can respond directly."
      : "Try selecting one of the suggested follow-ups below or asking specifically about Ajay's roles, DevCompass CLI, or tech stack.",
    highlights: shouldEscalate
      ? [
          "Escalated to direct contact: ajaythorat988@gmail.com",
          "Covers unverified private metrics, custom inquiries, or role availability",
        ]
      : [
          `Roles: Mumbai Biocluster, Renewalytics (3.22+ GW), ShypBUDDY`,
          "Open Source: DevCompass v7.0.0 (30 CLI cmds, 9 MCP tools)",
          "Architecture: Next.js 16, TypeScript, PostgreSQL, Redis",
        ],
    citations: [
      { label: "Contact Ajay", href: "/#contact", kind: "section" },
      { label: "All Case Studies", href: "/#projects", kind: "section" },
    ],
    actions: [
      { type: "open-contact", label: "Contact Ajay Directly", chapterId: "contact", href: "/#contact" },
      { type: "scroll", label: "Browse Selected Work", chapterId: "projects", href: "/#projects" },
    ],
    suggestedPrompts: DEFAULT_SUGGESTIONS,
    escalatedToHuman: shouldEscalate,
  };
}
