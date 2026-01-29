import cron from "node-cron";
import { BaseRegistry } from "../registry/base.js";
import { loadComponents } from "../registry/loader.js";
import { logger } from "../lib/logger.js";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";

export interface JobDefinition {
  name: string;
  module: string;
  path: string;
  type: "job";
  description: string;
  schedule: string;
  execute: () => Promise<void>;
}

class JobRegistry extends BaseRegistry<JobDefinition> {
  scheduleAll() {
    for (const job of this.getAll()) {
      cron.schedule(job.schedule, async () => {
        logger.info(`[cron] Executando job ${job.name}...`);
        try {
          await job.execute();
          logger.info(`[cron] Job ${job.name} concluido`);
        } catch (err) {
          logger.error(`[cron] Erro no job ${job.name}:`, err);
        }
      });
      logger.info(`[cron] Job ${job.name} agendado: ${job.schedule}`);
    }
  }
}

export const jobRegistry = new JobRegistry("job");

const __dirname = dirname(fileURLToPath(import.meta.url));

export async function bootstrapJobs() {
  const result = await loadComponents("**/*.job.ts", __dirname);
  logger.info(`[jobs] ${result.loaded} loaded, ${result.failed} failed`);
  jobRegistry.scheduleAll();
  return result;
}
