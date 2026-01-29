import { z } from "zod";
import { mutationRegistry } from "../_registry.js";
import { runChat } from "../../agents/chat.js";
import { config } from "../../config.js";

const ChatMessageSchema = z.object({
  role: z.enum(["system", "user", "assistant"]),
  content: z.string(),
});

const inputSchema = z.object({
  model: z.string().optional(),
  messages: z.array(ChatMessageSchema).min(1),
  temperature: z.number().min(0).max(2).optional(),
});

const outputSchema = z.object({
  id: z.string(),
  object: z.literal("chat.completion"),
  created: z.number(),
  model: z.string(),
  choices: z.array(
    z.object({
      index: z.number(),
      message: z.object({ role: z.string(), content: z.string() }),
      finish_reason: z.string(),
    }),
  ),
  usage: z.object({
    prompt_tokens: z.number(),
    completion_tokens: z.number(),
    total_tokens: z.number(),
  }),
});

mutationRegistry.register({
  name: "chat.completions",
  module: "chat",
  path: import.meta.url,
  type: "mutation",
  description: "Chat completion (non-streaming) compativel com OpenAI",
  inputSchema,
  outputSchema,
  async execute(input) {
    const model = input.model ?? config.ollama.defaultModel;
    const content = await runChat({
      messages: input.messages,
      model,
      temperature: input.temperature,
    });

    return {
      id: `chatcmpl-${crypto.randomUUID()}`,
      object: "chat.completion" as const,
      created: Math.floor(Date.now() / 1000),
      model,
      choices: [
        {
          index: 0,
          message: { role: "assistant", content },
          finish_reason: "stop",
        },
      ],
      usage: { prompt_tokens: 0, completion_tokens: 0, total_tokens: 0 },
    };
  },
});
