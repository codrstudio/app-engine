import type { FastifyInstance } from "fastify";
import { mutationRegistry } from "../mutations/_registry.js";

export async function mutationRoutes(app: FastifyInstance) {
  app.post<{ Params: { module: string; name: string } }>(
    "/mutations/:module/:name",
    async (req, reply) => {
      const key = `${req.params.module}.${req.params.name}`;

      if (!mutationRegistry.has(key)) {
        reply.code(404);
        return { error: `Mutation "${key}" not found` };
      }

      const result = await mutationRegistry.execute(key, req.body ?? {});
      return result;
    },
  );
}
