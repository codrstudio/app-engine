import type { FastifyInstance } from "fastify";
import { backboneSSE } from "../lib/sse.js";

export async function eventRoutes(app: FastifyInstance) {
  app.get("/events/backbone", async (req, reply) => {
    reply.raw.writeHead(200, {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache",
      Connection: "keep-alive",
    });

    const clientId = backboneSSE.add(reply);
    reply.raw.write(`data: ${JSON.stringify({ type: "connected", clientId })}\n\n`);

    // Keep connection alive
    req.raw.on("close", () => {
      // Client cleanup handled by SSEManager
    });

    // Prevent Fastify from closing the response
    await new Promise(() => {});
  });
}
