import { describe, expect, test } from "bun:test";
import { loadConfig } from "../src/config.js";

describe("loadConfig", () => {
  test("throws a clear error when DATABASE_URL is missing", () => {
    expect(() => loadConfig({ env: {} })).toThrow(
      "Missing required environment variable: DATABASE_URL",
    );
  });

  test("defaults MARVIN_ENV to development", () => {
    expect(
      loadConfig({
        env: {
          DATABASE_URL: "postgres://marvin:marvin@localhost:5432/marvin",
        },
      }),
    ).toEqual({
      databaseUrl: "postgres://marvin:marvin@localhost:5432/marvin",
      marvinEnv: "dev",
    });
  });

  test("rejects unsupported MARVIN_ENV values", () => {
    expect(() =>
      loadConfig({
        env: {
          DATABASE_URL: "postgres://marvin:marvin@localhost:5432/marvin",
          MARVIN_ENV: "staging",
        },
      }),
    ).toThrow(
      "Invalid MARVIN_ENV value: staging. Expected one of dev or prod.",
    );
  });
});
