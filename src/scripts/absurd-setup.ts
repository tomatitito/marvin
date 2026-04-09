import { loadConfig } from "../config.js";
import { createAbsurdClient } from "../shared/absurd.js";
import {
  absurdSchemaExists,
  applySqlFile,
  getAbsurdSchemaPath,
  verifyDatabaseConnection,
} from "../shared/database.js";

async function main(): Promise<void> {
  const config = loadConfig();
  const schemaPath = getAbsurdSchemaPath();

  await verifyDatabaseConnection(config.databaseUrl);
  const schemaExists = await absurdSchemaExists(config.databaseUrl);

  if (!schemaExists) {
    await applySqlFile(config.databaseUrl, schemaPath);
  }

  const absurd = createAbsurdClient(config);

  try {
    await absurd.createQueue();
  } finally {
    await absurd.close();
  }

  console.log(
    `Absurd database ready (queue=${config.absurdQueue}, schema=${schemaPath})`,
  );
}

await main();
