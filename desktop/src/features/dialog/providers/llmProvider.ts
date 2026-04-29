import type { DialogContext, DialogProvider } from "../../../types";

type LlmConfig = {
  apiKey?: string;
  model?: string;
};

export function createLlmProvider(config: LlmConfig): DialogProvider {
  return {
    providerName: "llm",
    async getLine(context: DialogContext) {
      if (!config.apiKey) {
        throw new Error("API key missing");
      }

      const prompt = [
        `You are ${context.soul.characterName} in a planner desktop app.`,
        `Tone style: ${context.soul.style}, mood: ${context.soul.mood}, cheer level: ${context.soul.cheerLevel}.`,
        `Event: ${context.event}.`,
        "Write one short Korean line for motivation.",
      ].join("\n");

      // 최소 구현용 adapter 자리. 실제 LLM 연결은 추후 provider별로 교체.
      return `[AI-${config.model ?? "default"}] ${prompt.slice(0, 70)}...`;
    },
  };
}
