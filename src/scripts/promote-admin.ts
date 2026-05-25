import { readFileSync, existsSync } from 'fs';
import { join } from 'path';

const { Client } = require('pg');

function loadEnv() {
  const envPath = join(process.cwd(), '.env');
  if (!existsSync(envPath)) return;

  const content = readFileSync(envPath, 'utf8');
  for (const line of content.split('\n')) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const [key, ...rest] = trimmed.split('=');
    if (!key || process.env[key]) continue;
    process.env[key] = rest.join('=').split('#')[0].trim();
  }
}

async function main() {
  loadEnv();
  const email = process.argv[2];
  if (!email) {
    throw new Error('Usage: pnpm run admin:promote -- user@example.com');
  }

  const host = process.env.DB_HOST === 'postgres' ? '127.0.0.1' : process.env.DB_HOST;
  const port = process.env.DB_HOST === 'postgres' ? 5668 : Number(process.env.DB_PORT || 5432);
  const client = new Client({
    host,
    port,
    user: process.env.DB_USERNAME,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_DATABASE,
  });

  await client.connect();
  const result = await client.query(
    'update users set role = $1 where email = $2 returning id, email, role',
    ['admin', email],
  );
  await client.end();

  if (!result.rowCount) {
    throw new Error(`User not found: ${email}`);
  }

  console.log(`Promoted ${result.rows[0].email} to ${result.rows[0].role}`);
}

main().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
