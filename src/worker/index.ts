import { loadConfig } from "../config.js";
import { createAbsurdClient } from "../shared/absurd.js";
import { verifyDatabaseConnection } from "../shared/database.js";

async function main(): Promise<void> {
  const config = loadConfig();
  const database = await verifyDatabaseConnection(config.databaseUrl);
  const absurd = createAbsurdClient(config);
  const worker = await absurd.startWorker();

  const shutdown = async (signal: string): Promise<void> => {
    console.log(`Shutting down Marvin worker (${signal})`);
    await worker.close();
    await absurd.close();
    process.exit(0);
  };

  process.once("SIGINT", () => {
    void shutdown("SIGINT");
  });

  process.once("SIGTERM", () => {
    void shutdown("SIGTERM");
  });

  console.log(
    `Marvin worker ready (env=${config.marvinEnv}, queue=${config.absurdQueue}, database=${database.currentDatabase})`,
  );

  await new Promise(() => {});
}

await main();
