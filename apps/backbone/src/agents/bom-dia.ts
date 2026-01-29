import { StateGraph, Annotation, END, START } from "@langchain/langgraph";
import { SystemMessage, HumanMessage } from "@langchain/core/messages";
import { createLLM } from "../lib/llm.js";
import { readFileSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const systemPrompt = readFileSync(
  resolve(__dirname, "../prompts/bom-dia.md"),
  "utf-8",
);

const State = Annotation.Root({
  response: Annotation<string>(),
});

async function generate(state: typeof State.State) {
  const llm = createLLM();
  const result = await llm.invoke([
    new SystemMessage(systemPrompt),
    new HumanMessage("Gere uma mensagem de bom dia para hoje."),
  ]);
  return { response: result.content as string };
}

const graph = new StateGraph(State)
  .addNode("generate", generate)
  .addEdge(START, "generate")
  .addEdge("generate", END)
  .compile();

export async function runBomDia() {
  const result = await graph.invoke({ response: "" });
  return result.response;
}
