import "dotenv/config";

export const config = {
  port: Number(process.env.BACKBONE_PORT ?? 3900),
  host: process.env.BACKBONE_HOST ?? "0.0.0.0",
  ollama: {
    url: process.env.OLLAMA_URL ?? "http://localhost:9036",
    defaultModel: process.env.OLLAMA_MODEL ?? "llama3.1:8b",
  },
} as const;
