import type { FastifyReply } from "fastify";

export interface SSEClient {
  id: string;
  reply: FastifyReply;
}

export class SSEManager {
  private clients = new Map<string, SSEClient>();

  add(reply: FastifyReply): string {
    const id = crypto.randomUUID();
    this.clients.set(id, { id, reply });

    reply.raw.on("close", () => {
      this.clients.delete(id);
    });

    return id;
  }

  broadcast(event: string, data: unknown) {
    const payload = `event: ${event}\ndata: ${JSON.stringify(data)}\n\n`;
    for (const client of this.clients.values()) {
      client.reply.raw.write(payload);
    }
  }

  get size() {
    return this.clients.size;
  }
}

export const backboneSSE = new SSEManager();
