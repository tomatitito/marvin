import { Absurd } from "absurd-sdk";
import type { AppConfig } from "./config.js";

export function createAbsurdClient(config: AppConfig): Absurd {
  return new Absurd({
    db: config.databaseUrl,
    queueName: config.absurdQueue,
  });
}
