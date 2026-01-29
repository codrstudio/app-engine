import { jobRegistry } from "./_registry.js";
import { mutationRegistry } from "../mutations/_registry.js";

jobRegistry.register({
  name: "bom-dia",
  module: "greeting",
  path: import.meta.url,
  type: "job",
  description: "Gera mensagem de bom dia diariamente as 06:00",
  schedule: "0 6 * * *",
  async execute() {
    await mutationRegistry.execute("agents.bom-dia", {});
  },
});
