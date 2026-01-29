import { z } from "zod";
import { viewRegistry } from "../_registry.js";

const inputSchema = z.object({});

const outputSchema = z.object({
  status: z.literal("ok"),
});

viewRegistry.register({
  name: "health.status",
  module: "health",
  path: import.meta.url,
  type: "view",
  description: "Health check do backbone",
  inputSchema,
  outputSchema,
  async execute() {
    return { status: "ok" as const };
  },
});
