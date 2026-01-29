import type { FastifyInstance } from "fastify";
import { viewRegistry } from "../views/_registry.js";

export async function healthRoutes(app: FastifyInstance) {
  app.get("/health", async () => {
    return viewRegistry.execute("health.status", {});
  });
}
