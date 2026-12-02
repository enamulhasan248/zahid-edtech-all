import mysql from 'mysql2/promise';
import { readFileSync } from 'node:fs';

const url = new URL(process.env.DATABASE_URL ?? '');
const dbName = url.pathname.replace(/^\//, '');
if (dbName !== 'edtech') { console.error(`refusing: database must be "edtech", got "${dbName}"`); process.exit(1); }
url.pathname = '/';
const conn = await mysql.createConnection({ uri: url.toString(), multipleStatements: true });

await conn.query(`CREATE DATABASE IF NOT EXISTS \`${dbName}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci`);
const [[{ n }]] = await conn.query('SELECT COUNT(*) AS n FROM information_schema.tables WHERE table_schema = ?', [dbName]);
if (n > 0) { console.error(`refusing: "${dbName}" already has ${n} tables. Nothing was changed.`); process.exit(1); }

await conn.query(`USE \`${dbName}\``);
await conn.query("SET time_zone = '+00:00'");
for (const file of process.argv.slice(2)) {
  process.stdout.write(`applying ${file} … `);
  try { await conn.query(readFileSync(file, 'utf8')); console.log('ok'); }
  catch (e) { console.log('FAILED'); console.error(`${e.code ?? ''} ${e.message}`); process.exit(1); }
}
await conn.end();