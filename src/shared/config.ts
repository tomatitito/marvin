import { config as loadDotenv } from "dotenv";

export type MarvinEnv = "dev" | "prod";

export type AppConfig = {
  databaseUrl: string;
  marvinEnv: MarvinEnv;
};

export type LoadConfigOptions = {
  cwd?: string;
  env?: Record<string, string | undefined>;
  envFile?: string;
};

const DEFAULT_ENV: MarvinEnv = "dev";
const VALID_ENVS = new Set<MarvinEnv>(["dev", "prod"]);

export function loadConfig(options: LoadConfigOptions = {}): AppConfig {
  const processEnv = { ...(options.env ?? process.env) };
  const shouldLoadDotenv =
    options.env === undefined || options.envFile !== undefined;

  if (shouldLoadDotenv) {
    loadDotenv({
      path: options.envFile,
      processEnv,
      quiet: true,
    });
  }

  const databaseUrl = requireEnv(processEnv, "DATABASE_URL");
  const marvinEnv = parseMarvinEnv(processEnv.MARVIN_ENV);

  return {
    databaseUrl,
    marvinEnv,
  };
}

function requireEnv(
  env: Record<string, string | undefined>,
  key: string,
): string {
  const value = env[key]?.trim();
  if (!value) {
    throw new Error(`Missing required environment variable: ${key}`);
  }
  return value;
}

function parseMarvinEnv(value: string | undefined): MarvinEnv {
  if (!value) {
    return DEFAULT_ENV;
  }

  if (VALID_ENVS.has(value as MarvinEnv)) {
    return value as MarvinEnv;
  }

  throw new Error(
    `Invalid MARVIN_ENV value: ${value}. Expected one of dev or prod.`,
  );
}
