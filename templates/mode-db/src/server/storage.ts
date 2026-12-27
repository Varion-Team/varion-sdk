import mysql from 'mysql2/promise';

const host = process.env.DB_HOST ?? '127.0.0.1';
const port = Number(process.env.DB_PORT ?? 3317);
const database = process.env.DB_NAME;
let pool: mysql.Pool | null = null;

export function db(): mysql.Pool {
  pool ??= mysql.createPool({
    host,
    port,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database,
    connectionLimit: 4,
  });
  return pool;
}

export async function openStorage(): Promise<string> {
  const where = `MariaDB ${host}:${port}/${database ?? ''}`;
  try {
    await db().query('SELECT 1');
  } catch (error) {
    throw new Error(`${where}: __DB_DOWN__ (${error})`);
  }
  return where;
}

// The primary key in db/seed.sql lets MariaDB increment a counter in one write.
export async function addVisit(account: string): Promise<number> {
  const connectionPool = db();
  await connectionPool.execute(
    'INSERT INTO visits (account, total) VALUES (?, 1) ON DUPLICATE KEY UPDATE total = total + 1',
    [account],
  );
  const [rows] = await connectionPool.query<mysql.RowDataPacket[]>(
    'SELECT total FROM visits WHERE account = ?',
    [account],
  );
  return rows.length ? Number(rows[0].total) : 1;
}

export async function closeStorage(): Promise<void> {
  const current = pool;
  pool = null;
  await current?.end();
}
