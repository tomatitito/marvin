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
