import { z } from "zod";
import { viewRegistry } from "../_registry.js";
import { readFileSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const modelsFile = resolve(__dirname, "../../../../../config/ollama-models.json");

const inputSchema = z.object({});

const ModelSchema = z.object({
  id: z.string(),
  object: z.literal("model"),
  owned_by: z.string(),
});

const outputSchema = z.object({
  object: z.literal("list"),
  data: z.array(ModelSchema),
});

viewRegistry.register({
  name: "chat.models",
  module: "chat",
  path: import.meta.url,
  type: "view",
  description: "Lista modelos disponiveis no Ollama (formato OpenAI)",
  inputSchema,
  outputSchema,
  async execute() {
    const raw = JSON.parse(readFileSync(modelsFile, "utf-8"));
    const data = raw.models.map((m: { name: string }) => ({
      id: m.name,
      object: "model" as const,
      owned_by: "ollama",
    }));
    return { object: "list" as const, data };
  },
});
