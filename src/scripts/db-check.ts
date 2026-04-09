import { loadConfig } from "../config.js";
import { verifyDatabaseConnection } from "../shared/database.js";

async function main(): Promise<void> {
  const config = loadConfig();
  const database = await verifyDatabaseConnection(config.databaseUrl);

  console.log(
    `Database connection ok (env=${config.marvinEnv}, database=${database.currentDatabase})`,
  );
}

await main();
