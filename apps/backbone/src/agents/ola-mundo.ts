import { StateGraph, Annotation, END, START } from "@langchain/langgraph";
import { SystemMessage, HumanMessage } from "@langchain/core/messages";
import { createLLM } from "../lib/llm.js";
import { readFileSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const systemPrompt = readFileSync(
  resolve(__dirname, "../prompts/ola-mundo.md"),
  "utf-8",
);

const State = Annotation.Root({
  name: Annotation<string>(),
  response: Annotation<string>(),
});

async function greet(state: typeof State.State) {
  const llm = createLLM();
  const result = await llm.invoke([
    new SystemMessage(systemPrompt),
    new HumanMessage(state.name ? `Meu nome e ${state.name}` : "Ola!"),
  ]);
  return { response: result.content as string };
}

const graph = new StateGraph(State)
  .addNode("greet", greet)
  .addEdge(START, "greet")
  .addEdge("greet", END)
  .compile();

export async function runOlaMundo(name?: string) {
  const result = await graph.invoke({ name: name ?? "", response: "" });
  return result.response;
}
