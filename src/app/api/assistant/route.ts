import { NextRequest, NextResponse } from "next/server";
import { resolveGroundedAssistantQuery } from "@/lib/assistant/engine";
import type { AssistantHistoryTurn } from "@/lib/assistant/types";

export const dynamic = "force-dynamic";

const MAX_MESSAGE_LENGTH = 600;
const MAX_HISTORY_ITEMS = 8;

async function tryOptionalLlmPolish(params: {
  query: string;
  directAnswer: string;
  reply: string;
  highlights: string[];
}): Promise<string | null> {
  const geminiKey = process.env.GEMINI_API_KEY;
  const openAiKey = process.env.OPENAI_API_KEY;
  if (!geminiKey && !openAiKey) return null;

  const systemInstruction =
    "You are Ajay Thorat's factual portfolio assistant. Rewrite a concise 2-3 sentence conversational answer strictly from the provided verified facts. Do NOT invent metrics, employers, dates, URLs, prices, or skills not listed below. If something is missing, say it requires contacting Ajay directly.";

  const groundedContext = `User Question: ${params.query}\nDirect Summary: ${params.directAnswer}\nDetails: ${params.reply}\nVerified Facts:\n- ${params.highlights.join("\n- ")}`;

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 5500);

  try {
    if (geminiKey) {
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(geminiKey)}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          signal: controller.signal,
          body: JSON.stringify({
            systemInstruction: { parts: [{ text: systemInstruction }] },
            contents: [{ role: "user", parts: [{ text: groundedContext }] }],
            generationConfig: { temperature: 0.2, maxOutputTokens: 240 },
          }),
        }
      );
      if (!res.ok) return null;
      const data = (await res.json()) as {
        candidates?: { content?: { parts?: { text?: string }[] } }[];
      };
      const text = data.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
      return text && text.length > 0 ? text : null;
    }

    if (openAiKey) {
      const res = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${openAiKey}`,
        },
        signal: controller.signal,
        body: JSON.stringify({
          model: "gpt-4o-mini",
          temperature: 0.2,
          max_tokens: 240,
          messages: [
            { role: "system", content: systemInstruction },
            { role: "user", content: groundedContext },
          ],
        }),
      });
      if (!res.ok) return null;
      const data = (await res.json()) as {
        choices?: { message?: { content?: string } }[];
      };
      const text = data.choices?.[0]?.message?.content?.trim();
      return text && text.length > 0 ? text : null;
    }
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }

  return null;
}

export async function POST(request: NextRequest) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON request body." },
      { status: 400, headers: { "Cache-Control": "no-store" } }
    );
  }

  if (!body || typeof body !== "object") {
    return NextResponse.json(
      { error: "Expected JSON object payload." },
      { status: 400, headers: { "Cache-Control": "no-store" } }
    );
  }

  const rawMessage = (body as { message?: unknown }).message;
  if (typeof rawMessage !== "string") {
    return NextResponse.json(
      { error: "Field 'message' must be a string." },
      { status: 400, headers: { "Cache-Control": "no-store" } }
    );
  }

  const message = rawMessage.trim().slice(0, MAX_MESSAGE_LENGTH);
  const rawHistory = (body as { history?: unknown }).history;
  const history: AssistantHistoryTurn[] = Array.isArray(rawHistory)
    ? rawHistory
        .slice(-MAX_HISTORY_ITEMS)
        .filter(
          (item): item is AssistantHistoryTurn =>
            Boolean(item) &&
            typeof item === "object" &&
            ((item as AssistantHistoryTurn).role === "user" ||
              (item as AssistantHistoryTurn).role === "assistant") &&
            typeof (item as AssistantHistoryTurn).content === "string"
        )
        .map((item) => ({
          role: item.role,
          content: item.content.slice(0, 400),
          intent: item.intent,
        }))
    : [];

  const resolved = resolveGroundedAssistantQuery(message, history);

  // Only invoke optional server-side LLM synthesis when confidence isn't a raw
  // greeting/fallback AND an explicit LLM API key is provisioned on the server.
  if (
    resolved.intent !== "greeting" &&
    resolved.intent !== "fallback" &&
    resolved.confidence !== "low"
  ) {
    const polished = await tryOptionalLlmPolish({
      query: message,
      directAnswer: resolved.directAnswer,
      reply: resolved.reply,
      highlights: resolved.highlights,
    });
    if (polished) {
      return NextResponse.json(
        { ...resolved, reply: polished, mode: "llm-grounded" },
        { status: 200, headers: { "Cache-Control": "no-store" } }
      );
    }
  }

  return NextResponse.json(resolved, {
    status: 200,
    headers: { "Cache-Control": "no-store" },
  });
}
