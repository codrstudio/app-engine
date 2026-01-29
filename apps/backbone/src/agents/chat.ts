import { StateGraph, Annotation, END, START } from "@langchain/langgraph";
import {
  SystemMessage,
  HumanMessage,
  AIMessage,
  type BaseMessage,
} from "@langchain/core/messages";
import { createLLM } from "../lib/llm.js";
import { readFileSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const systemPrompt = readFileSync(
  resolve(__dirname, "../prompts/chat.md"),
  "utf-8",
);

const State = Annotation.Root({
  messages: Annotation<BaseMessage[]>(),
  model: Annotation<string>(),
  temperature: Annotation<number>(),
  response: Annotation<string>(),
});

async function invoke(state: typeof State.State) {
  const llm = createLLM(state.model || undefined);
  if (state.temperature != null) {
    llm.temperature = state.temperature;
  }

  const messages = [new SystemMessage(systemPrompt), ...state.messages];
  const result = await llm.invoke(messages);
  return { response: result.content as string };
}

const graph = new StateGraph(State)
  .addNode("invoke", invoke)
  .addEdge(START, "invoke")
  .addEdge("invoke", END)
  .compile();

export interface ChatInput {
  messages: Array<{ role: string; content: string }>;
  model?: string;
  temperature?: number;
}

function toMessages(msgs: ChatInput["messages"]): BaseMessage[] {
  return msgs.map((m) => {
    switch (m.role) {
      case "system":
        return new SystemMessage(m.content);
      case "assistant":
        return new AIMessage(m.content);
      default:
        return new HumanMessage(m.content);
    }
  });
}

export async function runChat(input: ChatInput) {
  const result = await graph.invoke({
    messages: toMessages(input.messages),
    model: input.model ?? "",
    temperature: input.temperature ?? 0.7,
    response: "",
  });
  return result.response;
}

export async function* streamChat(input: ChatInput) {
  const llm = createLLM(input.model || undefined);
  if (input.temperature != null) {
    llm.temperature = input.temperature;
  }

  const messages = [
    new SystemMessage(systemPrompt),
    ...toMessages(input.messages),
  ];

  const stream = await llm.stream(messages);
  for await (const chunk of stream) {
    yield chunk.content as string;
  }
}
