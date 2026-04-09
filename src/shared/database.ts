import { readFile } from "node:fs/promises";
import path from "node:path";
import { Client } from "pg";

export type DatabaseConnectionInfo = {
  currentDatabase: string;
};

export async function verifyDatabaseConnection(
  connectionString: string,
): Promise<DatabaseConnectionInfo> {
  const client = new Client({
    connectionString,
  });

  await client.connect();

  try {
    const result = await client.query<{ current_database: string }>(
      "select current_database()",
    );

    return {
      currentDatabase: result.rows[0]?.current_database ?? "unknown",
    };
  } finally {
    await client.end();
  }
}

export async function applySqlFile(
  connectionString: string,
  filePath: string,
): Promise<void> {
  const sql = await readFile(filePath, "utf8");
  const client = new Client({
    connectionString,
  });

  await client.connect();

  try {
    await client.query(sql);
  } finally {
    await client.end();
  }
}

export async function absurdSchemaExists(
  connectionString: string,
): Promise<boolean> {
  const client = new Client({
    connectionString,
  });

  await client.connect();

  try {
    const result = await client.query<{ exists: boolean }>(
      `select exists (
        select 1
        from pg_proc p
        join pg_namespace n on n.oid = p.pronamespace
        where n.nspname = 'absurd'
          and p.proname = 'get_schema_version'
      )`,
    );

    return result.rows[0]?.exists === true;
  } finally {
    await client.end();
  }
}

export function getAbsurdSchemaPath(): string {
  return path.resolve(import.meta.dir, "../../vendor/absurd/0.3.0/absurd.sql");
}
