import type { FastifyInstance } from "fastify";
import { ChatCompletionRequestSchema } from "../schemas/chat.js";
import { streamChat } from "../agents/chat.js";
import { config } from "../config.js";
import { viewRegistry } from "../views/_registry.js";
import { mutationRegistry } from "../mutations/_registry.js";

export async function chatRoutes(app: FastifyInstance) {
  app.get("/v1/models", async () => {
    return viewRegistry.execute("chat.models", {});
  });

  app.post("/v1/chat/completions", async (req, reply) => {
    const parsed = ChatCompletionRequestSchema.parse(req.body);
    const model = parsed.model ?? config.ollama.defaultModel;

    if (parsed.stream) {
      reply.raw.writeHead(200, {
        "Content-Type": "text/event-stream",
        "Cache-Control": "no-cache",
        Connection: "keep-alive",
      });

      const id = `chatcmpl-${crypto.randomUUID()}`;
      const created = Math.floor(Date.now() / 1000);

      for await (const chunk of streamChat({
        messages: parsed.messages,
        model,
        temperature: parsed.temperature,
      })) {
        const data = {
          id,
          object: "chat.completion.chunk",
          created,
          model,
          choices: [
            {
              index: 0,
              delta: { content: chunk },
              finish_reason: null,
            },
          ],
        };
        reply.raw.write(`data: ${JSON.stringify(data)}\n\n`);
      }

      const finalData = {
        id,
        object: "chat.completion.chunk",
        created,
        model,
        choices: [
          {
            index: 0,
            delta: {},
            finish_reason: "stop",
          },
        ],
      };
      reply.raw.write(`data: ${JSON.stringify(finalData)}\n\n`);
      reply.raw.write("data: [DONE]\n\n");
      reply.raw.end();
      return;
    }

    return mutationRegistry.execute("chat.completions", {
      messages: parsed.messages,
      model,
      temperature: parsed.temperature,
    });
  });
}
