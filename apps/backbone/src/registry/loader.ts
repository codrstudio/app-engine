import { glob } from "glob";
import { pathToFileURL } from "node:url";
import { logger } from "../lib/logger.js";

export interface LoadResult {
  loaded: number;
  failed: number;
  errors: string[];
}

export async function loadComponents(
  pattern: string,
  basePath: string,
): Promise<LoadResult> {
  const files = await glob(pattern, {
    cwd: basePath,
    absolute: true,
    nodir: true,
  });

  let loaded = 0;
  const errors: string[] = [];

  for (const file of files) {
    try {
      const url = pathToFileURL(file).href;
      await import(url);
      loaded++;
    } catch (err) {
      const msg = `Failed to load ${file}: ${err}`;
      errors.push(msg);
      logger.error(msg);
    }
  }

  return { loaded, failed: errors.length, errors };
}
