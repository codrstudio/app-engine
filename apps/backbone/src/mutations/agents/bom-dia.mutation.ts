import { z } from "zod";
import { mutationRegistry } from "../_registry.js";
import { runBomDia } from "../../agents/bom-dia.js";
import { backboneSSE } from "../../lib/sse.js";
import { logger } from "../../lib/logger.js";

const inputSchema = z.object({});

const outputSchema = z.object({
  agent: z.string(),
  message: z.string(),
  timestamp: z.string(),
});

mutationRegistry.register({
  name: "agents.bom-dia",
  module: "agents",
  path: import.meta.url,
  type: "mutation",
  description: "Gera mensagem criativa de bom dia e emite via SSE",
  inputSchema,
  outputSchema,
  async execute() {
    const message = await runBomDia();
    backboneSSE.broadcast("bom-dia", {
      type: "bom-dia",
      data: { message },
    });
    logger.info("[bom-dia] Mensagem gerada e emitida via SSE");
    return {
      agent: "bom-dia",
      message,
      timestamp: new Date().toISOString(),
    };
  },
});
