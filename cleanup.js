import pg from 'pg';
import 'dotenv/config';

const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL, ssl: { rejectUnauthorized: false } });

async function clean() {
  await pool.query('DROP TABLE IF EXISTS pgmigrations;');
  console.log('Migration history cleared!');
  process.exit();
}
clean();
