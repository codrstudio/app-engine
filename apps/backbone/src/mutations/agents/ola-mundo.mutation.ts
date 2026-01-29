import { z } from "zod";
import { mutationRegistry } from "../_registry.js";
import { runOlaMundo } from "../../agents/ola-mundo.js";

const inputSchema = z.object({
  name: z.string().optional(),
});

const outputSchema = z.object({
  agent: z.string(),
  message: z.string(),
  timestamp: z.string(),
});

mutationRegistry.register({
  name: "agents.ola-mundo",
  module: "agents",
  path: import.meta.url,
  type: "mutation",
  description: "Invoca o agente ola-mundo para gerar uma saudacao",
  inputSchema,
  outputSchema,
  async execute(input) {
    const message = await runOlaMundo(input.name);
    return {
      agent: "ola-mundo",
      message,
      timestamp: new Date().toISOString(),
    };
  },
});
