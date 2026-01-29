import type { z } from "zod";
import { BaseRegistry } from "../registry/base.js";
import { loadComponents } from "../registry/loader.js";
import { logger } from "../lib/logger.js";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";

export interface ViewDefinition<
  TInput extends z.ZodType = z.ZodType,
  TOutput extends z.ZodType = z.ZodType,
> {
  name: string;
  module: string;
  path: string;
  type: "view";
  description: string;
  inputSchema: TInput;
  outputSchema: TOutput;
  execute: (input: z.infer<TInput>) => Promise<z.infer<TOutput>>;
}

class ViewRegistry extends BaseRegistry<ViewDefinition> {
  async execute(name: string, input: unknown) {
    const view = this.get(name);
    if (!view) {
      throw new Error(`View "${name}" not found`);
    }

    const parsed = view.inputSchema.parse(input);
    const result = await view.execute(parsed);
    return view.outputSchema.parse(result);
  }
}

export const viewRegistry = new ViewRegistry("view");

const __dirname = dirname(fileURLToPath(import.meta.url));

export async function bootstrapViews() {
  const result = await loadComponents("**/*.view.ts", __dirname);
  logger.info(`[views] ${result.loaded} loaded, ${result.failed} failed`);
  return result;
}
