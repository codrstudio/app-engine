import { ChatOllama } from "@langchain/ollama";
import { config } from "../config.js";

export function createLLM(model?: string) {
  return new ChatOllama({
    baseUrl: config.ollama.url,
    model: model ?? config.ollama.defaultModel,
  });
}
