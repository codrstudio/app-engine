import Fastify from "fastify";
import { config } from "./config.js";
import { logger } from "./lib/logger.js";
import { bootstrapMutations } from "./mutations/_registry.js";
import { bootstrapViews } from "./views/_registry.js";
import { bootstrapJobs } from "./jobs/_registry.js";
import { healthRoutes } from "./routes/health.js";
import { chatRoutes } from "./routes/chat.js";
import { eventRoutes } from "./routes/events.js";
import { mutationRoutes } from "./routes/mutations.js";
import { viewRoutes } from "./routes/views.js";

// Bootstrap registries (auto-discover mutations, views, jobs)
await bootstrapMutations();
await bootstrapViews();
await bootstrapJobs();

const app = Fastify({ logger: false });

// Dispatchers
await app.register(mutationRoutes);
await app.register(viewRoutes);

// Alias routes
await app.register(healthRoutes);
await app.register(chatRoutes);
await app.register(eventRoutes);

// Start
await app.listen({ port: config.port, host: config.host });
logger.info(`Backbone running on http://${config.host}:${config.port}`);
