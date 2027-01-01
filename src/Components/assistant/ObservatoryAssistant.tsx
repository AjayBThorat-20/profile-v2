"use client";

import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ThinkingOrb, type OrbState } from "thinking-orbs";
import {
  FaArrowUp,
  FaCompass,
  FaExternalLinkAlt,
  FaMicrophone,
  FaTimes,
} from "react-icons/fa";
import { useAppSelector } from "@/store/hooks";
import { resolveGroundedAssistantQuery } from "@/lib/assistant/engine";
import type {
  AssistantAction,
  AssistantCitation,
  AssistantHistoryTurn,
  AssistantIntentId,
  AssistantOrbState,
  AssistantResponse,
} from "@/lib/assistant/types";
import { observatoryStore } from "@/lib/observatory/timeline";

gsap.registerPlugin(useGSAP);

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  directAnswer?: string;
  highlights?: string[];
  citations?: AssistantCitation[];
  actions?: AssistantAction[];
  suggestedPrompts?: string[];
  intent?: AssistantIntentId;
}

interface SpeechRecognitionAlternativeLike {
  transcript: string;
}

interface SpeechRecognitionEventLike {
  results: ArrayLike<ArrayLike<SpeechRecognitionAlternativeLike>>;
}

interface SpeechRecognitionLike {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

const ORB_STATUS_LABEL: Record<AssistantOrbState, string> = {
  idle: "",
  listening: "Listening for voice input…",
  searching: "Searching portfolio records…",
  solving: "Verifying architecture details…",
  composing: "Formatting answer…",
  shaping: "Jumping to section…",
};

const STATE_TO_THINKING_ORB: Record<
  Exclude<AssistantOrbState, "idle">,
  OrbState
> = {
  listening: "listening",
  searching: "searching",
  solving: "solving",
  composing: "composing",
  shaping: "shaping",
};

const STARTER_PROMPTS = [
  {
    id: "biocluster",
    title: "Production work at Biocluster",
    subtitle: "IndiaPharmaHub, Yantra, HRMS & EMS",
    prompt: "What has Ajay built at Mumbai Biocluster?",
  },
  {
    id: "devcompass",
    title: "DevCompass v7.0.0 architecture",
    subtitle: "30 CLI commands, 9 MCP tools, Containers & AST",
    prompt: "Explain DevCompass security & architecture",
  },
  {
    id: "renewalytics",
    title: "3.22+ GW clean-energy grid",
    subtitle: "FNS, ExcelFlow & RealSync at Renewalytics",
    prompt: "What did Ajay build at Renewalytics?",
  },
  {
    id: "stack",
    title: "Next.js, Postgres & Redis",
    subtitle: "Where core production tools are used",
    prompt: "Where has he used Next.js, PostgreSQL & Redis?",
  },
] as const;

function SparkIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 2L14.3 9.7L22 12L14.3 14.3L12 22L9.7 14.3L2 12L9.7 9.7L12 2Z" />
    </svg>
  );
}

const subscribeReducedMotion = (cb: () => void) => {
  if (typeof window === "undefined") return () => {};
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};

const getReducedMotionSnapshot = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const subscribeNoop = () => () => {};

const getVoiceSupportSnapshot = () => {
  if (typeof window === "undefined") return false;
  const win = window as unknown as {
    SpeechRecognition?: unknown;
    webkitSpeechRecognition?: unknown;
  };
  return Boolean(win.SpeechRecognition || win.webkitSpeechRecognition);
};

