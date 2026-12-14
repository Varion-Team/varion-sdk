import mysql from 'mysql2/promise';

let pool: mysql.Pool | null = null;

function db(): mysql.Pool {
  pool ??= mysql.createPool({
    host: process.env.DB_HOST ?? '127.0.0.1',
    port: Number(process.env.DB_PORT ?? 3317),
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    connectionLimit: 4,
  });
  return pool;
}

export async function openStorage(): Promise<string> {
  await db().query('SELECT 1');
  return `MariaDB ${process.env.DB_HOST}:${process.env.DB_PORT}/${process.env.DB_NAME}`;
}

// The primary key in db/seed.sql lets MariaDB increment a counter in one write.
export async function addVisit(key: string): Promise<number> {
  const connectionPool = db();
  await connectionPool.execute(
    'INSERT INTO visits (player, total) VALUES (?, 1) ON DUPLICATE KEY UPDATE total = total + 1',
    [key],
  );
  const [rows] = await connectionPool.query<mysql.RowDataPacket[]>(
    'SELECT total FROM visits WHERE player = ?',
    [key],
  );
  return rows.length ? Number(rows[0].total) : 1;
}

export async function closeStorage(): Promise<void> {
  const current = pool;
  pool = null;
  await current?.end();
}
