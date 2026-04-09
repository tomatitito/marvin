import { loadConfig } from "../config.js";

function main(): void {
  const config = loadConfig();
  console.log(
    `Marvin CLI ready (env=${config.marvinEnv}, database=${config.databaseUrl})`,
  );
}

main();
