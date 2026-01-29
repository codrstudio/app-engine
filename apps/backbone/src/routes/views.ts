import type { FastifyInstance } from "fastify";
import { viewRegistry } from "../views/_registry.js";

export async function viewRoutes(app: FastifyInstance) {
  app.get<{ Params: { module: string; name: string } }>(
    "/views/:module/:name",
    async (req, reply) => {
      const key = `${req.params.module}.${req.params.name}`;

      if (!viewRegistry.has(key)) {
        reply.code(404);
        return { error: `View "${key}" not found` };
      }

      const result = await viewRegistry.execute(key, req.query ?? {});
      return result;
    },
  );
}
