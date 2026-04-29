import type { DialogContext, DialogProvider } from "../../types";
import { createLlmProvider } from "./providers/llmProvider";
import { templateProvider } from "./providers/templateProvider";

type DialogAdapterConfig = {
  useLlm: boolean;
  apiKey?: string;
  model?: string;
};

export class DialogService {
  private activeProvider: DialogProvider;
  private fallbackProvider: DialogProvider;

  constructor(config: DialogAdapterConfig) {
    this.fallbackProvider = templateProvider;
    this.activeProvider = config.useLlm
      ? createLlmProvider({ apiKey: config.apiKey, model: config.model })
      : templateProvider;
  }

  async getLine(context: DialogContext): Promise<string> {
    try {
      return await this.activeProvider.getLine(context);
    } catch {
      return this.fallbackProvider.getLine(context);
    }
  }

  setConfig(config: DialogAdapterConfig) {
    this.activeProvider = config.useLlm
      ? createLlmProvider({ apiKey: config.apiKey, model: config.model })
      : templateProvider;
  }
}
