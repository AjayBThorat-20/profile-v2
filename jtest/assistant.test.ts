import { resolveGroundedAssistantQuery } from "@/lib/assistant/engine";
import { buildPortfolioKnowledgeSnapshot } from "@/lib/assistant/knowledge";

describe("AI Super Assistant grounded conversation engine", () => {
  it("builds complete portfolio snapshot without any Syncline reference", () => {
    const snapshot = buildPortfolioKnowledgeSnapshot();
    expect(snapshot.platformsCount).toBeGreaterThanOrEqual(8);
    expect(snapshot.skillsList.length).toBeGreaterThanOrEqual(20);
    expect(snapshot.entries.length).toBeGreaterThanOrEqual(8);

    const serialized = JSON.stringify(snapshot).toLowerCase();
    expect(serialized).not.toContain("syncline");
  });

  it("answers DevCompass queries with verified citations and graph node focus", () => {
    const res = resolveGroundedAssistantQuery(
      "Explain DevCompass security & architecture"
    );
    expect(res.intent).toBe("devcompass");
    expect(res.confidence).toBe("high");
    expect(res.mode).toBe("grounded");
    expect(res.focusNodeId).toBe("devcompass");
    expect(res.directAnswer.toLowerCase()).toContain("devcompass");
    expect(res.highlights.join(" ")).toContain("scrypt");
    expect(res.highlights.join(" ")).toContain("v7.0.0");
    expect(res.highlights.join(" ").toLowerCase()).toContain("sigstore");
    expect(res.citations.some((c) => c.href === "/open-source/devcompass")).toBe(
      true
    );
  });

  it("answers Mumbai Biocluster and Renewalytics queries strictly from verified data", () => {
    const mbc = resolveGroundedAssistantQuery(
      "What has Ajay built at Mumbai Biocluster?"
    );
    expect(mbc.intent).toBe("biocluster");
    expect(mbc.focusNodeId).toBe("mumbai-biocluster");
    expect(mbc.highlights.join(" ")).toContain("IndiaPharmaHub");
    expect(mbc.highlights.join(" ")).toContain("Yantra");

    const renew = resolveGroundedAssistantQuery(
      "What did Ajay build at Renewalytics?"
    );
    expect(renew.intent).toBe("renewalytics");
    expect(renew.directAnswer).toContain("3.22+ GW");
    expect(renew.focusNodeId).toBe("renewalytics");
  });

  it("tracks technology frequency and projects using live data", () => {
    const skillRes = resolveGroundedAssistantQuery(
      "Where did he use PostgreSQL and Redis?"
    );
    expect(skillRes.intent).toBe("skills");
    expect(skillRes.confidence).toBe("high");
    expect(skillRes.highlights.length).toBeGreaterThan(0);
  });

  it("maintains multi-turn conversational continuity on follow-up prompts", () => {
    const followUp = resolveGroundedAssistantQuery("tell me more details", [
      { role: "user", content: "Explain DevCompass" },
      {
        role: "assistant",
        content: "Grounded details from DevCompass",
        intent: "devcompass",
      },
    ]);
    expect(followUp.intent).toBe("devcompass");
    expect(followUp.focusNodeId).toBe("devcompass");
  });

  it("refuses private unverified questions honestly and escalates to human contact", () => {
    const salaryRes = resolveGroundedAssistantQuery(
      "What is Ajay's expected salary and phone number?"
    );
    expect(salaryRes.intent).toBe("contact");
    expect(salaryRes.escalatedToHuman).toBe(true);
    expect(salaryRes.directAnswer.toLowerCase()).toContain("not published");
    expect(
      salaryRes.actions.some((a) => a.type === "open-contact")
    ).toBe(true);
  });

  it("triggers honest fallback first and escalates after repeated unclear turns", () => {
    const firstFallback = resolveGroundedAssistantQuery(
      "What is the weather on Mars tomorrow?"
    );
    expect(firstFallback.intent).toBe("fallback");
    expect(firstFallback.confidence).toBe("low");
    expect(firstFallback.escalatedToHuman).toBe(false);

    const repeatedFallback = resolveGroundedAssistantQuery(
      "How about purple bananas?",
      [
        { role: "user", content: "Mars weather?" },
        {
          role: "assistant",
          content: firstFallback.reply,
          intent: "fallback",
        },
      ]
    );
    expect(repeatedFallback.intent).toBe("fallback");
    expect(repeatedFallback.escalatedToHuman).toBe(true);
  });
});
