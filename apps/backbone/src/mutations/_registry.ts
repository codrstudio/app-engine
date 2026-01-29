import type { z } from "zod";
import { BaseRegistry } from "../registry/base.js";
import { loadComponents } from "../registry/loader.js";
import { logger } from "../lib/logger.js";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";

export interface MutationDefinition<
  TInput extends z.ZodType = z.ZodType,
  TOutput extends z.ZodType = z.ZodType,
> {
  name: string;
  module: string;
  path: string;
  type: "mutation";
  description: string;
  inputSchema: TInput;
  outputSchema: TOutput;
  execute: (input: z.infer<TInput>) => Promise<z.infer<TOutput>>;
}

class MutationRegistry extends BaseRegistry<MutationDefinition> {
  async execute(name: string, input: unknown) {
    const mutation = this.get(name);
    if (!mutation) {
      throw new Error(`Mutation "${name}" not found`);
    }

    const parsed = mutation.inputSchema.parse(input);
    const result = await mutation.execute(parsed);
    return mutation.outputSchema.parse(result);
  }
}

export const mutationRegistry = new MutationRegistry("mutation");

const __dirname = dirname(fileURLToPath(import.meta.url));

export async function bootstrapMutations() {
  const result = await loadComponents("**/*.mutation.ts", __dirname);
  logger.info(
    `[mutations] ${result.loaded} loaded, ${result.failed} failed`,
  );
  return result;
}
