import pg from "pg";

const { Pool } = pg;

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  max: 10,
  idleTimeoutMillis: 30_000,
  connectionTimeoutMillis: 5_000,
});

export type DbClient = pg.PoolClient;

export async function getClient(): Promise<DbClient> {
  return pool.connect();
}

export async function query<T = unknown>(
  text: string,
  params?: unknown[]
): Promise<T[]> {
  const client = await pool.connect();

  try {
    const result = await client.query(text, params as pg.QueryArrayConfig["values"]);
    return result.rows as T[];
  } finally {
    client.release();
  }
}

export async function closePool(): Promise<void> {
  await pool.end();
}