export default function ObservatoryAssistant() {
  const pathname = usePathname();
  const router = useRouter();
  const themeMode = useAppSelector((state) => state.theme.mode);
  const orbTheme = themeMode === "dark" ? "dark" : "light";

  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [orbState, setOrbState] = useState<AssistantOrbState>("idle");
  const [isBusy, setIsBusy] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);

  const modalRootRef = useRef<HTMLDivElement>(null);
  const launcherRef = useRef<HTMLButtonElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollListRef = useRef<HTMLDivElement>(null);
  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);
  const msgCounterRef = useRef(1);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.altKey && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      } else if (e.key === "Escape" && isOpen) {
        e.preventDefault();
        setIsOpen(false);
        launcherRef.current?.focus();
      }
    };

    const onOpenEvent = () => {
      setIsOpen(true);
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("observatory:open-assistant", onOpenEvent);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("observatory:open-assistant", onOpenEvent);
    };
  }, [isOpen]);

  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    () => false
  );
  const supportsVoice = useSyncExternalStore(
    subscribeNoop,
    getVoiceSupportSnapshot,
    () => false
  );

  useEffect(() => {
    const list = scrollListRef.current;
    if (list && isOpen) {
      list.scrollTop = list.scrollHeight;
    }
  }, [messages, isBusy, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const t = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 80);
    return () => window.clearTimeout(t);
  }, [isOpen]);

  useGSAP(
    () => {
      if (!isOpen || reducedMotion) return;
      gsap.fromTo(
        "[data-assistant-studio]",
        { y: 12, opacity: 0, scale: 0.985 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.24,
          ease: "power3.out",
          clearProps: "transform",
        }
      );
    },
    { scope: modalRootRef, dependencies: [isOpen, reducedMotion] }
  );

  const historyPayload: AssistantHistoryTurn[] = useMemo(
    () =>
      messages.slice(-8).map((m) => ({
        role: m.role,
        content: m.content || m.directAnswer || "",
        intent: m.intent,
      })),
    [messages]
  );

  const submitPrompt = useCallback(
    async (rawText: string) => {
      const trimmed = rawText.trim();
      if (!trimmed || isBusy) return;

      const userId = `u-${msgCounterRef.current++}`;
      setMessages((prev) => [
        ...prev,
        { id: userId, role: "user", content: trimmed },
      ]);
      setInput("");
      setIsBusy(true);
      setOrbState("searching");

      let responseData: AssistantResponse;
      try {
        const res = await fetch("/api/assistant", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            message: trimmed,
            history: historyPayload,
          }),
        });
        setOrbState("solving");
        if (!res.ok) {
          throw new Error(`HTTP ${res.status}`);
        }
        responseData = (await res.json()) as AssistantResponse;
      } catch {
        setOrbState("solving");
        responseData = resolveGroundedAssistantQuery(trimmed, historyPayload);
      }

      if (!reducedMotion) {
        await new Promise((r) => window.setTimeout(r, 160));
      }
      setOrbState("composing");

      const assistantId = `a-${msgCounterRef.current++}`;
      setMessages((prev) => [
        ...prev,
        {
          id: assistantId,
          role: "assistant",
          content: responseData.reply,
          directAnswer: responseData.directAnswer,
          highlights: responseData.highlights,
          citations: responseData.citations,
          actions: responseData.actions,
          suggestedPrompts: responseData.suggestedPrompts,
          intent: responseData.intent,
        },
      ]);

      if (responseData.focusNodeId && pathname === "/") {
        observatoryStore.setSelectedNodeId(responseData.focusNodeId);
      }

      setIsBusy(false);
      setOrbState("idle");
    },
    [historyPayload, isBusy, pathname, reducedMotion]
  );

  const handleAction = useCallback(
    (action: AssistantAction) => {
      setOrbState("shaping");
      setIsOpen(false);
      window.setTimeout(() => setOrbState("idle"), 350);

      if (action.type === "focus-node" && action.nodeId) {
        observatoryStore.setSelectedNodeId(action.nodeId);
        if (pathname === "/") {
          const target =
            document.getElementById("connections") ||
            document.getElementById("chapter-connections");
          target?.scrollIntoView({
            behavior: reducedMotion ? "auto" : "smooth",
            block: "start",
          });
        } else {
          router.push("/#connections");
        }
        return;
      }

      if (action.type === "scroll" || action.type === "open-contact") {
        const anchor = action.chapterId || "contact";
        if (pathname === "/") {
          const target = document.getElementById(anchor);
          target?.scrollIntoView({
            behavior: reducedMotion ? "auto" : "smooth",
            block: "start",
          });
        } else {
          router.push(action.href || `/#${anchor}`);
        }
        return;
      }

      if (action.type === "navigate" && action.href) {
        router.push(action.href);
      }
    },
    [pathname, reducedMotion, router]
  );

  const handleVoiceToggle = useCallback(() => {
    if (orbState === "listening" && recognitionRef.current) {
      recognitionRef.current.stop();
      setOrbState("idle");
      return;
    }

    const win = window as unknown as {
      SpeechRecognition?: new () => SpeechRecognitionLike;
      webkitSpeechRecognition?: new () => SpeechRecognitionLike;
    };
    const RecognitionCtor = win.SpeechRecognition || win.webkitSpeechRecognition;
    if (!RecognitionCtor) return;

    const rec = new RecognitionCtor();
    rec.lang = "en-US";
    rec.interimResults = false;
    rec.maxAlternatives = 1;
    rec.onresult = (event) => {
      const spoken = event.results?.[0]?.[0]?.transcript?.trim();
      setOrbState("idle");
      if (spoken) {
        void submitPrompt(spoken);
      }
    };
    rec.onerror = () => setOrbState("idle");
    rec.onend = () => setOrbState((curr) => (curr === "listening" ? "idle" : curr));
    recognitionRef.current = rec;
    setOrbState("listening");
    rec.start();
  }, [orbState, submitPrompt]);

  const handleReset = () => {
    setMessages([]);
    setOrbState("idle");
    inputRef.current?.focus();
  };

  const activeThinkingState: OrbState | null =
    orbState !== "idle" ? STATE_TO_THINKING_ORB[orbState] : null;

  return (
    <div ref={modalRootRef} data-interactive-surface="true">
      {/* Minimal Single-Column AI Command Sheet */}
      {isOpen && (
        <div
          className="fixed inset-0 z-120 flex items-center justify-center p-3 sm:p-6 bg-slate-950/55 backdrop-blur-sm"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setIsOpen(false);
              launcherRef.current?.focus();
            }
          }}
        >
          <section
            id="observatory-assistant-drawer"
            data-assistant-studio
            role="dialog"
            aria-modal="true"
            aria-label="Ask Ajay's Portfolio"
            className="flex flex-col w-full max-w-165 h-[min(86vh,600px)] overflow-hidden rounded-2xl border border-border bg-card text-foreground shadow-[0_24px_60px_-15px_rgba(15,23,42,0.28)]"
          >
            {/* Clean Minimal Header */}
            <header className="flex h-13 shrink-0 items-center justify-between border-b border-border/80 px-5">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-primary/12 text-primary">
                  <SparkIcon className="h-3.5 w-3.5" />
                </span>
                <span className="text-[13.5px] font-semibold tracking-tight text-foreground">
                  Ask about Ajay&apos;s work
                </span>
              </div>

              <div className="flex items-center gap-2">
                {messages.length > 0 && (
                  <button
                    type="button"
                    onClick={handleReset}
                    className="rounded-md px-2.5 py-1 text-xs font-medium text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
                  >
                    New chat
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => {
                    setIsOpen(false);
                    launcherRef.current?.focus();
                  }}
                  aria-label="Close assistant"
                  className="inline-flex h-7 w-7 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
                >
                  <FaTimes className="h-3.5 w-3.5" />
                </button>
              </div>
            </header>

            {/* Body: Editorial Empty Welcome OR Clean Chat Thread */}
            <div
              ref={scrollListRef}
              className="flex-1 overflow-y-auto px-5 sm:px-6"
            >
              {messages.length === 0 ? (
                <div className="flex min-h-full flex-col justify-center py-8">
                  <div className="space-y-1.5">
                    <h2 className="text-2xl sm:text-[26px] font-bold tracking-tight text-foreground">
                      What would you like to know?
                    </h2>
                    <p className="text-[13.5px] text-muted-foreground leading-relaxed max-w-md">
                      Answers come directly from Ajay&apos;s production roles,
                      DevCompass CLI, and verified stack metrics.
                    </p>
                  </div>

                  <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {STARTER_PROMPTS.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => void submitPrompt(item.prompt)}
                        className="group rounded-xl border border-border/90 bg-background/55 px-4 py-3 text-left transition-all hover:border-primary/45 hover:bg-muted/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        <span className="block text-[13px] font-medium text-foreground group-hover:text-primary transition-colors">
                          {item.title}
                        </span>
                        <span className="mt-0.5 block truncate text-[11.5px] text-muted-foreground">
                          {item.subtitle}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="py-5 space-y-6">
                  {messages.map((msg, msgIndex) => {
                    const isLatest = msgIndex === messages.length - 1;
                    return (
                      <div
                        key={msg.id}
                        className={`flex flex-col ${
                          msg.role === "user" ? "items-end" : "items-start"
                        }`}
                      >
                        {msg.role === "user" ? (
                          <div className="max-w-[82%] rounded-2xl rounded-br-sm bg-foreground text-background dark:bg-primary dark:text-primary-foreground px-4 py-2.5 text-[13.5px] leading-relaxed">
                            {msg.content}
                          </div>
                        ) : (
                          <article className="w-full space-y-2.5">
                            <div className="flex items-center gap-1.5 text-[11.5px] font-medium text-muted-foreground">
                              <SparkIcon className="h-3 w-3 text-primary" />
                              <span>Assistant</span>
                            </div>

                            {msg.directAnswer && (
                              <p className="text-[14px] leading-[1.65] text-foreground">
                                {msg.directAnswer}
                              </p>
                            )}

                            {msg.content &&
                              msg.content.trim() !== "" &&
                              msg.content.trim() !== msg.directAnswer?.trim() && (
                                <p className="text-[13.5px] leading-[1.65] text-muted-foreground">
                                  {msg.content}
                                </p>
                              )}

                            {msg.highlights && msg.highlights.length > 0 && (
                              <ul className="space-y-1.5 pl-0.5 text-[13px] leading-relaxed text-foreground/85">
                                {msg.highlights.map((item) => (
                                  <li
                                    key={item}
                                    className="flex items-start gap-2.5"
                                  >
                                    <span
                                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary/65"
                                      aria-hidden="true"
                                    />
                                    <span>{item}</span>
                                  </li>
                                ))}
                              </ul>
                            )}

                            {((msg.citations && msg.citations.length > 0) ||
                              (msg.actions && msg.actions.length > 0)) && (
                              <div className="flex flex-wrap items-center gap-1.5 pt-1">
                                {msg.actions?.map((act) => (
                                  <button
                                    key={`${act.type}-${act.label}`}
                                    type="button"
                                    onClick={() => handleAction(act)}
                                    className="inline-flex items-center gap-1.5 rounded-full border border-primary/35 bg-primary/8 px-2.5 py-1 text-[11px] font-medium text-primary hover:bg-primary hover:text-primary-foreground transition-colors"
                                  >
                                    <FaCompass className="h-2.5 w-2.5" aria-hidden="true" />
                                    <span>{act.label}</span>
                                  </button>
                                ))}
                                {msg.citations?.map((cit) =>
                                  cit.kind === "external" ? (
                                    <a
                                      key={cit.href}
                                      href={cit.href}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="inline-flex items-center gap-1 rounded-full bg-muted/75 hover:bg-muted px-2.5 py-1 text-[11px] font-medium text-muted-foreground hover:text-foreground transition-colors"
                                    >
                                      <span>{cit.label}</span>
                                      <FaExternalLinkAlt className="h-2 w-2 opacity-65" aria-hidden="true" />
                                    </a>
                                  ) : (
                                    <Link
                                      key={cit.href}
                                      href={cit.href}
                                      onClick={() => setIsOpen(false)}
                                      className="inline-flex items-center rounded-full bg-muted/75 hover:bg-muted px-2.5 py-1 text-[11px] font-medium text-muted-foreground hover:text-foreground transition-colors"
                                    >
                                      {cit.label}
                                    </Link>
                                  )
                                )}
                              </div>
                            )}

                            {isLatest &&
                              msg.suggestedPrompts &&
                              msg.suggestedPrompts.length > 0 && (
                                <div className="flex flex-wrap gap-1.5 pt-1.5">
                                  {msg.suggestedPrompts.slice(0, 2).map((prompt) => (
                                    <button
                                      key={prompt}
                                      type="button"
                                      onClick={() => void submitPrompt(prompt)}
                                      className="rounded-lg border border-border/80 bg-background/60 px-2.5 py-1 text-left text-[11.5px] text-muted-foreground hover:border-primary/45 hover:text-foreground transition-colors"
                                    >
                                      {prompt}
                                    </button>
                                  ))}
                                </div>
                              )}
                          </article>
                        )}
                      </div>
                    );
                  })}

                  {/* Active Thinking Orb Status Row (only visible while active) */}
                  {activeThinkingState && (
                    <div
                      role="status"
                      aria-live="polite"
                      className="flex items-center gap-2.5 py-1 text-xs text-muted-foreground"
                    >
                      <ThinkingOrb
                        state={activeThinkingState}
                        size={20}
                        theme={orbTheme}
                        aria-hidden="true"
                      />
                      <span>{ORB_STATUS_LABEL[orbState]}</span>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Integrated Command Composer */}
            <footer className="border-t border-border/80 bg-card px-4 py-3 sm:px-5 sm:py-3.5">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  void submitPrompt(input);
                }}
                className="flex items-center gap-2 rounded-xl border border-border bg-background px-3 py-1.5 focus-within:border-primary/60 focus-within:ring-2 focus-within:ring-primary/15 transition-all"
              >
                <label htmlFor="assistant-query-input" className="sr-only">
                  Ask about Ajay&apos;s portfolio
                </label>
                <input
                  ref={inputRef}
                  id="assistant-query-input"
                  type="text"
                  value={input}
                  maxLength={600}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about roles, DevCompass, Postgres/Redis, or contact…"
                  className="min-w-0 flex-1 bg-transparent py-2 text-[13.5px] text-foreground placeholder:text-muted-foreground/75 focus:outline-none"
                />

                {supportsVoice && (
                  <button
                    type="button"
                    onClick={handleVoiceToggle}
                    aria-label={
                      orbState === "listening"
                        ? "Stop voice input"
                        : "Start voice input"
                    }
                    aria-pressed={orbState === "listening"}
                    className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-colors ${
                      orbState === "listening"
                        ? "bg-primary/15 text-primary"
                        : "text-muted-foreground hover:bg-muted hover:text-foreground"
                    }`}
                  >
                    <FaMicrophone className="h-3.5 w-3.5" />
                  </button>
                )}

                <button
                  type="submit"
                  disabled={!input.trim() || isBusy}
                  aria-label="Send message"
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-35"
                >
                  <FaArrowUp className="h-3.5 w-3.5" />
                </button>
              </form>

              <div className="mt-2 flex items-center justify-between px-1 text-[11px] text-muted-foreground/80">
                <span>Grounded in verified portfolio records</span>
                <span className="hidden sm:inline">Alt+K · Esc to close</span>
              </div>
            </footer>
          </section>
        </div>
      )}

      {/* Minimal Floating Launcher Pill */}
      <button
        ref={launcherRef}
        type="button"
        onClick={() => setIsOpen(true)}
        aria-expanded={isOpen}
        aria-controls="observatory-assistant-drawer"
        aria-label="Ask AI about Ajay's work (Alt+K)"
        className="fixed bottom-5 right-5 z-50 group inline-flex items-center gap-2 rounded-full border border-border bg-card/95 px-4 py-2.5 text-foreground shadow-[0_8px_28px_-6px_rgba(15,23,42,0.18)] backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-primary/55 hover:shadow-[0_12px_32px_-6px_rgba(37,99,235,0.22)]"
      >
        <SparkIcon className="h-3.5 w-3.5 text-primary transition-transform group-hover:scale-110" />
        <span className="text-[13px] font-medium tracking-tight">Ask AI</span>
        <kbd className="hidden sm:inline-block rounded bg-muted px-1.5 py-0.5 font-mono text-[10px] font-medium text-muted-foreground">
          Alt+K
        </kbd>
      </button>
    </div>
  );
}
